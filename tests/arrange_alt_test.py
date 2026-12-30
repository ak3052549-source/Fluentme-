"""An accepted alternative must be buildable from the same chips.

A word-order item gives the learner the target sentence's words as chips. If an alternative
order is not a permutation of those words, the grader can never see it: the learner cannot build
it, and the item would look generous while accepting nothing. C1 unit 4's "on the last day
allowed" / "on the last allowed day" is the case that made this necessary - a learner wrote
correct English, the grader compared against one string, and marked it wrong.

What it cannot decide: whether an alternative is good English. A permutation that is nonsense
passes here and would be accepted by the app, so an alternative is a decision a reader makes.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def tokens(s):
    return sorted(w for w in re.sub(r'[^A-Za-z ]', ' ', s).lower().split() if w)


def main():
    fails = []
    checked = 0
    with_alts = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        for w in arr:
            if not isinstance(w, dict) or 'ex_en' not in w:
                continue
            checked += 1
            alts = w.get('ex_en_alt')
            if not alts:
                continue
            with_alts += 1
            base = tokens(w['ex_en'])
            for alt in alts:
                if tokens(alt) != base:
                    fails.append('%s %s: an alternative is not a permutation of the sentence: %s'
                                 % (os.path.basename(path), w.get('id', '?'), alt[:70]))
                if alt.strip() == w['ex_en'].strip():
                    fails.append('%s %s: an alternative repeats the answer'
                                 % (os.path.basename(path), w.get('id', '?')))
    for f in fails:
        print('  ' + f)
    print('arrange_alt_test: %d word(s) with a sentence read, %d with an accepted alternative, '
          '%d fault(s). It checks the chips, not the English.' % (checked, with_alts, len(fails)))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
