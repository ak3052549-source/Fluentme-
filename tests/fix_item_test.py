#!/usr/bin/env python3
"""A correct-the-sentence item must contain the error it asks the learner to fix,
and must not mark a correct correction wrong.

Unit 15's row on through / across / along asked the learner to correct "Walk
across the street to the corner." That sentence is correct English - across is
exactly what the row teaches - so there was nothing to fix, and the only way to
score it was to guess which of two correct prepositions the key wanted.

The first repair replaced the wrong word with "through", which is wrong here,
but left a single accepted answer, "along". A learner who reads through and
reaches for the preposition of crossing writes "across", which is also correct,
and was marked wrong. Same defect, quieter: the item accepted one of two right
answers.

Three tiers, kept apart:
- hard: the wrong sentence is the same as an accepted one once case,
  punctuation and spacing are ignored. There is provably nothing to correct.
  This fails the run.
- preposition slot: the item's key differs from the wrong sentence by a
  preposition. The course teaches a closed set of them, so for these the script
  prints every substitution from that set and how many of them the item
  accepts. An item that accepts only one is listed for a read, because another
  preposition from the set may be just as correct in that sentence. This does
  not fail the run - only a human can say which substitutions are correct -
  but the list is short and each line is one item.
- one-word diff: the wrong and the key differ by a single non-preposition
  word, which needs a read too. Reported, not failed.

Run: python3 tests/fix_item_test.py
"""
import glob
import re
import sys

PREPS = ['across', 'along', 'through', 'over', 'past', 'into', 'onto',
         'around', 'down', 'up', 'toward', 'behind', 'beside', 'under']


def norm(t):
    t = t.lower().replace('’', "'")
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


items = []
for path in sorted(glob.glob('src/data/*.ts')):
    src = open(path).read()
    for m in re.finditer(r'"kind":\s*"fix"', src):
        seg = src[m.start():m.start() + 900]
        w = re.search(r'"wrong":\s*"((?:[^"\\]|\\.)*)"', seg)
        a = re.search(r'"accept":\s*\[(.*?)\]', seg, re.S)
        if not w or not a:
            continue
        items.append((path.split('/')[-1], w.group(1),
                      re.findall(r'"((?:[^"\\]|\\.)*)"', a.group(1))))

hard, soft, prep_single, prep_multi = [], [], [], []
for f, wrong, acc in items:
    nw = norm(wrong)
    if any(norm(a) == nw for a in acc):
        hard.append((f, wrong, acc))
        continue
    if not acc:
        continue
    wt, kt = nw.split(), norm(acc[0]).split()
    if len(wt) != len(kt):
        continue
    diffs = [i for i in range(len(wt)) if wt[i] != kt[i]]
    if len(diffs) != 1:
        continue
    i = diffs[0]
    a, b = wt[i], kt[i]
    if b in PREPS or a in PREPS:
        # Which prepositions from the taught set does this item accept at that slot?
        accepted = set()
        for cand in acc:
            ct = norm(cand).split()
            if len(ct) == len(wt) and ct[i] in PREPS:
                accepted.add(ct[i])
        row = (f, wrong, sorted(accepted), wt[:i] + ['{}'] + wt[i + 1:])
        if len(accepted) >= 2:
            prep_multi.append(row)
        else:
            prep_single.append(row)
    else:
        soft.append((f, wrong, acc[0], a, b))

print(f'correct-the-sentence items read: {len(items)}')
print(f'nothing to correct (wrong sentence is an accepted one): {len(hard)}')
for f, wrong, acc in hard:
    print('  ', f, '|', wrong[:60], '| accepted:', acc[0][:50])

print(f'preposition-slot items: {len(prep_single) + len(prep_multi)} '
      f'({len(prep_multi)} accept more than one, {len(prep_single)} accept one)')
for f, wrong, accepted, parts in prep_single:
    print('  READ', f, '| accepts only:', ','.join(accepted) or '(none from the set)')
    for p in PREPS:
        print('        ', ' '.join(parts).format(p))
print(f'differ by one non-preposition word, for a read: {len(soft)}')
for f, wrong, key, a, b in soft[:12]:
    print('  ', f, '|', wrong[:52], '| ->', key[:44], f'({a} -> {b})')

if hard:
    print('FAIL: an item asks for a correction that is already there.')
    sys.exit(1)
print('PASS: no item asks the learner to fix a sentence that is already correct.')
