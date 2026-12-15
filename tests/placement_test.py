#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The placement test builds and scores correctly, proven without a browser.

Two things this holds, both of which fail silently in a screen:

1. The shuffle. Every item's options are reordered at run time and the key is
   looked up by the option's text. A stored index carried across a shuffle marks
   right answers wrong, and it does it only for some learners, so it is proven
   over 500 builds rather than once.
2. The scoring. A band passes at 3 of 4, a skill's result is the highest band
   reached by consecutive passes, a learner who fails A1 starts at A1 and A1 is
   not reported as passed, and the start level is the lowest of the four skills
   with every driving skill named. The last case adds a B2 band as data, which is
   the whole point of the shape.

Run: python3 tests/placement_test.py
"""
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/placementbuild'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    for e in ('mp3', 'png', 'jpg', 'svg', 'css'):
        open('/tmp/stub.' + e, 'w').close()
    r = subprocess.run(
        ['npx', 'tsc', 'src/placementTest.ts', '--ignoreConfig', '--outDir', BUILD,
         '--module', 'commonjs', '--jsx', 'react-jsx', '--target', 'es2020',
         '--esModuleInterop', '--skipLibCheck'],
        cwd=ROOT, capture_output=True, text=True)
    if not os.path.exists(os.path.join(BUILD, 'placementTest.js')):
        print('FAIL: the app did not compile')
        print(r.stdout[-2000:], r.stderr[-2000:])
        return 1
    env = dict(os.environ, NODE_PATH=NODE_PATH, PLBUILD=BUILD)
    p = subprocess.run(['node', os.path.join(ROOT, 'tests/placement_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    sys.stdout.write(p.stdout)
    sys.stderr.write(p.stderr)
    return p.returncode


if __name__ == '__main__':
    sys.exit(main())
