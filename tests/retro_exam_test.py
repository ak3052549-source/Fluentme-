#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A unit that gains an exam must not un-finish a level the learner has passed.

29 December: B1 unit 9 was authored without a paper and given one that morning.
Adding it made the unit unfinished - examOk wanted a pass that could not exist -
so B1 read as unfinished, the level bar went back to B1 and locked B2 behind four
finished B2 units. The learner's work was all still in the store; the display
could not see past the level the paper had just re-opened.

The rule now: once a level's record says passed, the record is the authority for
the exams inside it. The unit's own work still has to be there, so a paper passed
over untouched units does not finish a level - the loophole Ahmed closed on
27 December stays closed, and the case below asserts it.
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROBE = os.path.join(ROOT, '.retroexamprobe')


def run():
    shutil.rmtree(PROBE, ignore_errors=True)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/retroexamprobe.ts',
                        '--outDir', '.retroexamprobe', '--logLevel', 'error'],
                       cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not build\n' + (r.stdout + r.stderr)[-1500:])
        return None
    r = subprocess.run(['node', os.path.join(PROBE, 'retroexamprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the probe did not run\n' + r.stderr[-1500:])
        return None
    return {c['name']: c for c in json.loads(r.stdout.strip().split('\n')[-1])}


def main():
    got = run()
    if got is None:
        sys.exit(1)
    fails = []

    def want(name, current, done_b1):
        c = got.get(name)
        if not c:
            fails.append(name + ': missing from the probe')
            return
        if c['current'] != current:
            fails.append('%s: the bar is on %s, expected %s' % (name, c['current'], current))
        if c['doneB1'] is not done_b1:
            fails.append('%s: B1 done reads %s, expected %s' % (name, c['doneB1'], done_b1))

    # The fault this test exists for: the level was passed, the unit's work is all
    # there, and only its newly authored paper has no pass. The bar must stay on B2.
    want('unit-gained-an-exam', 'B2', True)
    want('finished-and-passed', 'B2', True)
    # The loophole Ahmed closed, held at the writer: a paper over untouched units writes no record,
    # so nothing can read one. A record that exists anyway - written before the rule, as the walker's
    # were - is honoured for the padlock (the level is behind the learner) and not for the tick (its
    # units are visibly unplayed). One field, one meaning, two readers that are allowed to disagree.
    want('paper-only-untouched-units', 'B2', False)
    # Units alone do not finish a level either - the record has to say so.
    want('units-only-no-record', 'B1', False)
    # A level that was never passed is not affected by a missing unit exam; it
    # stays where it was rather than being pushed anywhere by the change.
    want('unit-exam-missing-level-not-passed', 'B1', False)

    for name, c in got.items():
        print('  %-34s current %-3s B1 done %s' % (name, c['current'], c['doneB1']))
    if fails:
        print('retro_exam_test: %d case(s) wrong' % len(fails))
        for f in fails:
            print('  FAIL ' + f)
        sys.exit(1)
    print('retro_exam_test: a passed level survives a unit gaining an exam, and a paper alone still finishes nothing')


if __name__ == '__main__':
    main()
