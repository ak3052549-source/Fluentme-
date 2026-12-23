#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Passing a level exam must open the next level in the bar.

The fault this exists for: the bar put the learner on the level of the first unit
he had not passed, and an exam pass writes levels.A1 without passing any unit, so
the result screen said "المستوى التالي مفتوح لك" while A2 and B1 stayed locked.
Found on production on 23 December 2026, by sitting A1's exam on a live profile.

The three cases are the ones the rule turns on: an exam pass, a units pass, and
nothing passed. A2 must be open in the first two and locked in the third, and B1
must stay locked until A2 is done.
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
    for name in ('exam', 'units'):
        row = by.get(name)
        if not row:
            bad.append('%s: no row' % name)
            continue
        if row['currentAt'] < A2:
            bad.append('%s pass: the bar is still on %s, so A2 is locked' % (name, row['current']))
        if row['currentAt'] >= B1:
            bad.append('%s pass: the bar is on %s, so B1 opened without A2' % (name, row['current']))
    row = by.get('none')
    if not row:
        bad.append('none: no row')
    elif row['currentAt'] != 0:
        bad.append('nothing passed: the bar is on %s, not A1' % row['current'])
    for b in bad:
        print('FAIL ' + b)
    print('levelbar_test: %d case(s), %d problem(s)' % (len(rows), len(bad)))
    if bad:
        return 1
    print('PASS: an exam pass opens the next level, and nothing passed opens nothing')
    return 0


if __name__ == '__main__':
    sys.exit(main())
