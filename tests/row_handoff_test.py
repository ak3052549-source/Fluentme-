#!/usr/bin/env python3
"""A finished row must hand on, not reopen itself.

The unit's rows are words, each grammar point, the review, each listen, the exam, and
openNextRow walks that list from the row that just finished to the next one that is not
done. Its `done` flags were read from the render's own `p`, and the handler that calls it
commits the new progress in the same breath - so the row the learner had just completed
still looked undone, and the screen reopened it.

Seen on 29 December 2026: a walker pressed «تم» on B2U15's review, the card stayed up with
the completion line on it, and the listens stayed grey until a second pass asked three
different items and stuck. The flag was written both times; the first press threw the
learner back into the thing he had just done.

The rule this holds: openNextRow is given the progress that was just committed, and every
call site passes one. A call that does not is the same fault again.

Run: python3 tests/row_handoff_test.py
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'src', 'App.tsx')


def main():
    src = open(APP, encoding='utf-8').read()
    bad = []
    sig = 'function openNextRow(u: string, afterKey: string, now: Progress = p)'
    if sig not in src:
        bad.append('openNextRow does not take the committed progress')
    # The row flags must be read from `now`, never from `p`.
    body = src[src.index(sig):]
    body = body[:body.index('\n    }')]
    for field in ("now.steps[g.id]", "now.steps['R:' + u]", "now.steps[convKey(d)]", "now.units[u]"):
        if field not in body:
            bad.append('openNextRow still reads %s from the render' % field.replace('now.', ''))
    # Every call site but the definition passes three arguments.
    calls = [m for m in re.finditer(r'openNextRow\(([^;]*?)\);', src) if 'u: string' not in m.group(0)]
    for m in calls:
        args = m.group(1)
        if args.count(',') < 2:
            line = src[:m.start()].count('\n') + 1
            bad.append('line %d: openNextRow(%s) has no committed progress' % (line, args))
    # Planted: a two-argument call must be caught by the same rule.
    planted = 'openNextRow(u, \'R:\' + u);'
    if len(re.findall(r'openNextRow\(([^;]*?)\);', planted)[0].split(',')) >= 3:
        bad.append('the planted two-argument call was not caught')
    if len(calls) < 5:
        bad.append('only %d call site(s) found - the scan is not reading the file' % len(calls))
    for b in bad:
        print('FAIL ' + b)
    if bad:
        return 1
    print('ok: %d call site(s) hand on with the progress they just committed' % len(calls))
    return 0


if __name__ == '__main__':
    sys.exit(main())
