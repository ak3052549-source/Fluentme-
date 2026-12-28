#!/usr/bin/env python3
"""A say item about obligation must accept the have-to form.

"عليك أن تنعطف هنا" has two correct English renderings: "Must I turn here?" and
"Do I have to turn here?". The second is the more common in speech and is the
one a learner reaches for first; an item that accepts only the first sends a
correct answer to the compare screen, which teaches the learner that their
correct answer was questionable.

The rule this checks: every say item whose Arabic cue carries obligation
wording and whose accepted answers use "must" must also accept a "have to"
rendering. Prohibition (ممنوع / لا يجب) is deliberately NOT converted: that is
a different teaching point and the item should keep it strict.

Run: python3 tests/say_modal_test.py
"""
import glob
import re
import sys

OBLIGATION_AR = re.compile(r'عليك|عليه|عليها|لازم|يجب|ضروري')
items = []
for path in sorted(glob.glob('src/data/*.ts')):
    src = open(path).read()
    for m in re.finditer(r'"kind":\s*"say"', src):
        seg = src[m.start():m.start() + 700]
        cue = re.search(r'"prompt_ar":\s*"([^"]+)"', seg)
        acc = re.search(r'"accept":\s*\[(.*?)\]', seg, re.S)
        if not cue or not acc:
            continue
        items.append((path.split('/')[-1], cue.group(1), re.findall(r'"([^"]+)"', acc.group(1))))

bad = []
for f, cue, acc in items:
    if not OBLIGATION_AR.search(cue):
        continue
    if re.search(r'ممنوع|لا يجب', cue):
        continue          # prohibition keeps its own form
    joined = ' '.join(acc).lower()
    if re.search(r'\bmust\b', joined) and not re.search(r'\b(have|has) to\b', joined):
        bad.append((f, cue, acc))

print(f'say items read: {len(items)}')
print(f'obligation items that accept must but not have to: {len(bad)}')
for f, cue, acc in bad:
    print('  ', f, '|', cue[:50], '|', ' / '.join(acc)[:80])
if bad:
    print('FAIL: a correct have-to rendering would be second-guessed.')
    sys.exit(1)
print('PASS: every obligation item accepts the have-to form of its own modal.')
