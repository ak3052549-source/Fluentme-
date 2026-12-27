#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A level opens only when it is finished AND its paper is passed.

Ahmed's rule, 27 December: every unit of the level finished - lessons, grammar
points, conversations - and the level paper passed, both, before the next level
opens. It used to be either: an exam pass wrote levels.A1 and opened A2 with A1's
units untouched, which is the loophole he closed.

The four cases are the ones the rule turns on: the paper alone, the units alone,
both, and nothing. A2 must be locked in the first two and open in the third.

This test replaces one that asserted the opposite - that an exam pass alone opens
the next level - because that is the rule he changed. It is not an exemption: the
old test fails on this code and this test fails on the old code.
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
    # Locked: the paper alone and the units alone both leave A2 shut.
    for name in ('paper', 'units', 'none'):
        row = by.get(name)
        if not row:
            bad.append('%s: no row' % name)
            continue
        if row['currentAt'] != 0:
            bad.append('%s: the bar moved to %s, so A2 opened without the other half'
                       % (name, row['current']))
    # Open: both halves together put him on A2, and B1 stays shut.
    row = by.get('both')
    if not row:
        bad.append('both: no row')
    elif row['currentAt'] < A2:
        bad.append('both: finished and passed, and the bar is still on %s' % row['current'])
    elif row['currentAt'] >= B1:
        bad.append('both: the bar is on %s, so B1 opened without A2' % row['current'])
    for b in bad:
        print('FAIL ' + b)
    print('levelbar_test: %d case(s), %d problem(s)' % (len(rows), len(bad)))
    if bad:
        return 1
    print('PASS: a level opens on finished AND passed, and on neither half alone')
    return 0


if __name__ == '__main__':
    sys.exit(main())
