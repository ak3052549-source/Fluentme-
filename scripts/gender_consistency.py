#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One addressee, one gender, across a whole dialogue.

The address test asks a different question: it takes the addressee's gender from
the voice map and asks whether each line agrees with it. That catches a line
written for the wrong person. It cannot catch a dialogue that is internally
inconsistent, because on a mixed dialogue some line always agrees with the map
and the ones that do not are reported one at a time, if at all.

This check asks only what the dialogue says about itself: inside one dialogue,
every second-person form aimed at the same speaker must carry the same gender.
A scene where B says ابدأ to A at line 4 and ابدئي at line 12 fails here whatever
the words mean and whoever the voice map says A is. Readers found that shape in
five of nine units, and every one of them was a line the address test passed.

Run: python3 scripts/gender_consistency.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
sys.path.insert(0, os.path.join(ROOT, 'tests'))
import arabic_address_test as A  # noqa: E402

FEM_SUFFIX = re.compile(r'\u0643\u0650$')      # ـكِ
MASC_SUFFIX = re.compile(r'\u0643\u064e$')     # ـكَ
FEM_PRON = '\u0623\u0646\u062a\u0650'          # أنتِ
MASC_PRON = '\u0623\u0646\u062a\u064e'         # أنتَ


def dialogues():
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9]+)_DIALOGUES = \[', raw)
        if not m:
            continue
        for d in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            yield m.group(1), d


def evidence(ar, prs):
    """Gender evidence carried by one line: 'm', 'f', or None."""
    found = set()
    for tok in A.tokens(ar):
        bare = tok[1:] if tok[:1] in ('\u0648', '\u0641', '\u0644') else tok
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


def indicative_flips(lines, prs):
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


def main():
    listing = '--list' in sys.argv
    prs = A.pairs()
    bad, checked = [], 0
    for unit, d in dialogues():
        speakers = sorted({l['who'] for l in d['lines']})
        if len(speakers) != 2:
            continue
        by_addressee = {}
        for i, line in enumerate(d['lines'], 1):
            who = line['who']
            other = next(s for s in speakers if s != who)
            ev = evidence(line.get('ar') or '', prs)
            if ev:
                by_addressee.setdefault(other, []).append((i, ev, line['ar'][:60]))
        checked += 1
        for addressee, rows in sorted(by_addressee.items()):
            lines = [(i, l.get('ar') or '') for i, l in enumerate(d['lines'], 1)
                     if next(s for s in speakers if s != l['who']) == addressee]
            flips = indicative_flips(lines, prs)
            if flips:
                bad.append((unit, d['id'], addressee + ' (indicative)',
                            len(flips), 0, 0))
            kinds = {ev for _, ev, _ in rows}
            if len(kinds) > 1:
                fem = [r for r in rows if r[1] == 'f']
                masc = [r for r in rows if r[1] == 'm']
                bad.append((unit, d['id'], addressee, len(fem), len(masc), rows[0][0]))
    print('gender_consistency: %d dialogue(s) checked' % checked)
    if listing:
        for unit, did, addressee, nf, nm, _ in bad:
            print('  %s %s: addressed to %s, %d feminine form(s) and %d masculine'
                  % (unit, did, addressee, nf, nm))
    if bad:
        units = sorted({b[0] for b in bad})
        print('FAIL: %d dialogue(s) in %d unit(s) address one person as both genders: %s'
              % (len(bad), len(units), ', '.join(units)))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
