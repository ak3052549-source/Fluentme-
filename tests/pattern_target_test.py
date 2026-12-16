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

EXPORT = re.compile(r'export\s+const\s+\w+[^=]*=\s*')


def payload(path, name_part):
    s = io.open(path, encoding='utf-8').read()
    for m in EXPORT.finditer(s):
        if name_part not in m.group(0):
            continue
        rest = s[m.end():]
        k = min([x for x in (rest.find('['), rest.find('{')) if x >= 0])
        return json.JSONDecoder().raw_decode(rest[k:])[0]
    return None


def main():
    listing = '--list' in sys.argv
    fails = []
    units = 0
    for n in range(1, 41):
        unit = 'B2U%d' % n
        cards = payload(os.path.join(DATA, 'b2u%dexam.ts' % n), unit + '_EXAM')
        words = payload(os.path.join(DATA, 'b2u%d.ts' % n), 'const B2U%d =' % n)
        if cards is None or words is None:
            fails.append((unit, 'missing data file'))
            continue
        units += 1
        pv = [c['en'].strip().lower() for c in words if c.get('pos') == 'فعل مركب']
        pat = [it for it in cards if it.get('kind') == 'pattern']
        if len(pat) != 2:
            fails.append((unit, 'has %d pattern items, not 2' % len(pat)))
        seen = []
        for it in pat:
            t = (it.get('target') or '').strip().lower()
            if not t:
                fails.append((unit, 'pattern item has no target: %s' % it['prompt'][:60]))
                continue
            if t not in pv:
                fails.append((unit, 'target %r is not a phrasal-verb card (%s)'
                              % (t, ', '.join(pv))))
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
    print('pattern_target_test: %d units, every pattern item on two different cards' % units)
    return 0


if __name__ == '__main__':
    sys.exit(main())
