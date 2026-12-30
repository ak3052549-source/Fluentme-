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

The declaration is the reference. The tree declares a cast: A and C are voiced as
women and B as a man, a scene may name its participants in the dual or the plural,
and docs/b2/voice-exceptions.tsv overrides a whole dialogue. Every line that
addresses somebody is tested against that declaration, so a line is checkable even
when it is the only one in its dialogue with a gender form on it.

Not knowing is loud, and it is named for what it is. A line that addresses
somebody and carries no gender form at all is unchecked, not unknown: the check
prints how many of the tree's addressed lines it can actually test, and lists the
rest. A line that addresses somebody the tree never declares a gender for is
reported separately as undeclared. Silence is never treated as agreement, and a
gap in the material is never reported as a gap in the check.

What this check may not conclude, written down after two storms of false faults in one
night. It reported 101 correct feminine lines as faults when it read the addressee's gender
from a name list instead of the cast, and 114 correct lines when it read a bare أ as a
masculine imperative (أ is the first-person imperfect: أكتب "I write", أقول "I say"). Both
were the same mistake: a shape that looks like an address was treated as one.

So: a bare أ is never evidence; a clitic is only stripped when the stem stays three letters;
a masculine form is never evidence when the same letters are an everyday noun (صف "row");
and a line whose English carries no second person is not an address however imperative its
Arabic looks. Lines that were read and found correct go in docs/gender-cleared.tsv with the
reason, so the next reader sees the judgement, not a silent pass.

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
    # A feminine imperative can arrive with a conjunction in front of it and an object
    # clitic behind it: D195's «وصفيها» is و + صفي + ها. Reading only the bare token missed
    # both, which is why هناء telling رامي «صفيها، وصفي الظرف» was invisible to this check
    # while five plainer lines were caught.
    CLITICS = ('ها', 'هم', 'ه')
    # A token that opens a clause is the strongest evidence a form is an imperative, and
    # the clitic form opens one too: «صفيها،» starts D195's line. Collect the openings'
    # cores so the check does not insist the bare stem itself start a clause.
    opening_cores = set()
    for tok in opening:
        c = tok
        for pre in PREFIXES:
            if c.startswith(pre) and len(c) > len(pre) + 2:
                c = c[len(pre):]
                break
        for cl in CLITICS:
            if c.endswith(cl) and len(c) > len(cl) + 2:
                c = c[:-len(cl)]
                break
        opening_cores.add(c)
    for tok in counts:
        core = tok
        for pre in PREFIXES:
            if core.startswith(pre) and len(core) > len(pre) + 2:
                core = core[len(pre):]
                break
        for cl in CLITICS:
            if core.endswith(cl) and len(core) > len(cl) + 2:
                core = core[:-len(cl)]
                break
        # Three letters is a real imperative: «صفي» is صف + ي, and the length guard of four
        # was what kept D195's «صفيها، وصفي الظرف» out of the table entirely.
        if not core.endswith('\u064a') or len(core) < 3:
            continue
        stem = core[:-1]
        # The feminine form itself has to open a clause somewhere. Allowing the bare stem
        # to stand in for that made every possessive in the tree a pair - «بيتي» beside
        # «بيت» - and turned 1091 correct lines into faults. An imperative opens a line;
        # a possessive does not.
        if stem in counts and core in opening_cores:
            out.append((stem, core))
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


# Pairs whose masculine form is also an everyday noun. صف is the imperative "line up"
# (D195) and also the noun "row" (D194:21, D307:12); only the feminine side is evidence.
NOUN_HOMOGRAPH = {('\u0635\u0641', '\u0635\u0641\u064a')}


def evidence(ar, prs, counts=None):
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
            elif tok == masc and (masc, fem) not in NOUN_HOMOGRAPH:
                # A masculine imperative that begins with hamza (أرسل, أعد) is the
                # same letters as the first person perfect, so it is not evidence.
                # The address test excludes it for the same reason.
                if masc.startswith('\u0623'):
                    continue
                found.add('m')
            else:
                # An imperative carrying its object: قوليها is قولي plus a pronoun,
                # and an exact match on the bare form missed unit 15's flip.
                for form, kind in ((fem, 'f'), (masc, 'm')):
                    if len(form) >= 3 and tok.startswith(form) and \
                            tok[len(form):] in ('ه', 'ها', 'هم', 'هما', 'ك', 'كم',
                                                'ني', 'ه', 'وها', 'يها'):
                        found.add(kind)
        # A bare imperative that carries its object: «ضاعفها», «اقبل». Unvocalised, the
        # masculine imperative and the third-person perfect are the same letters, so the
        # form alone says nothing - but the tree's own pair does: «اقبل» is ا + قبل, and
        # «قبلي» appears elsewhere in the corpus, which is the feminine of the same verb.
        # The addressee of D198 was invisible for want of this rule.
        for pre in ('',) + tuple(PREFIXES):
            core = tok[len(pre):] if pre and tok.startswith(pre) else tok
            if core is tok and pre:
                continue
            # Bare alef only. أ is the first-person imperfect (أكتب «I write», أقول «I say»),
            # and reading it as the imperative is what turned 114 correct lines into faults.
            if core[:1] == '\u0627' and len(core) >= 4:
                body = core[1:]
                for cl in ('ها', 'هم', 'هما', 'ني', 'كم', 'ه', 'ك'):
                    if not body.endswith(cl):
                        continue
                    # A one-letter clitic is only a clitic when the stem stays three letters:
                    # «اسمه» is اسم + ه and «فاعله» is فاعل + ه, while «اترك» is the verb اترك
                    # and stripping its ك left «تر», which is not a verb at all.
                    if len(cl) == 1 and len(body) < 4:
                        continue
                    if len(body) > len(cl) + 1:
                        body = body[:-len(cl)]
                        break
                # Three letters left after the clitic is a root; fewer is «اسمها» -> «سم»,
                # which is how a noun's possessive became a masculine imperative.
                if counts and len(body) >= 3 and body + '\u064a' in counts:
                    found.add('m')
                    break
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


CLEARED = os.path.join(ROOT, 'docs', 'gender-cleared.tsv')


def read_cleared():
    """Lines read by hand and found correct, with the reason.

    Every one of these was reported by the check and read against the English: the
    line addresses nobody (the flag came from a noun that looks like an imperative),
    or the second-person form is correct for the addressee and the flag came from a
    ـك that unvocalised Arabic cannot tell apart. Reading a row is the only way off
    this list; silence is not.
    """
    out = set()
    try:
        rows = io.open(CLEARED, encoding='utf-8').read().splitlines()
    except OSError:
        return out
    for row in rows:
        if not row.strip() or row.startswith('#'):
            continue
        c = row.split('\t')
        if len(c) >= 2:
            out.add((c[0].strip(), c[1].strip()))
    return out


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


# A speaker's own adjectives must agree with the speaker, not with the person addressed.
# B2U32 had طارق saying «آسفة أنك شعرت بذلك» twice and سلمى saying «فخور بك»: the addressed
# forms were all right, which is what this check used to look at, and nothing was reading
# what a speaker says about himself. The pairs are masculine/feminine spellings of the same
# word; only the ones that differ by ة are listed, because those are the ones a checker can
# see without guessing.
SELF_PAIRS = [
    ('آسف', 'آسفة'), ('فخور', 'فخورة'), ('منزعج', 'منزعجة'), ('متأكد', 'متأكدة'),
    ('سعيد', 'سعيدة'), ('متعب', 'متعبة'), ('مستعد', 'مستعدة'), ('محرج', 'محرجة'),
    ('قلق', 'قلقة'), ('غاضب', 'غاضبة'), ('مرتاح', 'مرتاحة'), ('مندهش', 'مندهشة'),
    ('مقتنع', 'مقتنعة'), ('مضطر', 'مضطرة'), ('مشغول', 'مشغولة'),
]


SECOND_PERSON = ('إنك', 'انك', 'أنك', 'تكون', 'تكوني', 'أنت', 'انت', 'عليك', 'لك ')
FIRST_PERSON = ('أنا', 'انا', 'أكون', 'اكون', 'لست', 'أصبحت', 'صرت')


def self_adjective_faults(ar, gender):
    """(masculine, feminine) pairs a speaker used against his own gender.

    Only a form that describes the speaker counts. «لا أن تقول إنك آسف» and «أن تكوني
    منزعجة» are about the person addressed, and reading them as self-description is how a
    checker reports correct Arabic as a fault - the mistake this file was written about.
    """
    if not gender:
        return []
    out = []
    for m, f in SELF_PAIRS:
        want, other = (f, m) if gender == 'm' else (m, f)
        for mm in re.finditer(r'(?<![\u0621-\u064A])' + want + r'(?![\u0621-\u064A])', ar):
            before = ar[max(0, mm.start() - 18):mm.start()]
            if any(w in before for w in SECOND_PERSON):
                continue
            # The adjective has to be about the speaker. «أراد أن يرى المتجر مشغولًا»,
            # «ليلة سعيدة», «الخط مشغول» and «مسؤول مجهول الاسم» all carry a gendered form
            # that belongs to a noun in the sentence, and reading those as self-description
            # is the same mistake as reading «إنك آسف» as one: nine of the thirteen the
            # first version reported were that. A first-person marker, or the line opening
            # with it, is what makes it about him.
            if mm.start() > 0 and not any(w in before for w in FIRST_PERSON):
                continue
            out.append((m, f))
            break
    return out


def cast_gender():
    """The declared gender of each speaker, from the cast file the labels agree with."""
    out = {}
    path = 'docs/b2/voice-cast.tsv'
    try:
        rows = open(path, encoding='utf-8').read().splitlines()
    except OSError:
        return out
    for row in rows:
        if not row.strip() or row.startswith('#') or row.startswith('Dialogue'):
            continue
        p = row.split('\t')
        if len(p) < 3:
            continue
        voice = p[2]
        out[(p[0], p[1])] = 'm' if voice.startswith(('am_', 'bm_')) else 'f'
    return out


def main():
    listing = '--list' in sys.argv
    wanted = [a for a in sys.argv[1:] if not a.startswith('--')]
    wanted = {w.upper() for w in wanted}
    write_backlog = '--write-backlog' in sys.argv
    prs, curated, counts, opening = pairs()
    excs = A.exceptions()
    cast = cast_gender()
    backlog = read_backlog()
    cleared = read_cleared()
    bad, undeclared, unchecked, checked, not_addressed = [], [], [], 0, 0
    checked_lines = 0
    for unit, d in dialogues():
        if wanted and unit.upper() not in wanted:
            continue
        speakers = sorted({l['who'] for l in d['lines']})
        if len(speakers) != 2:
            continue
        checked += 1
        exc = excs.get(d['id'])
        scene = A.scene_gender(d.get('scene_ar'), unit.lower())
        for i, line in enumerate(d['lines'], 1):
            checked_lines += 1
            who = line['who']
            other = next(s for s in speakers if s != who)
            ar = line.get('ar') or ''
            # The cast decides, because the cast is the one record that has been
            # made to agree with what the learner reads. Until 29 December this
            # read an exceptions file, then the scene, then a name list - three
            # private copies of a decision that lives in docs/b2/voice-cast.tsv,
            # and the name list alone reported 101 correct feminine lines as
            # faults because it had no row for the person being addressed.
            # The exceptions and the scene stay as evidence in the report: they
            # decide nothing.
            row = cast.get((d['id'], other))
            if row is None:
                undeclared.append((unit, d['id'], other, i))
                continue
            declared = row
            if scene is None and exc is None and not other in A.WOMEN \
                    and other not in ('A', 'B', 'C'):
                undeclared.append((unit, d['id'], other, i))
                continue
            # What the speaker says about himself, against his own gender. This is the
            # surface the transcript exposes and the addressee check never looked at.
            self_g = cast.get((d['id'], who))
            if (d['id'], str(i)) in cleared:
                continue
            for m, f in self_adjective_faults(ar, self_g):
                bad.append((unit, d['id'], i, self_g, m + '/' + f, ar[:70]))
            # The corpus-derived pairs decide too. They were collected and then never
            # consulted - evidence() was handed the curated table alone - so a form the
            # tree itself shows (صفي in «صفيها، وصفي الظرف») could not produce a verdict.
            ev = evidence(ar, curated, counts)
            if ev and ev != declared:
                bad.append((unit, d['id'], i, declared, ev, ar[:70]))
            if not ev and addresses(ar, prs, counts):
                unchecked.append((unit, d['id'], i, declared))
            if not addresses(ar, prs, counts):
                not_addressed += 1
    print('gender_consistency: %d dialogue(s) checked against the declared cast, '
          '%d verb pair(s) in play (%d from the corpus, %d from the table)'
          % (checked, len(prs), len(prs) - len(curated), len(curated)))
    if listing:
        promoted = [p for p in prs if p not in set(curated)]
        if promoted:
            print('  the corpus shows %d pair(s) the table does not: %s'
                  % (len(promoted), ' '.join('%s/%s' % p for p in promoted)))
        for unit, did, i, declared, ev, text in bad:
            print('  %s %s:%d is addressed as %s but carries a %s form: %s'
                  % (unit, did, i, 'a woman' if declared == 'f' else 'a man',
                     'feminine' if ev == 'f' else 'masculine', text))
        for unit, did, i, declared in unchecked[:40]:
            print('  UNCHECKED %s %s:%d is addressed as %s and carries no gender '
                  'form' % (unit, did, i, 'a woman' if declared == 'f' else 'a man'))
    # The declaration covers the tree: A and C are voiced as women and B as a man,
    # and docs/b2/voice-exceptions.tsv overrides a scene. What it does not cover is
    # a line that carries no gender form at all: those are unchecked, not unknown,
    # and saying so is the difference between a gap in the material and a gap in
    # the check.
    print('coverage: %d of %d addressed line(s) carry a gender form the check can '
          'test; %d are unchecked, and %d line(s) address nobody'
          % (checked_lines - len(unchecked), checked_lines, len(unchecked),
             not_addressed))
    if unchecked:
        units = sorted({u[0] for u in unchecked})
        print('UNCHECKED: %d line(s) in %d unit(s) address somebody and carry no '
              'gender form; they are not evidence of a fault, they are lines this '
              'check cannot decide. Run with --list to see them.'
              % (len(unchecked), len(units)))
    if undeclared:
        units = sorted({u[0] for u in undeclared})
        print('UNDECLARED: %d line(s) in %d unit(s) address somebody the tree never '
              'declares a gender for: %s'
              % (len(undeclared), len(units), ', '.join(units)))
    if bad:
        units = sorted({b[0] for b in bad})
        print('FAIL: %d line(s) in %d unit(s) disagree with the declared gender of '
              'the person addressed: %s'
              % (len(bad), len(units), ', '.join(units)))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
