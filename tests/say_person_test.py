#!/usr/bin/env python3
"""A say item's English key must name the same people its Arabic prompt names.

Two B1 U8 items asked for a sentence in the second person and keyed it in the
first ("قل إن القطار كان قد غادر قبل أن تصل." with "The train had left before I
arrived."), and one asked for a third person and keyed it in the second ("تقول
إنك كنت تنوي الاتصال به" with "I was going to call you"). A learner who wrote
exactly what the Arabic asked for was shown a comparison screen telling them
their answer was not the expected one.

What is checkable, and what is not:
- Third person: an Arabic clitic that points at someone other than the speaker or
  the listener (به, لها, شحنه) must show up in the English key as him, her, he,
  she, them or their. That direction is checked here.
- Second person is NOT checkable this way: the Arabic prompt addresses the
  learner as "you" in nearly every item ("تقول إنك...", "تسأل..."), while the
  English answer is what the learner says about himself, so "I" is correct. A
  rule on it flagged 40 of 53 items and almost every one was right. It is left
  out on purpose rather than shipped as noise.

Run: python3 tests/say_person_test.py
"""
import glob
import re
import sys

# Third-person clitics. عليه is excluded on purpose: in "تقول إن عليه أن..." it is
# an obligation on the learner, not a third person, and it was the one flag the
# first version of this rule produced.
AR_THIRD = re.compile(r'(?<![\u0600-\u06FF])(به|لها|له|بها|عليها|منه|منها|معه|معها|شحنه|بيته|أخوه|أخوها|زوجته|زوجها|أبوه|أمها)(?![\u0600-\u06FF])')
EN_THIRD = re.compile(r'\b(him|his|he|her|hers|she|them|their)\b', re.I)


def main():
    # The fixture the two fixed items came from: the Arabic says him, the key said you.
    if not (AR_THIRD.search('تقول إنك كنت تنوي الاتصال به لكن الهاتف نفد شحنه.')
            and not EN_THIRD.search('I was going to call you, but my phone died.')):
        print('FAIL: the rule does not catch the item it was written for')
        return 1

    items, hits = [], []
    for path in sorted(glob.glob('src/data/*.ts')):
        src = open(path).read()
        for m in re.finditer(r'"kind": "say"', src):
            seg = src[m.start():m.start() + 700]
            ar = re.search(r'"prompt_ar": "((?:[^"\\]|\\.)*)"', seg)
            acc = re.search(r'"accept": \[(.*?)\]', seg, re.S)
            ans = re.search(r'"answer": "((?:[^"\\]|\\.)*)"', seg)
            if not ar:
                continue
            keys = re.findall(r'"((?:[^"\\]|\\.)*)"', acc.group(1)) if acc else []
            if ans:
                keys.append(ans.group(1))
            if not keys:
                continue
            items.append((path.split('/')[-1], ar.group(1), keys))

    print('say items read: %d' % len(items))
    if len(items) < 40:
        print('FAIL: read only %d say items - the reader is not seeing the tree' % len(items))
        return 1
    for f, ar, keys in items:
        if AR_THIRD.search(ar) and not EN_THIRD.search(keys[0]):
            hits.append((f, ar[:50], keys[0][:60]))
    print('Arabic names a third person and the key does not: %d' % len(hits))
    for h in hits[:12]:
        print('   ', h[0], '|', h[1], '|', h[2])
    if hits:
        print('FAIL: a say item answers in the wrong person.')
        return 1
    print('PASS: every say key names the third person its Arabic names.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
