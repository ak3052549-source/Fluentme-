"""A listen can be finished after a wrong answer.

C1 unit 6, listen 2: answer wrong, press «جرّب مرة أخرى», answer right, press «أنهِ المحادثة» - and
the card read «٠ من ١» with one button, «أعد المحاولة», for ever. The score was only credited when
the first attempt was right (`if (pick === od.ans && !retry)`), so a learner who missed once and
did exactly what the app told them could not finish the row, and that row gates the next listen
and the unit exam. The only way out was to leave the row and start it again, which nothing on the
screen suggests.

What it cannot see: whether the retry path renders. This reads the one line that decides whether a
right answer is worth a point; the walk is what proves the screen.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TALK = os.path.join(ROOT, 'src', 'UnitTalk.tsx')


def main():
    text = open(TALK, encoding='utf-8').read()
    fails = []
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'if (isRight(pick, od)) setScore(score + 1);' not in text:
        fails.append('UnitTalk.tsx: a right answer after a retry is not credited')
    if re.search(r'if \(pick === od\.ans && !retry\)', text):
        fails.append('UnitTalk.tsx: the retry guard is back, so a missed listen can never pass')
# 1 January 2027: this asserted a line of code; it asserts the named step now, so a rewrite that
# keeps the behaviour keeps the check.
    if 'const passed = hasPassed(score, need);' not in text:
        fails.append('UnitTalk.tsx: the pass rule moved; this check no longer knows what passing is')
    for f in fails:
        print('  ' + f)
    print('listen_retry_test: %d fault(s).' % len(fails))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
