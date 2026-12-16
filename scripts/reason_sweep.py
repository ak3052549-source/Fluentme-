#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Reasons that name something the item does not contain.

A reason was written for the sentence the item had when it was drafted. When the item
is rewritten the reason stays, and it then justifies a sentence nobody is looking at:
u1 item 4's reason talked about a shop and damage that were not in the prompt. No
language check sees this, because the reason is good English about the wrong sentence.

This prints every reason that uses a content word found nowhere in the item's prompt,
its options, or the card's own sense line and example.

It is a reading list and not a check, and the number says why: 358 candidates, and the
first dozen are definitions doing their job ("something", "thing", "given", "looking"),
because a definition must use words the sentence does not. The class is real, but the
signal here is weak, and a gate built on it would be taught to pass by rewording good
reasons. Every reason for an item touched in the fifth pass was rewritten against its
own sentence by hand, which is what closes the class; this script only shortens the
reading for the next pass.

    python3 scripts/reason_sweep.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
STOP = set('''a an the of to in on at for and or but is are was were be been being it its this that these those
with by from as not no you your he she they we i his her their him them there here what which who whom whose
when where why how do does did done have has had will would can could shall should may might must if then than
so such very more most less least one two three said says say means mean mean's meaning here's it's don't
not only also just even still yet about into over under after before because while same other another all any
some each every both few many much own out up down off again further once'''.split())


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def words(x):
    return [w for w in re.findall(r"[a-z']+", (x or '').lower()) if len(w) > 3 and w not in STOP]


def main():
    rows = []
    for n in range(1, 41):
        cards = {c['en'].lower(): c for c in payload(os.path.join(DATA, 'b2u%d.ts' % n))}
        for i, it in enumerate(payload(os.path.join(DATA, 'b2u%dexam.ts' % n)), 1):
            why = it.get('why') or ''
            if not why:
                continue
            allowed = set(words(it.get('prompt'))) | set(words(' '.join(it.get('options') or [])))
            key = it['options'][it['answer']].lower()
            for c in cards.values():
                if c['en'].lower() == key or c['en'].lower() in key:
                    allowed |= set(words(c.get('sense'))) | set(words(c.get('ex_en')))
            stray = [w for w in words(why) if w not in allowed]
            if stray:
                rows.append(('B2U%d' % n, i, stray[:4], why[:90]))
    print('reason_sweep: %d reason(s) name something the item does not contain' % len(rows))
    for unit, i, stray, why in rows[:40]:
        print('  %s item %d: %s | %s' % (unit, i, ', '.join(stray), why))
    return 0


if __name__ == '__main__':
    sys.exit(main())
