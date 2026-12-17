#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One spelling convention: British -ise, everywhere in English running text.

A reader found unit 3 splitting organised against prioritize inside one unit. B2 settles it
by usage rather than by preference: organise, recognise and realise are what the level below
writes, and no -ize form appears in it. So C1 follows, and the convention is a check so a unit
cannot split again.

The headword itself is the exception: a card is spelled the way the word pool lists it, and
`prioritize` is the pool's spelling. The check skips a hit that is exactly a card's headword,
and everything else, in a dialogue, an example, a grammar box, a pattern box or an exam item,
has to be -ise.

    python3 tests/spelling_ise_test.py [--list]
"""
import glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
HIT = re.compile(r'\b[A-Za-z]+iz(?:e|es|ed|ing|ation|ations)\b')

# size is not an -ise verb: British English writes size, sized and sizing too, and the
# suffix pattern cannot tell it from organise. Unit 16's phrasal card size up put
# four of these in front of the check, and the answer is the word, not the card.
NOT_AN_ISE_VERB = {'size', 'sizes', 'sized', 'sizing'}


def headwords():
    out = set()
    for path in glob.glob(os.path.join(DATA, '*.ts')):
        try:
            s = io.open(path, encoding='utf-8').read()
            arr = json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]
        except Exception:
            continue
        if not isinstance(arr, list):
            continue
        for c in arr:
            if isinstance(c, dict) and isinstance(c.get('en'), str):
                out.add(c['en'].strip().lower())
    return out


def main():
    words = headwords()
    bad = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        for m in HIT.finditer(text):
            w = m.group(0)
            if w.lower() in words or w.lower() in NOT_AN_ISE_VERB:
                continue
            line = text.count('\n', 0, m.start()) + 1
            bad.append((os.path.basename(path), line, w))
    for name, line, w in bad:
        print('FAIL %s:%d %s' % (name, line, w))
    if bad:
        print('spelling_ise_test: %d -ize form(s) in a level that writes -ise' % len(bad))
        return 1
    print('spelling_ise_test: no -ize form outside a headword')
    return 0


if __name__ == '__main__':
    sys.exit(main())
