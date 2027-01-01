#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An ordering card's box must print the same string the grader compares.

The card marked "We are friends." غير صحيح while the box showed "We are friends.": the box
printed one slot per stored token and dropped each tile back into its stored place, so it
always displayed the sentence in the stored order, while the grader compared the order the
learner had actually picked. A learner who picked correctly saw a correct sentence and was
told it was wrong, with feedback teaching the collocation the box already showed.

Two things are checked, over every ordering item in the tree:
  data      the stored tokens are a permutation of the stored answer - the tiles the box can
            print are exactly the words the grader accepts, so no arrangement can be right in
            the box and wrong to the grader for want of a word;
  screen    GrammarRun.tsx prints the picked order (built.map) rather than a slot per stored
            token, so the two can no longer describe different arrangements.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def norm(s):
    return re.sub(r'[^a-z0-9 ]+', ' ', (s or '').lower()).split()


def arrays(path):
    s = io.open(path, encoding='utf-8').read()
    out = []
    for m in re.finditer(r'export const \w+[^=]*= \[', s):
        i = m.end() - 1
        try:
            arr, _ = json.JSONDecoder().raw_decode(s[i:])
        except ValueError:
            continue
        if isinstance(arr, list):
            out.append(arr)
    return out


def main():
    bad = []
    items = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        for arr in arrays(path):
            for box in arr:
                if not isinstance(box, dict):
                    continue
                for ex in box.get('exercises', []) or []:
                    if not isinstance(ex, dict) or ex.get('kind') != 'order':
                        continue
                    items += 1
                    tokens = ex.get('tokens') or []
                    answer = ex.get('answer') or ''
                    if not tokens or not answer:
                        bad.append('%s %s: ordering item with no tokens or no answer'
                                   % (os.path.basename(path), box.get('id', '?')))
                        continue
                    if sorted(norm(' '.join(tokens))) != sorted(norm(answer)):
                        bad.append('%s %s: tokens "%s" are not the words of the answer "%s"'
                                   % (os.path.basename(path), box.get('id', '?'),
                                      ' '.join(tokens), answer))
    src = io.open(os.path.join(ROOT, 'src', 'GrammarRun.tsx'), encoding='utf-8').read()
    # 1 January 2027: this asserted the map's shape; it asserts the named step now.
    if 'pickedOrder(built, ex.tokens)' not in src:
        bad.append('GrammarRun.tsx does not print the picked order in the answer box')
    if 'const at = built.indexOf(n)' in src:
        bad.append('GrammarRun.tsx still places each tile back in its stored slot')
    if bad:
        print('order_card_test: %d problem(s) over %d ordering item(s)' % (len(bad), items))
        for b in bad[:20]:
            print('  ' + b)
        return 1
    print('order_card_test: %d ordering item(s); the box prints what the grader compares' % items)
    return 0


if __name__ == '__main__':
    sys.exit(main())
