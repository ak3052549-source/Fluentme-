#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every exam item carries a stem.

31 December, found by a scan of the tree rather than by walking: seven items shipped with
"prompt": null - C2 unit 4's items 6 to 10 and C2 unit 7's items 6 and 7. A grammar item rendered
«أكمل» over four complete sentences with no blank anywhere; a pattern item rendered «ماذا تقول؟»
over four versions of one sentence. No question line in either case.

Why nothing had them: the reuse scan finds an item by matching its stem text against the unit's
sentences, so an item with no stem is invisible to it, and an export of findings cannot hold a row
with nothing to match. A check built from the thing it is checking cannot see what is absent from
it.

So this rule looks for the absence, not the text: every item in every exam file must carry a
non-empty prompt or q. It names the file and the item number.

What it cannot conclude: that the stem is a good question, or that it matches the item's kind. An
item that asks «Which sentence is correct?» over four wrong sentences passes here and is still
wrong; that is a reading, not a rule.

Run: python3 tests/exam_stem_test.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def items(path):
    raw = io.open(path, encoding='utf-8').read()
    a, b = raw.find('['), raw.rfind(']')
    if a < 0 or b < a:
        return None
    body = re.sub(r'//[^\n]*', '', raw[a:b + 1])
    try:
        return json.loads(body)
    except Exception:
        return None


def main():
    files = sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
    if not files:
        print('exam_stem_test: FAIL -- no exam file matched, so this check asserted nothing')
        return 1
    read = 0
    empty = []
    skipped = []
    for p in files:
        data = items(p)
        if data is None:
            skipped.append(os.path.basename(p))
            continue
        read += 1
        for i, e in enumerate(data, 1):
            stem = e.get('prompt') or e.get('q') or ''
            if not str(stem).strip():
                empty.append('%s item %d (%s)' % (os.path.basename(p), i, e.get('kind', '?')))
    for s in skipped:
        print('  not read: %s (its items could not be parsed as a list)' % s)
    print('exam_stem_test: %d exam file(s) read, %d item(s) with no stem%s'
          % (read, len(empty), ', %d file(s) not read' % len(skipped) if skipped else ''))
    for e in empty:
        print('  FAIL ' + e)
    if skipped:
        print('FAIL: a file that could not be read is not a file that passed')
        return 1
    if empty:
        print('FAIL: %d item(s) with no stem - a learner sees a label over options and no question'
              % len(empty))
        return 1
    print('PASS: every exam item carries a stem')
    return 0


if __name__ == '__main__':
    sys.exit(main())
