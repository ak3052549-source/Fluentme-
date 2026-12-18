#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every section of a C1 unit has one word item in that unit's exam.

Five word items and five sections is not a coincidence: one item per section is
the balance the unit is built for. Unit 13 shipped with its five word items
drawn from sections 3 and 4 and nothing testing sections 1 and 2, and no check
said so, because a check for "no item from section 1" would only have caught that
one shape.

The item is matched to a section by its key word, so an item whose key is not a
card in the unit fails here too: the exam can only test what the unit teaches.
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def main():
    bad = []
    units = unit_files.c1_with('exam')
    for n in units:
        cards = arr(os.path.join(DATA, 'c1u%d.ts' % n), 'export const C1U%d = ' % n) or []
        exam = arr(os.path.join(DATA, 'c1u%dexam.ts' % n), 'export const C1U%d_EXAM = ' % n) or []
        if not cards or not exam:
            continue
        section = {c['en'].strip().lower(): c.get('section') for c in cards}

        def lookup(key):
            # A key may be an inflected form of its card: bolsters for bolster,
            # phased out for phase out.
            if key in section:
                return section[key]
            for word, sec in section.items():
                if key.startswith(word) or word.startswith(key):
                    return sec
            return None
        word_items = [e for e in exam if e.get('kind') == 'word']
        seen = {}
        for e in word_items:
            key = (e['options'][e['answer']] or '').strip().lower()
            sec = lookup(key)
            if sec is None:
                bad.append(('C1U%d' % n, 'key %r is not a card in the unit' % key))
                continue
            seen.setdefault(sec, []).append(key)
        for sec in sorted({s for s in section.values() if s}):
            if len(seen.get(sec, [])) != 1:
                bad.append(('C1U%d' % n, '%s has %d word item(s): %s'
                            % (sec, len(seen.get(sec, [])), ', '.join(seen.get(sec, [])) or 'none')))
    print('exam_section_test: %d C1 unit(s) checked' % len(units))
    # The allowance is per unit and written down in docs/c1/c1-gate-backlog.md.
    # Units 1 to 12 are the ones the one-per-section pass has not reached yet; a
    # listed unit may not go over its number, and a unit that is not listed has no
    # allowance at all, so unit 13 onward is enforced from its first commit.
    ALLOWANCE = {'C1U1': 2, 'C1U2': 3, 'C1U3': 2, 'C1U4': 3, 'C1U5': 5, 'C1U6': 3,
                 'C1U7': 2, 'C1U8': 5, 'C1U9': 4, 'C1U10': 6, 'C1U11': 6, 'C1U12': 3}
    counts = {}
    for unit, why in bad:
        counts[unit] = counts.get(unit, 0) + 1
    for unit in sorted(counts):
        if unit in ALLOWANCE:
            print('  known %s: %d of %d allowed' % (unit, counts[unit], ALLOWANCE[unit]))
    over = [(u, c, ALLOWANCE.get(u, 0)) for u, c in counts.items() if c > ALLOWANCE.get(u, 0)]
    for unit, why in bad:
        if unit in counts and counts[unit] <= ALLOWANCE.get(unit, 0):
            continue
        print('  %s: %s' % (unit, why))
    if over:
        print('FAIL: %d unit(s) with more section findings than the backlog allows' % len(over))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
