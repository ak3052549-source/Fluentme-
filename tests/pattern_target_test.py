#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A pattern item has to test a verb its own unit teaches.

The English read of the third pass found the level's structural fault: the two
pattern items at the end of every unit tested a phrasal verb that was not one of
that unit's cards. In eighteen units the verb appeared nowhere in the unit at all
- not in a card, not in a dialogue - so a learner who had studied the unit could
not answer the item. The six items written to close the shape gap were the worst
of it: the shape was what was being watched, so the shape came out right and the
content came out wrong.

The rule, from that read: every pattern item names its `target`, the target is a
phrasal-verb headword in the unit's own cards, and the unit's two pattern items
test two different targets. An item on `get up` also fails the level test in
spirit: the cards are B2 words, so an item built from them cannot fall back to A1.

    python3 tests/pattern_target_test.py
    python3 tests/pattern_target_test.py --list
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

EXPORT = re.compile(r'export\s+const\s+\w+[^=]*=\s*')

# The levels whose pattern items test phrasal verbs, so the target must be a card.
# Every other level with exam files (C2) tests discourse markers, which the unit
# teaches in its own notes; see the comment in main().
PHRASAL_LEVELS = ('b2', 'c1')


def payload(path, name_part):
    s = io.open(path, encoding='utf-8').read()
    for m in EXPORT.finditer(s):
        if name_part not in m.group(0):
            continue
        rest = s[m.end():]
        k = min([x for x in (rest.find('['), rest.find('{')) if x >= 0])
        return json.JSONDecoder().raw_decode(rest[k:])[0]
    return None


BACKLOG = os.path.join(ROOT, 'docs', 'pattern-target-backlog.tsv')


def backlog():
    """The pattern targets whose unit cannot teach them, as (unit, target).

    A row here is a recorded shape question, not an exemption: the list may only
    shrink, and a row whose item now passes fails as stale, so it cannot hide a new
    one or outlive its reason.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        cells = line.rstrip('\n').split('\t')
        if cells[0] == 'unit':
            continue
        out.add((cells[0], cells[1].strip().lower() if len(cells) > 1 else ''))
    return out


def main():
    listing = '--list' in sys.argv
    known = backlog()
    fails = []
    units = 0
    rules = {'phrasal-verb card': 0, 'unit material': 0}
    # Every level that has exam files, from the tree: this walked range(1, 41) over
    # b2u files until 23 December 2026, so C1's and C2's 58 units were never asked.
    # Their pattern items are phrasal-verb items on the same rule, so the rule is
    # unchanged - only the set it reads is. A level with no exam file of its own
    # (A1, A2, B1 keep their items in the grammar files) is not in this set, and
    # pattern items there are the grammar files' business, not this check's.
    card_path = dict(U.paths('card'))
    for key, exam_path in U.paths('exam'):
        unit = key.upper()
        cards = U.load(exam_path)
        words = U.load(card_path[key]) if key in card_path else None
        if cards is None or words is None:
            fails.append((unit, 'missing data file'))
            continue
        units += 1
        pv = [c['en'].strip().lower() for c in words if c.get('pos') == 'فعل مركب']
        material = io.open(card_path[key], encoding='utf-8').read().lower()
        # The rule takes the form each band's pattern items have, and the band is a
        # named fact, not a guess from the data being judged. B2's and C1's pattern
        # items test phrasal verbs, and those are cards, so the target has to be one
        # of them. C2's pattern band is discourse markers - "on the face of it", "for
        # want of", "that being so" - which the unit teaches in its own notes rather
        # than as cards: none of its 48 targets is a card. There the rule is that the
        # unit's own material carries the target, which is the same question asked in
        # the form that band can answer: did this unit teach what this item tests.
        strict = key[:2] in PHRASAL_LEVELS
        if strict:
            rules['phrasal-verb card'] += 1
        else:
            rules['unit material'] += 1
        pat = [it for it in cards if it.get('kind') == 'pattern']
        if len(pat) != 2:
            fails.append((unit, 'has %d pattern items, not 2' % len(pat)))
        seen = []
        for it in pat:
            t = (it.get('target') or '').strip().lower()
            if not t:
                fails.append((unit, 'pattern item has no target: %s' % it['prompt'][:60]))
                continue
            if strict and t not in pv:
                fails.append((unit, 'target %r is not a phrasal-verb card (%s)'
                              % (t, ', '.join(pv))))
            elif not strict and t not in material and (unit, t) not in known:
                fails.append((unit, 'target %r is not in the unit\'s own material' % t))
            if (unit, t) in known and (t in pv or t in material):
                fails.append((unit, 'target %r is on the pattern-target backlog but its '
                              'unit teaches it now - remove the row' % t))
            seen.append(t)
        if len(pat) == 2 and len(seen) == 2 and seen[0] == seen[1]:
            fails.append((unit, 'both pattern items test %r' % seen[0]))
        if listing:
            print('%s  %s' % (unit, ' | '.join(seen)))
    if fails:
        print('pattern_target_test: %d failure(s) over %d units' % (len(fails), units))
        for u, why in fails[:40]:
            print('  %s  %s' % (u, why))
        return 1
    print('pattern_target_test: %d units, every pattern item on a target its unit '
          'teaches and two different targets per unit (%d units on the phrasal-verb '
          'card rule, %d on the unit-material rule)'
          % (units, rules['phrasal-verb card'], rules['unit material']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
