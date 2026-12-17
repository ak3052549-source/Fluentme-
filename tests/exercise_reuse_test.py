#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A grammar exercise may not reprint its own box.

The fault this exists to stop: unit 15 shipped exercise 2 as form 2 with one
word changed ("both teams appear to be waiting") and exercise 3 as form 3 word
for word. The exam reuse check reported the unit clean, because it compares exam
items with the practice and never compares the practice with itself. The pass
that cleaned units 1 to 12 was a pass, so the first new unit wrote the fault
again.

An exercise that is its own box's form line tests the sentence the learner has
just read, not the rule. This test compares every exercise option with the form
examples and the box's own examples: an exact match fails, and so does a correct
answer that differs from a form line by a single word.

Run: python3 tests/exercise_reuse_test.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def one_word_apart(a, b):
    ta, tb = a.split(), b.split()
    if abs(len(ta) - len(tb)) > 1 or not ta or not tb:
        return False
    if len(ta) == len(tb):
        return sum(x != y for x, y in zip(ta, tb)) == 1
    short, long_ = (ta, tb) if len(ta) < len(tb) else (tb, ta)
    for i in range(len(long_)):
        if long_[:i] + long_[i + 1:] == short:
            return True
    return False


def main():
    bad = []
    units = sorted(int(re.search(r'c1u(\d+)grammar', os.path.basename(f)).group(1))
                   for f in glob.glob(os.path.join(DATA, 'c1u*grammar.ts')))
    boxes = 0
    for n in units:
        g = arr(os.path.join(DATA, 'c1u%dgrammar.ts' % n), 'export const C1U%d_GRAMMAR = ' % n) or []
        for box in g:
            boxes += 1
            forms = [canon(f.get('example')) for f in box.get('forms', [])]
            forms += [canon(e) for e in box.get('examples', [])]
            forms = [f for f in forms if f]
            for i, ex in enumerate(box.get('exercises', []), 1):
                opts = ex.get('options') or []
                ans = ex.get('answer', 0)
                for j, o in enumerate(opts):
                    c = canon(o)
                    if not c:
                        continue
                    if c in forms:
                        bad.append((n, box['id'], i, 'option %d reprints a form line' % (j + 1), o[:70]))
                        break
                    if j == ans and any(one_word_apart(c, f) for f in forms):
                        bad.append((n, box['id'], i, 'option %d is a form line with one word changed' % (j + 1), o[:70]))
                        break
    print('exercise_reuse_test: %d unit(s), %d box(es) checked' % (len(units), boxes))
    for n, bid, i, what, txt in bad:
        print('  C1U%d %s exercise %d: %s: %s' % (n, bid, i, what, txt))
    if bad:
        print('FAIL: %d exercise(s) reprint their own box' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
