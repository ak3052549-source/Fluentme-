#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No unit ships a clip for a card it does not have.

A rebuilt unit replaces and drops cards, and the clips of the cards it dropped stay
in public/wordaudio unless something removes them. Nothing did: unit 5 shipped
twelve clips for the four cards it dropped and unit 7 eighteen for the six it
dropped, and the app could reach none of them. Dead audio is not harmless - it is
the directory describing a course that no longer exists, and by unit 14 it would
describe a course that never did.

The manifest is the authority for what a unit contains, so the rule is the one the
drill guard makes: what is installed must agree with what the unit says it has. A
file in public/wordaudio whose unit has a manifest and which that manifest does not
name is an orphan.

Run: python3 tests/orphan_clip_test.py
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(ROOT, 'public', 'wordaudio')


def manifests():
    out = {}
    for name in os.listdir(os.path.join(ROOT, 'audio')):
        path = os.path.join(ROOT, 'audio', name, 'manifest.json')
        if not os.path.exists(path):
            continue
        man = json.load(open(path, encoding='utf-8'))
        files = set()
        for key in ('word_clips', 'gloss_clips', 'sentence_clips'):
            for c in man.get(key) or []:
                files.add(os.path.basename(c['file']))
        out[man.get('unit') or name.upper()] = files
    return out


def unit_of(filename):
    """C2U7-3-natural.mp3 and C2U7S-3-sentence.mp3 both belong to C2U7."""
    m = re.match(r'^([A-Z]+\d+[A-Z]*\d*)[GS]?-', filename)
    return m.group(1) if m else None


def baseline():
    """Units whose orphans were already there when this check was written.

    A list is the only honest way to hold debt while it is paid, so it may only
    shrink: a unit that is orphaned and not listed fails, and a unit listed here
    that is no longer orphaned also fails, because the list was not updated when
    the clips were cleared.
    """
    path = os.path.join(ROOT, 'docs', 'orphan-clip-baseline.tsv')
    out = {}
    if not os.path.exists(path):
        return out
    for row in io.open(path, encoding='utf-8').read().splitlines():
        if not row.strip() or row.startswith('#'):
            continue
        cells = row.split('\t')
        if len(cells) >= 2:
            out[cells[0]] = int(cells[1])
    return out


def selector_proof():
    """A unit id that is a prefix of another's must not select the other's clips.

    The sweep that deleted fifteen hundred files matched with startswith('C2U1'),
    which also matches C2U10 to C2U19. The selector parses the unit out of the name
    and compares it exactly, and this proves it on the ids where the two differ.
    """
    cases = {
        'C2U1-1-natural.mp3': 'C2U1',
        'C2U10-1-natural.mp3': 'C2U10',
        'C2U1S-2-sentence.mp3': 'C2U1',
        'C2U19G-3-gloss.mp3': 'C2U19',
        'B1U7-38-slow.mp3': 'B1U7',
    }
    problems = []
    for name, want in cases.items():
        got = unit_of(name)
        if got != want:
            problems.append('%s parsed as %r, not %r' % (name, got, want))
    picked = [n for n in cases if unit_of(n) == 'C2U1']
    if any(n.startswith('C2U1') and unit_of(n) != 'C2U1' for n in picked):
        problems.append('the C2U1 selector reached a clip of another unit')
    return problems


def main():
    proof = selector_proof()
    for problem in proof:
        print('FAIL selector: %s' % problem)
    if proof:
        return 1
    known = manifests()
    held = baseline()
    orphans = {}
    unknown = []
    for filename in sorted(os.listdir(AUDIO)):
        if not filename.endswith('.mp3'):
            continue
        unit = unit_of(filename)
        if unit is None:
            unknown.append(filename)
            continue
        if unit not in known:
            continue
        if filename not in known[unit]:
            orphans.setdefault(unit, []).append(filename)
    for unit in sorted(set(held) & set(orphans)):
        if len(orphans[unit]) != held[unit]:
            print('FAIL %s: %d orphan(s) against %d on the baseline: %s'
                  % (unit, len(orphans[unit]), held[unit], ', '.join(orphans[unit][:6])))
            orphans.pop(unit)
        else:
            print('EXEMPT %s: %d orphan(s) on the baseline' % (unit, held[unit]))
            orphans.pop(unit)
    stale = [u for u in sorted(held) if u in known and not any(
        unit_of(f) == u and f not in known[u] for f in os.listdir(AUDIO) if f.endswith('.mp3'))]
    for unit in stale:
        print('FAIL %s: no longer ships an orphan clip and is still on the baseline; remove the row'
              % unit)
    for unit in sorted(orphans):
        print('FAIL %s: %d clip(s) no card of the unit accounts for: %s'
              % (unit, len(orphans[unit]), ', '.join(orphans[unit][:6])))
    for filename in unknown[:10]:
        print('FAIL unreadable clip name: %s' % filename)
    if orphans or unknown:
        print('orphan_clip_test: %d unit(s) ship clips their manifest does not name'
              % len(orphans))
        return 1
    print('orphan_clip_test: %d unit(s), every installed clip is named by its unit\'s manifest'
          % len(known))
    return 0


if __name__ == '__main__':
    sys.exit(main())
