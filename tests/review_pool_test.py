#!/usr/bin/env python3
"""The review row cannot draw on the unit it sits in.

The fault this exists for: the pool was every unit at or before this one, so the row
labelled «مراجعة» sat under the unit's own grammar rows and re-asked the item answered a
minute earlier with the options shuffled. The walker met it twice in a row, B2 units 27
and 28.

This test asserted the opposite until 30 December, for the opposite complaint - that a
unit could never review the point it had just finished. The parent reversed that: a
repeat is not a review. The comment is here so the old rule is not restored by accident.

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
        print('FAIL: a review drew on the unit it sits in')
        return 1
    print('PASS: no review draws a point from the unit it sits in.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
