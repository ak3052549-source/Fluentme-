#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Remove the clips a unit's manifest does not name, and refuse to guess.

The fault this exists for: a sweep that matched clips with startswith('C2U1') also
matched C2U10 to C2U19, and deleted fifteen hundred files while it believed it was
clearing one unit's orphans. git had them, but git only saves a deletion that is
committed on top of a clean tree, which is luck dressed as process.

So the unit is parsed out of the clip name and compared exactly - never a prefix -
and the set to be removed is printed with its count before anything is touched.
Pass --expect N to state how many clips the run believes it will remove; a
different number stops the run instead of trusting the selector.

    python3 scripts/prune_orphan_clips.py C2U5 --expect 12 --apply
    python3 scripts/prune_orphan_clips.py --all --dry-run
"""
import argparse
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'public', 'wordaudio')


def unit_of(filename):
    """C2U7-3-natural.mp3, C2U7S-3-sentence.mp3 and C2U7G-3-gloss.mp3 are C2U7."""
    m = re.match(r'^([A-Z]+\d+[A-Z]*\d*)[GS]?-', filename)
    return m.group(1) if m else None


def manifest(unit):
    path = os.path.join(ROOT, 'audio', unit.lower(), 'manifest.json')
    if not os.path.exists(path):
        return None
    man = json.load(open(path, encoding='utf-8'))
    files = set()
    for key in ('word_clips', 'gloss_clips', 'sentence_clips'):
        for c in man.get(key) or []:
            files.add(os.path.basename(c['file']))
    return files


def orphans(unit, named):
    return sorted(f for f in os.listdir(AUDIO)
                  if f.endswith('.mp3') and unit_of(f) == unit and f not in named)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='*')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--expect', type=int, default=None,
                    help='how many clips this run believes it will remove')
    ap.add_argument('--apply', action='store_true', help='delete them; without it, print only')
    a = ap.parse_args()
    units = list(a.units)
    if a.all:
        units = sorted(u for u in (unit_of(f) for f in os.listdir(AUDIO) if f.endswith('.mp3')) if u)
    if not units:
        ap.error('name at least one unit, or --all')
    total = 0
    plan = {}
    for unit in units:
        named = manifest(unit)
        if named is None:
            print('%s: no manifest, skipped' % unit)
            continue
        found = orphans(unit, named)
        plan[unit] = found
        total += len(found)
        print('%s: %d clip(s) to remove' % (unit, len(found)))
        for f in found:
            print('    %s' % f)
    if a.expect is not None and total != a.expect:
        print('REFUSED: the run expected %d clip(s) and the selector found %d. Nothing removed.'
              % (a.expect, total))
        return 1
    if not a.apply:
        print('%d clip(s) in the plan; nothing removed without --apply' % total)
        return 0
    for unit, found in plan.items():
        for f in found:
            os.remove(os.path.join(AUDIO, f))
    print('removed %d clip(s)' % total)
    return 0


if __name__ == '__main__':
    sys.exit(main())
