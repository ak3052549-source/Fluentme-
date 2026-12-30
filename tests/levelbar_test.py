#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A level opens only when it is finished AND its paper is passed - and the rule is held at the writer.

Ahmed's rule, 27 December: every unit of the level finished - lessons, grammar points, conversations
- and the level paper passed, both, before the next level opens. It used to be either: an exam pass
wrote levels.A1 and opened A2 with A1's units untouched, which is the loophole he closed.

The rule used to be re-derived by the reader: the bar asked "finished and passed" and used that both
for the padlock and for the tick. That cost a learner the path when the units of a level he had
passed no longer read as finished. Now the writer decides - a paper passed over untouched units
writes no record - and the padlock reads the record alone. The tick still asks the units, so a record
written before the rule existed is honoured by the padlock and not by the tick.

Cases: the paper alone writes nothing, the units alone write nothing, both write the record and open
A2, a legacy record opens A2 without a tick, and nothing leaves A2 shut.

What it cannot see: the write path in App.tsx is not exercised - the probe calls examPassLevels
directly, so a screen that writes the record another way would pass this test.
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.levelbarprobe')


def run():
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/levelbarprobe.ts',
                        '--outDir', '.levelbarprobe', '--logLevel', 'error'],
                       cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not build\n' + (r.stdout + r.stderr)[-1500:])
        return None
    r = subprocess.run(['node', os.path.join(PROBE, 'levelbarprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run\n' + r.stderr[-1500:])
        return None
    return json.loads(r.stdout.strip().split('\n')[-1])


def main():
    rows = run()
    if rows is None:
        return 1
    by = {row['name']: row for row in rows}
    A2, B1 = 1, 2
    bad = []
    # Locked: the paper alone and the units alone both write nothing and leave A2 shut.
    for name in ('paper', 'units', 'none'):
        row = by.get(name)
        if not row:
            bad.append('%s: no row' % name)
            continue
        if row['wrote']:
            bad.append('%s: a pass wrote the level record without the other half' % name)
        if row['currentAt'] != 0:
            bad.append('%s: the bar moved to %s, so A2 opened without the other half'
                       % (name, row['current']))
    # A record written before the rule: the padlock honours it, the tick does not.
    row = by.get('legacy')
    if not row:
        bad.append('legacy: no row')
    else:
        if row['currentAt'] < A2:
            bad.append('legacy: a record that exists left the bar on %s, so the promise the app made '
                       'is not honoured' % row['current'])
        if row['tick']:
            bad.append('legacy: the level shows its tick with its units unplayed')
    # Open: both halves together put him on A2, and B1 stays shut.
    row = by.get('both')
    if not row:
        bad.append('both: no row')
    elif not row['wrote']:
        bad.append('both: finished and passed, and no record was written')
    elif row['currentAt'] < A2:
        bad.append('both: finished and passed, and the bar is still on %s' % row['current'])
    elif row['currentAt'] >= B1:
        bad.append('both: the bar is on %s, so B1 opened without A2' % row['current'])
    for b in bad:
        print('FAIL ' + b)
    print('levelbar_test: %d case(s), %d problem(s)' % (len(rows), len(bad)))
    if bad:
        return 1
    print('PASS: a paper alone writes no record and opens nothing, finished AND passed writes one and '
          'opens A2, and a record from before the rule opens A2 without a tick')
    return 0


if __name__ == '__main__':
    sys.exit(main())
