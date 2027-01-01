"""A finished unit is a door, not a summary.

A learner who had done all five lessons of a unit saw the unit collapse to a header carrying a
tick and nothing else. Its review, its listens and its exam were drawn only under the unit's LAST
lesson circle, so they were not on the page at all - and the header did not look like a control.
The fix puts the header's own step rows first, directly under the unit's name, and the finished
circles below them, so nothing is lost and the rows cannot be read as the next unit's.

This checks the wiring, not the screen: that the header announces itself as a control, that the
step rows are drawn once and before the circles, and that the circles keep their door. What it
cannot see: whether the header looks tappable on a phone, whether the chevron renders, or whether
the rows fit. Those are a walker's questions and are answered by a screenshot, not here.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'src', 'App.tsx')
AR = os.path.join(ROOT, 'src', 'ar.ts')


def main():
    text = open(APP, encoding='utf-8').read()
    ar = open(AR, encoding='utf-8').read()
    fails = []

    # 1. the finished branch is no longer the collapsed-only branch
    if 'if (unitDone && !openUnits' in text:
        fails.append('App.tsx: a finished unit still draws only while collapsed')
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'unitFinished(g.items)' not in text:
        fails.append('App.tsx: the finished-unit branch is gone; this check no longer knows where it is')

    # 2. the header says it is a control
    if 'aria-expanded={opened}' not in text:
        fails.append('App.tsx: the finished-unit header does not announce whether it is open')
    if 'Icon name="chevron"' not in text:
        fails.append('App.tsx: the finished-unit header carries no chevron')
    if 'stepsLeftText(stepsLeft(g.unitId))' not in text:
        fails.append('App.tsx: the finished-unit header does not say what is left')

    # 3. rows before circles, and the circles still open a lesson
    if 'className="fm-unitcircles"' not in text:
        fails.append('App.tsx: the finished unit has no circle block')
    else:
        i_rows = text.index('{unitSteps(g.unitId)}')
        i_circ = text.index('className="fm-unitcircles"')
        if i_rows > i_circ:
            fails.append('App.tsx: the circles are drawn above the step rows')
        window = text[i_circ:i_circ + 900]
        if 'startLesson(l)' not in window:
            fails.append('App.tsx: a finished unit\'s lesson circle no longer opens the lesson')

    # 4. one copy of the step rows, still drawn under an open unit's last circle
    copies = len(re.findall(r'className="fm-unitsteps"', text))
    if copies != 1:
        fails.append('App.tsx: %d copies of the step rows; the block must exist once' % copies)
    if '{last && unitSteps(uId)}' not in text:
        fails.append('App.tsx: an open unit\'s last lesson circle no longer draws the step rows')

    # 5. the count covers every row a unit can have
    m = re.search(r'const stepsLeft = \(uId: string\) => \{(.*?)\n    \};', text, re.S)
    if not m:
        fails.append('App.tsx: no stepsLeft; the header count has no source')
    else:
        body = m.group(1)
        for need, what in [('wordsDone', 'the words row'), ('unitGrammar', 'the grammar rows'),
                           ("'R:'", 'the review'), ('unitTexts', 'the listens'),
                           ('examPassed', 'the exam')]:
            if need not in body:
                fails.append('App.tsx: stepsLeft does not count %s' % what)

    # 6. the four Arabic count forms, in Arabic-Indic digits
    for form in ['كل الخطوات تمّت', 'خطوة واحدة فاضلة', 'خطوتان فاضلتان',
                 "' خطوات فاضلة'", "' خطوة فاضلة'"]:
        if form not in ar:
            fails.append('ar.ts: missing the count form %r' % form)
    if 'export function stepsLeftText' not in ar:
        fails.append('ar.ts: stepsLeftText is gone')

    for f in fails:
        print('  ' + f)
    print('done_unit_test: %d fault(s).' % len(fails))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
