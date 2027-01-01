"""A unit that is not open is shut at every row.

A learner could walk into a locked unit: the «كلمات الوحدة» row had no gate at all, and the
grammar rows below it started open because stepGate begins with `above = true`. The lesson circles
were the only rows that were properly shut, so the gate looked real and was not.

This checks the wiring of the rule - every step row of a unit is disabled while the unit is not
open, unless that row is already done - rather than the screen, because the screen needs a
browser and the rule is a property of the source.

What it cannot see: whether the disabled row still looks disabled. That is a walker's question.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'src', 'App.tsx')


def main():
    text = open(APP, encoding='utf-8').read()
    fails = []
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'unitIsShut(uId)' not in text:
        fails.append('App.tsx: nothing asks whether the unit itself is open')
    if 'const shut = (done: boolean) => unitShut && !done;' not in text:
        fails.append('App.tsx: no rule for "shut unless already done"')
    # every step row must carry the unit gate in its disabled attribute
    rows = {
        'words': r'data-row="words"',
        'grammar': r'data-row=\{g\.id\}',
        'review': r"data-row=\{?'review'\}?",
        'listen': r'data-row=\{convKey\(dId\)\}',
        'exam': r'data-row="exam"',
    }
    for name, pattern in rows.items():
        m = re.search(pattern, text)
        if not m:
            fails.append('App.tsx: the %s row is gone; this check no longer knows where it is' % name)
            continue
        window = text[max(0, m.start() - 700):m.end() + 700]
        if 'shut(' not in window:
            fails.append('App.tsx: the %s row does not ask whether its unit is open' % name)
    for f in fails:
        print('  ' + f)
    print('locked_unit_test: %d fault(s).' % len(fails))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
