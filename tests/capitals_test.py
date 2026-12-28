#!/usr/bin/env python3
"""A sentence the learner reads starts with a capital letter, and the pronoun I is
capitalised wherever it stands.

The fault this exists for: unit 8's row on future forms shipped its whole option
set in lower case - "we are presenting the plan on Thursday, and the room is
booked." - including the pronoun, in a row that teaches how to form a sentence.
It is not a rendering fault; the strings are lower case in the data, and the
same shape is all over the tree: option sets and exam items written in lower
case by whatever produced them.

This is a ratchet, not a pass. It reports the count it found and fails when the
count goes up, so the number can only come down and nobody adds a new one. The
count is in the output, every run, because "clean" and "no worse than before"
are different claims and this file must not let them sound alike.

Run: python3 tests/capitals_test.py
"""
import glob
import re
import sys
from collections import Counter

# Set at 1185 and 17 on 28 December 2026, after unit 8's row was rewritten, and
# taken to zero on 29 December when the whole tree was read: 1080 option strings
# and 98 explanation strings capitalised, 18 strings with a lower-case i fixed.
# Never raise these. At zero the check is no longer a ratchet - any string that
# starts a sentence in lower case fails it.
BASELINE_SENTENCE = 0
BASELINE_PRONOUN = 0

ARABIC = re.compile(r'[\u0600-\u06FF]')
LOWER_I = re.compile(r"(?<![A-Za-z])i(?![A-Za-z'])")


def read_strings():
    out = []
    for path in sorted(glob.glob('src/data/*.ts')):
        src = open(path).read()
        for m in re.finditer(r'"((?:[^"\\]|\\.)*)"\s*(?=[,\]}:]|$)', src):
            s = m.group(1)
            if not re.search(r'[A-Za-z]', s) or ARABIC.search(s):
                continue
            out.append((path.split('/')[-1], s))
    return out


def main():
    strings = read_strings()
    if len(strings) < 100000:
        print('FAIL: read only %d strings from src/data - the reader is not seeing the tree'
              % len(strings))
        return 1
    sentence, pronoun = [], []
    for f, s in strings:
        if re.search(r'[.?!]\s*$', s) and re.match(r'[a-z]', s):
            sentence.append((f, s))
        if len(s.split()) >= 2 and LOWER_I.search(s):
            pronoun.append((f, s))

    print('strings read: %d' % len(strings))
    print('sentences starting lower-case: %d (baseline %d)' % (len(sentence), BASELINE_SENTENCE))
    for f, n in Counter(f for f, _ in sentence).most_common(8):
        print('   %-22s %d' % (f, n))
    print('lower-case pronoun i: %d (baseline %d)' % (len(pronoun), BASELINE_PRONOUN))
    for f, s in pronoun[:8]:
        print('   ', f, '|', s[:64])

    bad = False
    if len(sentence) > BASELINE_SENTENCE:
        print('FAIL: %d more lower-case sentences than the %d this check was set at'
              % (len(sentence) - BASELINE_SENTENCE, BASELINE_SENTENCE))
        bad = True
    if len(pronoun) > BASELINE_PRONOUN:
        print('FAIL: %d more lower-case pronouns than the %d this check was set at'
              % (len(pronoun) - BASELINE_PRONOUN, BASELINE_PRONOUN))
        bad = True
    if bad:
        return 1
    print('PASS: no new lower-case sentences or pronouns; %d sentences and %d pronouns '
          'remain to be fixed, and that number may only go down.' % (len(sentence), len(pronoun)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
