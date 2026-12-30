"""An exam item built by balanceGrammar may not be a practice exercise copied whole.

C1 unit 12's exam item 7 asked «Which sentence is correct?» with C1G37's own practice sentence as
the key and its three distractors beside it. The stored exam file contains no such item: balanceGrammar()
(src/UnitExam.tsx) replaces a repeated grammar item with a point's own exercise - prompt, options,
answer and why - at runtime. exam_reuse_test reads the STORED files, so it never saw it.

This runs the built exams (tests/generatedcopy.ts) and compares every grammar item against every
practice exercise in the tree: a copy is an item whose option set is, word for word, an exercise's
option set. Findings are recorded in docs/generated-reuse-backlog.tsv, which may only shrink - the
same rule exam_reuse_test applies to the stored items.

What it cannot conclude: an item that rewords an exercise is not a copy by this measure even when
the sentence is the same one with a word swapped; the stored-file test's six-word rule covers that
side. And a copy is not always wrong - a point with one exercise has nothing else to offer, which is
a content gap and not a code fault.
"""
import io
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs', 'generated-reuse-backlog.tsv')


def main():
    b = subprocess.run(['npx', 'vite', 'build', '--ssr', 'tests/generatedcopy.ts', '--outDir', '.gcprobe',
                        '--logLevel', 'error'], cwd=ROOT, capture_output=True, text=True)
    if b.returncode != 0:
        print('  the probe did not build:')
        print((b.stderr or b.stdout)[-800:])
        print('generated_reuse_test: 1 fault(s).')
        return 1
    r = subprocess.run(['node', '.gcprobe/generatedcopy.js'], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('  the probe did not run:')
        print((r.stderr or r.stdout)[-800:])
        print('generated_reuse_test: 1 fault(s).')
        return 1
    found = {}
    total = 0
    for line in r.stdout.splitlines():
        m = re.match(r'([A-Z0-9]+)#\S+ copies ', line)
        if m:
            found[m.group(1)] = found.get(m.group(1), 0) + 1
            total += 1
    known = {}
    if os.path.exists(BACKLOG):
        for line in io.open(BACKLOG, encoding='utf-8'):
            if line.startswith('#') or not line.strip():
                continue
            parts = line.rstrip('\n').split('\t')
            if len(parts) >= 2 and parts[1].isdigit():
                known[parts[0]] = int(parts[1])
    bad = []
    for k, n in found.items():
        if n > known.get(k, 0):
            bad.append('%s: %d copied exercise(s) where the backlog records %d' % (k, n, known.get(k, 0)))
    for k, n in known.items():
        if found.get(k, 0) < n:
            bad.append('%s: %d finding(s) where the backlog records %d - lower the row, it may only shrink'
                       % (k, found.get(k, 0), n))
    for line in bad:
        print('  ' + line)
    print('generated_reuse_test: %d grammar item(s) are a practice exercise copied whole, in %d unit(s), %d in the backlog'
          % (total, len(found), sum(known.values())))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
