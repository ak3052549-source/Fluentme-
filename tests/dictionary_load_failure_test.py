#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The dictionary must fail loudly, not load for ever.

The fault this exists to stop: import('./dict/entries') had no catch, and the only thing drawn
while entries was null was «جارٍ تحميل القاموس…». A dropped connection, a rotated chunk name or
a blocked request left that line on screen permanently - a loading state that is indistinguishable
from patience, on a screen the learner opened on purpose.

What it checks: that the import carries a catch, that the hook reports the failure and offers a
retry, and that the screen draws the failure instead of the loading line when it happens.

What this cannot conclude: it reads src/Dictionary.tsx. A catch that sets the wrong flag, or a
retry that does not re-run the import, would pass this and fail a learner. The behaviour is
proved by the walk harness, not here - and until that step exists this test says only that the
code is shaped correctly.
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'Dictionary.tsx')


def main():
    if not os.path.exists(SRC):
        print('dictionary_load_failure_test: FAIL -- src/Dictionary.tsx is not there')
        return 1
    s = io.open(SRC, encoding='utf-8').read()
    bad = []
    m = re.search(r"import\('\./dict/entries'\)(.{0,400})", s, re.S)
    if not m:
        bad.append('Dictionary.tsx does not import the entries chunk where this test can see it')
    elif '.catch(' not in m.group(1):
        bad.append('the entries import has no catch, so a failed fetch loads for ever')
    if 'retry' not in s:
        bad.append('the hook offers no retry, so a failed load can only be escaped by leaving the screen')
    if 'جارٍ تحميل القاموس' not in s:
        bad.append('the loading line is gone - check that this test still reads the right screen')
    # The failure has to be drawn in place of the loading line, not beside it.
    if not re.search(r"entriesFailed\s*\?\s*\(", s):
        bad.append('the screen does not branch on the failure, so the loading line would still be what a learner sees')
    if bad:
        print('dictionary_load_failure_test: %d problem(s)' % len(bad))
        for b in bad:
            print('  ' + b)
        return 1
    print('dictionary_load_failure_test: the entries chunk is caught, reported, and retryable, and the '
          'screen draws the failure where the loading line was')
    return 0


if __name__ == '__main__':
    sys.exit(main())
