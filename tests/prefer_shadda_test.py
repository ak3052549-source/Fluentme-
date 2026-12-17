#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""أفضل meaning "I prefer" carries the shadda; أفضل meaning "better" does not.

The Arabic reader found both spellings doing both jobs in one level. The two are one letter
apart and they are different words: أفضّل أن أخسر الرقم is "I would rather lose the figure",
and جواب أفضل من وعد is "a better answer than a promise". Without the shadda the reader has
to work out from the sentence which one is meant, and a learner meeting the card for the
first time cannot.

The rule is mechanical, so it is a check and not a reading pass:
  أفضل followed by أن, لو or ألا is the verb and takes the shadda
  أفضّل followed by من is the adjective and must not

    python3 tests/prefer_shadda_test.py [--list]
"""
import glob, io, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
SHADDA = '\u0651'


def main():
    listed = '--list' in sys.argv
    bad = []
    files = glob.glob(os.path.join(DATA, '*.ts')) + glob.glob(os.path.join(DATA, 'lang', 'ar', '*.ts'))
    for path in sorted(files):
        text = io.open(path, encoding='utf-8').read()
        for m in re.finditer(r'أفضل\s+(أن|لو|ألا)|أفضّل\s+من', text):
            line = text.count('\n', 0, m.start()) + 1
            bad.append((os.path.basename(path), line, m.group(0)))
    for name, line, frag in bad:
        if listed:
            print('FAIL %s:%d %r' % (name, line, frag))
        else:
            print('FAIL %s:%d %r' % (name, line, frag))
    if bad:
        print('prefer_shadda_test: %d shadda fault(s)' % len(bad))
        return 1
    print('prefer_shadda_test: أفضل أن / أفضل لو / أفضل ألا all carry the shadda, and أفضّل من does not')
    return 0


if __name__ == '__main__':
    sys.exit(main())
