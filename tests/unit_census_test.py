#!/usr/bin/env python3
"""Every unit the app draws has an exam, and the counts are printed per level.

The fault this exists for: B1U9 sits in the data with 36 words, two grammar rows
and three recordings, and EXAM_UNITS never got its line. Nothing failed, because
every check counted the units it was given - the exam list - rather than the units
that exist. So B1 read as eight of eight with every paper written, while the app
drew nine units, the level could never complete, and the level bar told the truth
for a whole morning while two people read it as a bug.

The census is taken from the data, which is what the app draws, and compared with
the hand-written exam list. The counts are printed whether the run passes or not,
so a reader sees 9, 8, 9, 40, 34, 24 and can spot the odd one.

Run: python3 tests/unit_census_test.py
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/censusbuild'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', 'src/examUnits.ts', '--ignoreConfig',
                    '--outDir', BUILD, '--module', 'commonjs', '--jsx', 'react-jsx',
                    '--target', 'es2020', '--esModuleInterop', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    probe = os.path.join(ROOT, 'tests', 'unit_census_probe.cjs')
    env = dict(os.environ, NODE_PATH=NODE_PATH, CENSUSBUILD=BUILD)
    r = subprocess.run(['node', probe], cwd=ROOT, env=env, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stdout.strip() or r.stderr.strip())
        print('FAIL: the census could not be read')
        return 1
    data = json.loads(r.stdout)
    counts = data['counts']
    missing = data['missing']
    print('units in the data: ' + ', '.join('%s %d' % (k, counts[k]) for k in sorted(counts)))
    print('units without an exam: ' + (', '.join(missing) if missing else 'none'))
    if data['orphans']:
        print('exam list entries that are not units in the data: ' + ', '.join(data['orphans']))
        print('FAIL: the exam list names units the app does not draw')
        return 1
    if missing:
        print('FAIL: %d unit(s) have no exam, so their level can never complete' % len(missing))
        return 1
    print('PASS: every unit the app draws has an exam.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
