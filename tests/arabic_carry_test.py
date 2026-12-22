#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Two Arabic faults a reader caught three times, swept instead of patched.

1. تكبّد. The party who carries a cost is the subject and the cost is the object:
   سنتكبّد رسمًا, not سيتكبّد التأخير رسمًا. A delay cannot carry a cost. The check fails
   a تكبّد form whose next word is a definite noun (ال...), which is the shape the fault
   took every time.

2. A missing shadda that makes a different word: المركز (the centre) for المركَّز (the
   emphasised part), and تُدِن (indicative) where the jussive تُدِنْ is meant. The two
   shapes the reader found are checked by name; this is a sweep for the cases we know,
   not a proof that every shadda is right, and it says so.

    python3 tests/arabic_carry_test.py [--list]
"""
import glob, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

RULES = [
    (re.compile(r'[يتن]تكبّد\s+ال'), 'تكبّد takes the party who carries the cost as its subject, not the cost'),
    (re.compile(r'المركز\s+عليه'), 'the emphasised part is المركَّز عليه, not المركز عليه'),
    (re.compile(r'فَلْتُدِن\s'), 'the jussive is فَلْتُدِنْ, with the sukun'),
    (re.compile('[\u0621-\u064a]\u0640[\u0621-\u064a]'), 'a tatweel inside a word prints as a stretched connector'),
]


def main():
    bad = []
    paths = sorted(glob.glob(os.path.join(DATA, '*.ts')) + glob.glob(os.path.join(DATA, 'lang', 'ar', '*.ts')))
    if not paths:
        print('arabic_carry_test: FAIL -- no data files matched, so this check asserted nothing')
        return 1
    for path in paths:
        text = io.open(path, encoding='utf-8').read()
        for rx, why in RULES:
            for m in rx.finditer(text):
                line = text.count('\n', 0, m.start()) + 1
                bad.append('%s:%d %r -- %s' % (os.path.basename(path), line, m.group(0), why))
    for b in bad:
        print('FAIL %s' % b)
    if bad:
        print('arabic_carry_test: %d Arabic fault(s) in %d data file(s)' % (len(bad), len(paths)))
        return 1
    print('arabic_carry_test: %d data file(s) scanned; no تكبّد with the cost as its subject, and the known shadda cases are right' % len(paths))
    return 0


if __name__ == '__main__':
    sys.exit(main())
