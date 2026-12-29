#!/usr/bin/env python3
"""The review row can draw on the unit it sits in.

The fault this exists for: the pool was the points of the units before this one,
so unit 7's review reviewed units 1 to 6 and could never ask about the point the
learner had just finished. It read as unit 6's review again, and no screen said
why, because the pool is invisible until the row is sat.

The row shuffles its pool, so one draw proves nothing - the question is whether
the unit's own points can be drawn at all, which is asked over many draws. That
is the same shape as the level paper's unit coverage, and it was the same class
of fault: a fixed or partial pool that nobody could see.

Run: python3 tests/review_pool_test.py
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/reviewbuild'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    os.makedirs(BUILD, exist_ok=True)
    for e in ('mp3', 'png', 'jpg', 'svg', 'css'):
        open('/tmp/stub.' + e, 'w').close()
    subprocess.run(['npx', 'tsc', 'src/GrammarReturn.tsx', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--jsx', 'react-jsx', '--target', 'es2020',
                    '--esModuleInterop', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    if not os.path.exists(os.path.join(BUILD, 'GrammarReturn.js')):
        print('FAIL: the review screen did not compile')
        return 1
    env = dict(os.environ, NODE_PATH=NODE_PATH, REVIEWBUILD=BUILD)
    r = subprocess.run(['node', os.path.join(ROOT, 'tests/review_pool_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print('FAIL: a review cannot draw on the unit it sits in')
        return 1
    print('PASS: every unit with a point of its own can draw that point into its review.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
