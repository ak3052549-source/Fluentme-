#!/usr/bin/env python3
"""A correct-the-sentence item must contain the error it asks the learner to fix.

Unit 15's row on through / across / along asked the learner to correct "Walk
across the street to the corner." That sentence is correct English - across is
exactly what the row teaches - so there was nothing to fix, and the only way to
score it was to guess which of two correct prepositions the key wanted.

Two tiers, kept apart:
- hard: the wrong sentence is the same as an accepted one once case,
  punctuation and spacing are ignored. There is provably nothing to correct.
  This fails the run.
- soft: the wrong sentence differs from the key by a single word, and both
  words can be grammatical in that place. A script cannot tell a real error
  from a stylistic choice, so these are reported for a read and do not fail.
  The unit-15 item was in this tier before it was fixed.

Run: python3 tests/fix_item_test.py
"""
import glob
import re
import sys

def norm(t):
    t = t.lower().replace('’', "'")
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()

items = []
for path in sorted(glob.glob('src/data/*.ts')):
    src = open(path).read()
    for m in re.finditer(r'"kind":\s*"fix"', src):
        seg = src[m.start():m.start() + 700]
        w = re.search(r'"wrong":\s*"((?:[^"\\]|\\.)*)"', seg)
        a = re.search(r'"accept":\s*\[(.*?)\]', seg, re.S)
        if not w or not a:
            continue
        items.append((path.split('/')[-1], w.group(1), re.findall(r'"((?:[^"\\]|\\.)*)"', a.group(1))))

hard, soft = [], []
for f, wrong, acc in items:
    nw = norm(wrong)
    if any(norm(a) == nw for a in acc):
        hard.append((f, wrong, acc))
        continue
    if not acc:
        continue
    wt, kt = nw.split(), norm(acc[0]).split()
    if len(wt) == len(kt):
        diffs = [i for i in range(len(wt)) if wt[i] != kt[i]]
        if len(diffs) == 1:
            soft.append((f, wrong, acc[0], wt[diffs[0]], kt[diffs[0]]))

print(f'correct-the-sentence items read: {len(items)}')
print(f'nothing to correct (wrong sentence is an accepted one): {len(hard)}')
for f, wrong, acc in hard:
    print('  ', f, '|', wrong[:60], '| accepted:', acc[0][:50])
print(f'differ by one word, for a read: {len(soft)}')
for f, wrong, key, a, b in soft[:12]:
    print('  ', f, '|', wrong[:52], '| ->', key[:44], f'({a} -> {b})')
if hard:
    print('FAIL: an item asks for a correction that is already there.')
    sys.exit(1)
print('PASS: no item asks the learner to fix a sentence that is already correct.')
