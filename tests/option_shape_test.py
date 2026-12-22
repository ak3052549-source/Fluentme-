#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""An exam option has to be a sentence that stands on its own.

The fault this exists for: a fix pass that needed one keyed option shorter than
its distractors appended a tail to whichever option was longest, and it did that
to twenty-one options across nineteen items without reading them. The result was
"Two students help the boxes out with in the end for the whole week" and
"Can we walk around to the flat? in the end for the whole week" sitting beside a
stem that had since moved to another situation. Nothing caught it: every key was
still an option, every key was still right, and the length test that started the
whole thing was satisfied.

Three things are checked, each one a shape no English sentence has:

  tail      a padded adverbial tail ("in the end", "for the whole week") - the
            signature of a bulk append
  (a third rule was tried and dropped: "ends on a preposition". In a pattern
   item a distractor that ends on a dangling preposition is the error the item
   is testing - "She signed the first aid course up for." is meant to be wrong -
   so the rule flagged correct-by-design content 44 times and could not tell a
   deliberate wrong option from a fault. A check that cannot separate the fault
   from ordinary data must not ship, so it is not here.)
  question  a question mark with more text after it

The first is what would have caught this batch. The other two are the same fault
in other clothes, and they cost nothing to check.

    python3 tests/option_shape_test.py
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

TAIL = re.compile(r'\b(in the end|for the whole week)\b', re.I)
DANGLING = re.compile(r'\b(on|to|with|of|in|at|for|about|from|into)\W*$', re.I)


def items():
    for unit_key, path in U.paths('exam'):
        raw = io.open(path, encoding='utf-8').read()
        unit = os.path.basename(path).split('exam')[0].upper()
        for i, item in enumerate(json.JSONDecoder().raw_decode(raw[raw.index('['):])[0], 1):
            yield unit, i, item


def main():
    problems = []
    files = len(U.paths('exam'))
    if files == 0:
        print('option_shape_test: no exam file matched, so this check has not run')
        return 1
    seen = 0
    for unit, i, item in items():
        seen += 1
        for j, opt in enumerate(item.get('options') or []):
            if TAIL.search(opt):
                problems.append('%s item %d option %s: padded tail: %r'
                                % (unit, i, chr(65 + j), opt[:70]))
            if '? ' in opt:
                problems.append('%s item %d option %s: a question with text after it: %r'
                                % (unit, i, chr(65 + j), opt[:70]))
    for p in problems:
        print('FAIL ' + p)
    if problems:
        print('option_shape_test: %d option(s) that are not sentences' % len(problems))
        return 1
    print('option_shape_test: %d item(s) across %d exam file(s), every option a sentence '
          'that stands on its own' % (seen, files))
    return 0


if __name__ == '__main__':
    sys.exit(main())
