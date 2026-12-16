#!/usr/bin/env python3
"""Times are a rule, not a sentence to avoid.

A line says "Hunger moved the picnic to ten thirty" and the recogniser writes
"to 1030". The audio is right and the transcript is the same time in notation, so
the normaliser has to read it as the words that were spoken; otherwise a sentence
with a time in it fails verification and the temptation is to write the time out of
the content. That is the wrong way round.

This test pins the rule:
- "1030" after a time preposition is ten thirty, and a year ("in 1999") is not.
- "9.30" and "at 715" read as the words.
- "half past ten", "quarter past eight" and "quarter to seven" are the same clock
  written a different way.
- The case that started this: the picnic sentence matches its own transcript.

Run: python3 tests/times_rule_test.py
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
import verify_unit_audio as V  # noqa: E402


CASES = [
    ('to 1030', 'to ten thirty'),
    ('at 715', 'at seven fifteen'),
    ('by 9.30', 'by nine thirty'),
    ('half past ten', 'ten thirty'),
    ('quarter past eight', 'eight fifteen'),
    ('quarter to seven', 'six forty five'),
    ('ten thirty', 'ten thirty'),
    ('in 1999', 'in 1999'),
    ('at 2400', 'at 2400'),
    # A figure after "from" is a number, not a clock: "from 400 to 60" is four
    # hundred and sixty, and reading the 400 as four o'clock turned it into
    # "four zero" and failed a correct line in B2U20. It stays a figure here
    # and the number rule spells it "four hundred" afterwards.
    ('from 400 to 60', 'from 400 to 60'),
    ('at 400', 'at 400'),
]


def main():
    bad = []
    for given, want in CASES:
        got = V._times(given)
        if got != want:
            bad.append('%r read as %r, not %r' % (given, got, want))
    # The case the rule exists for: a line with a spoken time against a transcript
    # that wrote the same time as digits.
    line = 'Hunger moved the picnic to ten thirty.'
    heard = 'Hunger moved the picnic to 1030.'
    if V._times(line) != V._times(heard):
        bad.append('the picnic line and its own transcript still differ: %r vs %r'
                   % (V._times(line), V._times(heard)))
    for row in bad:
        print('FAIL ' + row)
    print('times_rule_test: %d notation cases and 1 spoken case, %d failure(s)'
          % (len(CASES), len(bad)))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
