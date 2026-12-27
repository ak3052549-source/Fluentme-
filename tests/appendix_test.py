# -*- coding: utf-8 -*-
"""The nine book chapters are a reference appendix, and nothing teaches them twice.

Ahmed's decision: G1 to G9 stay reachable as a reference and stop being taught,
so a chapter and a unit point are never the same lesson under two names. That
means three things hold together, and this checks all three:

  they are marked      every one carries reference: true
  nothing teaches them  none of them belongs to a unit, so no unit's path, exam
                        or grammar run can reach one
  they are reachable    all nine are still in the grammar list the library shows

Run: python3 tests/appendix_test.py
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/appendix_build'


def main():
    subprocess.run(['rm', '-rf', BUILD], check=False)
    subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    base = BUILD + '/data' if os.path.exists(BUILD + '/data/indexAll.js') else BUILD
    node = ("const {D}=require(process.argv[1]+'/indexAll.js');"
            "const g=(D.grammar||[]);"
            "const ref=g.filter(x=>x.reference);"
            "const loose=g.filter(x=>!x.unit);"
            "console.log(JSON.stringify({ref:ref.map(x=>x.id),loose:loose.map(x=>x.id),"
            "withUnit:ref.filter(x=>x.unit).map(x=>x.id),total:g.length}));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        print(r.stderr)
        return 1
    d = json.loads(r.stdout)
    print('grammar points %d, appendix %d, points with no unit %d' % (d['total'], len(d['ref']), len(d['loose'])))
    bad = []
    if sorted(d['ref']) != sorted(d['loose']):
        bad.append('the appendix list and the no-unit list are not the same set')
    if d['withUnit']:
        bad.append('a reference point belongs to a unit: ' + ', '.join(d['withUnit']))
    for gid in ('G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7', 'G8', 'G9'):
        if gid not in d['ref']:
            bad.append(gid + ' is not in the appendix')
    for b in bad:
        print('  ' + b)
    if bad:
        print('FAIL: the appendix is not what the decision says it is')
        return 1
    print('PASS: nine appendix points, none in a unit, all still in the grammar list.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
