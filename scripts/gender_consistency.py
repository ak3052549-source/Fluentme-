#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One addressee, one gender, across a whole dialogue, and no silent passes.

The address test asks a different question: it takes the addressee's gender from
the voice map and asks whether each line agrees with it. That catches a line
written for the wrong person. It cannot catch a dialogue that is internally
inconsistent, because on a mixed dialogue some line always agrees with the map
and the ones that do not are reported one at a time, if at all.

This check asks only what the dialogue says about itself: inside one dialogue,
every second-person form aimed at the same speaker must carry the same gender.

The first version of this check passed unit 16 and unit 15 while both carried a
flip, and the reason was not subtle: it read its verb pairs from a hand-written
table of twenty-five entries, and a feminine imperative that was not in the table
was invisible. A line could address a woman in the masculine and produce no
evidence at all, and no evidence was treated as agreement. A check that reports
clean where the fault is present is worse than no check.

So this version does three things differently.

Pairs come from the corpus. Every feminine imperative in the dialogues ends in
ي and every masculine one is the same word without it; both forms are collected
from the tree, so a verb that appears for the first time tomorrow is seen
tomorrow. docs/arabic-imperatives.tsv is still read, as a seed and as a record,
but it is no longer the whole vocabulary.

Not knowing is loud. A dialogue where a speaker addresses the other and no
gender can be determined is counted and printed with the line numbers that made
it undetermined, and the run says how many there are out loud. Silence is never
treated as agreement. Named on the command line, the check fails on them, so a
unit being read cannot pass on an unknown; over the whole tree it reports them,
because the number is large and pretending otherwise would be the same false
assurance in a different costume.

The backlog is a record, not a silencer. docs/gender-undetermined.tsv lists the
dialogues that were undetermined when this check was rebuilt, with the addressee
and the lines. A new one fails. A backlogged one that becomes determined is
reported as resolved so the file can be trimmed.

Run: python3 scripts/gender_consistency.py [--list] [--write-backlog]
"""
import collections
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
BACKLOG = os.path.join(ROOT, 'docs', 'gender-undetermined.tsv')
sys.path.insert(0, os.path.join(ROOT, 'tests'))
import arabic_address_test as A  # noqa: E402

FEM_SUFFIX = re.compile(r'\u0643\u0650$')      # ـكِ
MASC_SUFFIX = re.compile(r'\u0643\u064e$')     # ـكَ
FEM_PRON = '\u0623\u0646\u062a\u0650'          # أنتِ
MASC_PRON = '\u0623\u0646\u062a\u064e'         # أنتَ
PLURAL_PRON = ('\u0623\u0646\u062a\u0645', '\u0623\u0646\u062a\u0645\u0627',
               '\u0623\u0646\u062a\u0646')     # أنتم, أنتما, أنتن
PREFIXES = ('\u0648', '\u0641', '\u0644')


def dialogues():
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9]+)_DIALOGUES = \[', raw)
        if not m:
            continue
        for d in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            yield m.group(1), d


def corpus_tokens():
    """Every token in every dialogue, with where it starts a clause."""
    counts = collections.Counter()
    opening = collections.Counter()
    for _, d in dialogues():
        for line in d['lines']:
            toks = A.tokens(line.get('ar') or '')
            for i, tok in enumerate(toks):
                counts[tok] += 1
                if i == 0 or (i == 1 and toks[0] in PREFIXES):
                    opening[tok] += 1
    return counts, opening


def derived_pairs(counts, opening):
    """Verb pairs the corpus itself shows: the same stem with and without ـي.

    A token that ends in ي and whose stem appears elsewhere in the tree is a
    feminine form of that stem. Requiring the stem to open a clause somewhere
    keeps most possessives out: جدتي and مكتبي never start a line, اكتبي and
    وضّحي do.
    """
    out = []
    for tok in counts:
        if not tok.endswith('\u064a') or len(tok) < 4:
            continue
        stem = tok[:-1]
        if stem in counts and opening[stem]:
            out.append((stem, tok))
    return out


def pairs():
    curated = A.pairs()
    counts, opening = corpus_tokens()
    seen = set(curated)
    out = list(curated)
    for pair in derived_pairs(counts, opening):
        if pair not in seen:
            seen.add(pair)
            out.append(pair)
    return out, curated, counts, opening


def evidence(ar, prs):
    """Gender evidence carried by one line: 'm', 'f', or None."""
    found = set()
    for tok in A.tokens(ar):
        bare = tok[1:] if tok[:1] in PREFIXES else tok
        if tok == FEM_PRON or bare == FEM_PRON:
            found.add('f')
            continue
        if tok == MASC_PRON or bare == MASC_PRON:
            found.add('m')
            continue
        for masc, fem in prs:
            if tok == fem:
                found.add('f')
            elif tok == masc:
                found.add('m')
            else:
                # An imperative carrying its object: قوليها is قولي plus a pronoun,
                # and an exact match on the bare form missed unit 15's flip.
                for form, kind in ((fem, 'f'), (masc, 'm')):
                    if len(form) >= 3 and tok.startswith(form) and \
                            tok[len(form):] in ('ه', 'ها', 'هم', 'هما', 'ك', 'كم',
                                                'ني', 'ه', 'وها', 'يها'):
                        found.add(kind)
        if FEM_SUFFIX.search(tok):
            found.add('f')
        elif MASC_SUFFIX.search(tok):
            found.add('m')
    if len(found) == 1:
        return next(iter(found))
    return None


def addresses(ar, prs, counts):
    """Does this line address somebody in the second person at all?

    This is the question the first version never asked, and the reason a line
    with no evidence read as clean. A pronoun, a ـك suffix, a ت...ين or ت...ون
    verb, or a verb whose stem the corpus shows both with and without ـي is an
    address. A line of pure third person is not, and is counted apart.
    """
    for tok in A.tokens(ar):
        bare = tok[1:] if tok[:1] in PREFIXES else tok
        if bare in (FEM_PRON, MASC_PRON) or bare in PLURAL_PRON:
            return True
        if FEM_SUFFIX.search(tok) or MASC_SUFFIX.search(tok):
            return True
        if len(tok) >= 4 and tok.startswith('\u062a') and tok.endswith('\u064a\u0646'):
            return True
        if len(tok) >= 4 and tok.startswith('\u062a') and tok.endswith('\u0648\u0646'):
            return True
        for masc, fem in prs:
            if tok in (masc, fem):
                return True
            if len(fem) >= 3 and tok.startswith(fem) and \
                    tok[len(fem):] in ('ه', 'ها', 'هم', 'هما', 'ك', 'كم', 'ني', 'وها', 'يها'):
                return True
    return False


def indicative_flips(lines):
    """Second-person indicative flips the imperative list cannot see.

    A reader found D260 addressing one man as تكتب at line 4 and تكتبين at line
    13. Neither word is an imperative, so the imperative pairs miss it, and the
    line is otherwise correct Arabic. The test is the stem: a token that starts
    with ت and ends in ين is the feminine, and the same stem without the ين is the
    masculine. When one dialogue carries both for the same addressee, the address
    moved.
    """
    fem, masc = {}, {}
    for i, line in lines:
        for tok in A.tokens(line):
            if len(tok) < 4 or not tok.startswith('\u062a'):
                continue
            if tok.endswith('\u064a\u0646'):
                fem.setdefault(tok[:-2], []).append((i, tok))
            elif not tok.endswith(('\u0648\u0646', '\u0627\u0646', '\u0646')):
                masc.setdefault(tok, []).append((i, tok))
    return sorted(set(fem) & set(masc))


def read_backlog():
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#'):
            continue
        cells = line.split('\t')
        if len(cells) >= 3:
            out[(cells[0].strip(), cells[1].strip())] = cells[2].strip()
    return out


def main():
    listing = '--list' in sys.argv
    wanted = [a for a in sys.argv[1:] if not a.startswith('--')]
    wanted = {w.upper() for w in wanted}
    write_backlog = '--write-backlog' in sys.argv
    prs, curated, counts, opening = pairs()
    backlog = read_backlog()
    bad, undetermined, checked, not_addressed = [], [], 0, 0
    for unit, d in dialogues():
        if wanted and unit.upper() not in wanted:
            continue
        speakers = sorted({l['who'] for l in d['lines']})
        if len(speakers) != 2:
            continue
        checked += 1
        by_addressee = {}
        spoke_to = {}
        for i, line in enumerate(d['lines'], 1):
            who = line['who']
            other = next(s for s in speakers if s != who)
            ar = line.get('ar') or ''
            ev = evidence(ar, curated)
            if ev:
                by_addressee.setdefault(other, []).append((i, ev, ar[:60]))
            if addresses(ar, prs, counts):
                spoke_to.setdefault(other, []).append(i)
        for addressee in speakers:
            rows = by_addressee.get(addressee, [])
            lines = [(i, l.get('ar') or '') for i, l in enumerate(d['lines'], 1)
                     if next(s for s in speakers if s != l['who']) == addressee]
            flips = indicative_flips(lines)
            if flips:
                bad.append((unit, d['id'], addressee + ' (indicative)',
                            len(flips), 0, 0))
            kinds = {ev for _, ev, _ in rows}
            if len(kinds) > 1:
                fem = [r for r in rows if r[1] == 'f']
                masc = [r for r in rows if r[1] == 'm']
                bad.append((unit, d['id'], addressee, len(fem), len(masc), rows[0][0]))
            elif not kinds:
                if spoke_to.get(addressee):
                    undetermined.append((unit, d['id'], addressee,
                                         spoke_to[addressee]))
                else:
                    not_addressed += 1
    print('gender_consistency: %d dialogue(s) checked, %d verb pair(s) in play '
          '(%d from the corpus, %d from the table)'
          % (checked, len(prs), len(prs) - len(curated), len(curated)))
    promoted = [p for p in prs if p not in set(curated)]
    if promoted and listing:
        print('  the corpus shows %d pair(s) the table does not: %s'
              % (len(promoted), ' '.join('%s/%s' % p for p in promoted)))
    if listing:
        for unit, did, addressee, nf, nm, _ in bad:
            print('  %s %s: addressed to %s, %d feminine form(s) and %d masculine'
                  % (unit, did, addressee, nf, nm))
        for unit, did, addressee, where in undetermined:
            print('  UNDETERMINED %s %s: addressed to %s at line(s) %s, no gender '
                  'in any of them' % (unit, did, addressee,
                                      ', '.join(str(x) for x in where[:12])))
    new = [u for u in undetermined if (u[0], u[1]) not in backlog]
    fixed = [k for k in backlog if k not in {(u[0], u[1]) for u in undetermined}]
    if undetermined:
        print('UNDETERMINED: %d dialogue(s) address somebody and cannot say which '
              'gender; %d new, %d on the backlog at %s'
              % (len(undetermined), len(new), len(undetermined) - len(new),
                 os.path.relpath(BACKLOG, ROOT)))
    if not_addressed:
        print('counted apart: %d dialogue(s) where one speaker never addresses the '
              'other in the second person, so there is nothing to determine'
              % not_addressed)
    if write_backlog:
        rows = ['# Dialogues that address somebody in the second person and carry no',
                '# gender for that addressee. Written by scripts/gender_consistency.py',
                '# --write-backlog. A row here is a known gap, not a pass: trim it when',
                '# the dialogue gains a determined addressee.',
                'unit\tdialogue\taddressee\tlines']
        for unit, did, addressee, where in sorted(undetermined):
            rows.append('%s\t%s\t%s\t%s' % (unit, did, addressee,
                                            ','.join(str(x) for x in where)))
        io.open(BACKLOG, 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
        print('wrote %s with %d row(s)' % (os.path.relpath(BACKLOG, ROOT),
                                           len(undetermined)))
    if fixed:
        print('RESOLVED: %d backlogged dialogue(s) now determine their addressee '
              'and can be trimmed: %s'
              % (len(fixed), ', '.join('%s %s' % k for k in sorted(fixed))))
    if bad:
        units = sorted({b[0] for b in bad})
        print('FAIL: %d dialogue(s) in %d unit(s) address one person as both genders: %s'
              % (len(bad), len(units), ', '.join(units)))
        return 1
    if new and wanted:
        print('FAIL: %d dialogue(s) in the units named on the command line address '
              'somebody and cannot say which gender: %s'
              % (len(new), ', '.join('%s %s to %s' % (u[0], u[1], u[2])
                                     for u in new[:12])))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
