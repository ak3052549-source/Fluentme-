#!/usr/bin/env python3
"""The home header names the level whose numbers it prints.

The header read "A1 · 51%" whatever level was open: the level in it was the
learner's placement, while the percentage and the count beside it came from the
level on screen. The walker saw A1 printed while B1 was selected, with B1's 25 of
49 next to it.

Two things are checked:
- the label function itself, including the case that was wrong: shown B1, placed
  A1, and the label must say B1;
- that the app calls it with the level on screen and with the per-level count,
  read from the source, because that wiring is what actually broke.
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/labelbuild'

PROBE = """
const { progressLabel } = require(process.env.LVBUILD + '/progresslabel.js');
console.log(JSON.stringify({
  shownB1_placedA1: progressLabel('B1', 'A1', 25, 49),
  shownA2_noPlacement: progressLabel('A2', undefined, 10, 20),
  wholeBook_placedB1: progressLabel(null, 'b1', 0, 54),
  nothing: progressLabel(null, undefined, 0, 0),
}));
"""


def main():
    os.makedirs(BUILD, exist_ok=True)
    r = subprocess.run(['npx', 'tsc', 'src/progresslabel.ts', '--ignoreConfig', '--outDir', BUILD,
                        '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck'],
                       cwd=ROOT, capture_output=True, text=True)
    if not os.path.exists(os.path.join(BUILD, 'progresslabel.js')):
        print('FAIL: src/progresslabel.ts did not compile')
        print(r.stderr[:400])
        return 1
    probe = '/tmp/label_probe.cjs'
    open(probe, 'w').write(PROBE)
    r = subprocess.run(['node', probe], cwd=ROOT, env=dict(os.environ, LVBUILD=BUILD),
                       capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: probe did not run:', r.stderr.strip()[:300])
        return 1
    out = json.loads(r.stdout)
    bad = []
    if out['shownB1_placedA1'] != {'level': 'B1', 'pct': 51}:
        bad.append('shown B1 while placed A1: %s (the defect was A1)' % out['shownB1_placedA1'])
    if out['shownA2_noPlacement']['level'] != 'A2':
        bad.append('shown A2 with no placement: %s' % out['shownA2_noPlacement'])
    if out['wholeBook_placedB1']['level'] != 'B1':
        bad.append('whole book, placed B1: %s' % out['wholeBook_placedB1'])
    if out['nothing']['level'] != 'A1':
        bad.append('nothing known: %s' % out['nothing'])

    src = open(os.path.join(ROOT, 'src', 'App.tsx')).read()
    if not re.search(r'progressLabel\(\s*pathLevel', src):
        bad.append('App does not call progressLabel with the level on screen')
    if re.search(r"p\.placement \|\| 'A1'", src):
        bad.append('App still prints the placement as the level name')
    if not re.search(r'const doneCount = pathLessons\.filter', src):
        bad.append('the count is not taken over the level on screen')
    # The sentence under the header prints the same two numbers, so it has to use
    # the same denominator: 25 of 49 beside a 51% that was computed out of 54 is
    # the same defect one line lower.
    if re.search(r'fmt\(lessons\.length\)', src):
        bad.append('the sentence under the header counts against every lesson')

    print('cases: %d, source checks: 4' % len(out))
    for k, v in out.items():
        print('   %-22s %s' % (k, v))
    if bad:
        for b in bad:
            print('FAIL: ' + b)
        return 1
    print('PASS: the header names the level whose numbers it prints.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
