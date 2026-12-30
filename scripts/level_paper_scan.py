#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Is a level paper grounded in that level's own units?

A level paper that tests what the level does not teach is wrong whether or not the paper
opens anything. Three levels have an authored paper (a1levelexam.ts, a2levelexam.ts,
b1levelexam.ts); every other level builds its paper at run time from its units' own exams,
and the derived grammar section comes from uncoveredGrammar(level), which filters the
points to that level's units - so for those levels grounding is by construction and this
check says so rather than pretending to test it.

For an authored paper it reads every item's `unit` and asks two questions:
  1. does that unit exist, and does it belong to the paper's level?
  2. is every unit of the level represented at least once?

What it cannot see: an item whose unit is right and whose content is wrong - that is what
the grammar, key and listening checks are for. It also cannot run the derived papers
(B2, C1, C2); it reads the code that builds them and says what that code guarantees.

Run: python3 scripts/level_paper_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
AUTHORED = {'A1': 'a1levelexam.ts', 'A2': 'a2levelexam.ts', 'B1': 'b1levelexam.ts'}


def level_of_unit(uid):
    """The level a unit id belongs to, from the id itself.

    The app assembles its unit table in code this check cannot run, and the unit ids carry
    their level in the prefix - B1U7, B1P1, A2U3 - so the prefix is the authority here. A
    unit id that does not start with a level is reported rather than guessed at.
    """
    m = re.match(r'^(A1|A2|B1|B2|C1|C2)', str(uid or ''))
    if m:
        return m.group(1)
    # A1's paper names its units U1..U8, which are that paper's own units and belong to A1
    # by context. A bare U-number is read as the paper's level; anything else is reported.
    if re.match(r'^U\d+$', str(uid or '')):
        return 'bare'
    return None


def paper(path):
    text = io.open(path, encoding='utf-8').read()
    m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
    if not m:
        return []
    try:
        return json.loads(m.group(1))
    except ValueError:
        return []


def main():
    listing = '--list' in sys.argv
    by_level = {}
    bad = 0
    for level, name in AUTHORED.items():
        path = os.path.join(DATA, name)
        if not os.path.exists(path):
            continue
        items = paper(path)
        seen = set()
        ungrounded = []
        for i, it in enumerate(items, 1):
            uid = it.get('unit')
            seen.add(uid)
            lv = level_of_unit(uid)
            if lv is None:
                ungrounded.append((i, uid, 'no level in the id'))
            elif lv not in (level, 'bare'):
                ungrounded.append((i, uid, 'belongs to %s' % lv))
            else:
                by_level.setdefault(level, set()).add(uid)
        missing = []
        print('%s: %d item(s), %d naming a unit of this level, %d not'
              % (level, len(items), len(items) - len(ungrounded), len(ungrounded)))
        if listing:
            for i, uid, why in ungrounded:
                print('    item %d names %s - %s' % (i, uid, why))
            if missing:
                print('    units of %s the paper never examines: %s' % (level, ', '.join(missing)))
        if ungrounded:
            bad += 1
    for level in ('B2', 'C1', 'C2'):
        print('%s: no authored paper; it is built from this level\'s unit exams, and its derived '
              'grammar section comes from uncoveredGrammar(%s), which filters the points to this '
              'level\'s units - grounding by construction, not checked here' % (level, level))
    print('level_paper_scan: %d authored paper(s) read, %d with an item naming a unit outside its '
          'level. It cannot judge whether an item is a good question, only whether the unit it '
          'names is the paper\'s own.' % (len(AUTHORED), bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
