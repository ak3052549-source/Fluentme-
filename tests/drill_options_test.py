#!/usr/bin/env python3
"""A review drill must never show the right answer twice.

The fault this exists for: a fix item (a sentence the learner corrects) was
turned into multiple choice by swapping was/were blindly, so on any sentence
without those words the four options were two distinct strings - the wrong
sentence twice and the right one twice. Nothing held that back except the fact
that no grammar point currently starts with a fix item.

The rule now: a fix item is not turned into a drill at all, and every drill that
is built has four distinct options with the answer among them exactly once.

Run: python3 tests/drill_options_test.py
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/drillbuild'


def main():
    shutil.rmtree(BUILD, ignore_errors=True)
    subprocess.run(['npx', 'tsc', 'src/drill.ts', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck'],
                   cwd=ROOT, capture_output=True)
    if not os.path.exists(os.path.join(BUILD, 'drill.js')):
        print('FAIL: src/drill.ts did not compile')
        return 1
    env = dict(os.environ, DRILLBUILD=BUILD)
    r = subprocess.run(['node', os.path.join(ROOT, 'tests/drill_options_probe.cjs')],
                       cwd=ROOT, env=env, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run:', r.stderr.strip()[:400])
        return 1
    out = json.loads(r.stdout)
    bad = []

    for name in ('fix_no_aux', 'fix_with_aux'):
        if out[name] is not None:
            bad.append('%s built a drill from a fix item: %s' % (name, out[name]))

    for name in ('order_with_question', 'choice_ok'):
        d = out[name]
        if d is None:
            bad.append('%s should build a drill and did not' % name)
            continue
        if d['distinct'] != 4 or len(d['options']) != 4:
            bad.append('%s has %d options, %d distinct' % (name, len(d['options']), d['distinct']))
        if not 0 <= d['answer'] < len(d['options']):
            bad.append('%s answer index %s is off the options' % (name, d['answer']))

    for name in ('order_without_question', 'choice_duplicate'):
        if out[name] is not None:
            bad.append('%s should refuse (it cannot make four distinct options) and built %s'
                       % (name, out[name]))

    print('fixtures: %d, refused or built: %s' % (len(out), ', '.join(sorted(out))))
    for b in bad:
        print('  ', b)
    if bad:
        print('FAIL: a drill can show the right answer twice.')
        return 1
    print('PASS: a fix item is not turned into a drill, and every drill built has '
          'four distinct options.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
