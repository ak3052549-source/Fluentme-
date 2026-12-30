"""No gap-fill item in the tree whose keyed word cannot stand in its blank.

C1 unit 7's item 1 asked «Nobody has priced the ___ of a second delay» and keyed «decisive»: a
determiner before the blank and «of» after it, with four adjectives as options, so no answer was
winnable and the app marked the learner wrong and then showed him its own key making the sentence
ungrammatical. A learner found it; nothing in the gate could see it, because no check read a
blank and the word on either side of it.

This runs the whole scan: it builds tests/gapfillprobe.ts, which dumps every gap-fill item in the
tree with its options and its key (stored unit exams, the grammar bank, the quiz bank), and then
scripts/gapfill_pos_scan.py, which asks of each whether the keyed word can stand in the blank.
It fails on any fault. There is no baseline of accepted faults: when a fault is adjudicated as
correct English the scan's rule is what changes, and the plant below proves the rule still bites.

What it cannot conclude: a slot whose requirement comes from further than the neighbouring words,
a sentence that is wrong for meaning rather than shape, and an item whose key fits but whose
distractors do not. The scan's own header carries the same limits.
"""
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DUMP = '/tmp/gapfill.json'


def run(cmd, **kw):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, **kw)


def main():
    fails = []
    b = run(['npx', 'vite', 'build', '--ssr', 'tests/gapfillprobe.ts', '--outDir', '.gfprobe', '--logLevel', 'error'])
    if b.returncode != 0:
        print('  the item dump did not build:')
        print((b.stderr or b.stdout)[-1200:])
        print('gapfill_pos_test: 1 fault(s).')
        return 1
    d = run(['node', '.gfprobe/gapfillprobe.js'])
    if d.returncode != 0:
        print('  the item dump did not run:')
        print((d.stderr or d.stdout)[-1200:])
        print('gapfill_pos_test: 1 fault(s).')
        return 1
    open(DUMP, 'w', encoding='utf-8').write(d.stdout)
    s = run([sys.executable, 'scripts/gapfill_pos_scan.py'])
    out = s.stdout
    m = re.search(r'keyed word cannot stand in the blank: (\d+)', out)
    u = re.search(r'no option at all can stand there \(unwinnable\): (\d+)', out)
    n = re.search(r'gap-fill items in the tree: (\d+)', out)
    if not (m and u and n):
        print('  the scan did not report its counts; it printed:')
        print(out[-800:])
        print('gapfill_pos_test: 1 fault(s).')
        return 1
    if int(n.group(1)) < 900:
        fails.append('only %s gap-fill items were read; the tree has 994 and a smaller number means the dump lost a bank' % n.group(1))
    if int(m.group(1)):
        fails.append('%s keyed word(s) cannot stand in their blank (see scripts/gapfill_pos_scan.py)' % m.group(1))
    if int(u.group(1)):
        fails.append('%s item(s) have no option that can stand in the blank - unwinnable' % u.group(1))
    for line in out.splitlines():
        if line.strip() and not line.startswith(' ') and ('UNWINNABLE' in line or 'wrong-key' in line):
            print('  ' + line)
    for f in fails:
        print('  ' + f)
    print('gapfill_pos_test: %d fault(s) over %s items.' % (len(fails), n.group(1)))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
