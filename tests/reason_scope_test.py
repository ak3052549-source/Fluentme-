#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A reason may only use the words its own item puts in front of the learner.

The sixth read's largest finding: 31 reasons end with a clause taken from the unit's
dialogue that is not in the item's prompt. The reason then justifies a sentence nobody
is looking at, and it reads as good English while doing it, which is why four readers
passed them.

The signature is not any unusual word: a definition must use words the sentence does not,
or it would not define anything. The signature is a word that comes from the unit's own
dialogue and from nowhere in the item: the reason is quoting a scene the learner cannot
see. So a reason fails when it uses a content word that appears in the unit's dialogue
lines and in neither the prompt, the options, nor the card's sense line.

    python3 tests/reason_scope_test.py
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
so such very more most less least one two three said says say means mean meaning not only also just even still
yet about into over under after before because while same other another all any some each every both few many
much own out up down off again further once word here'''.split())


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def words(x):
    return [w for w in re.findall(r"[a-z']+", (x or '').lower()) if len(w) > 2 and w not in STOP]


def main():
    bad = []
    for n in range(1, 41):
        cards = {c['en'].lower(): c for c in payload(os.path.join(DATA, 'b2u%d.ts' % n))}
        dialogue = set()
        for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)):
            for line in d.get('lines') or []:
                dialogue |= set(words(line.get('en')))
        for i, it in enumerate(payload(os.path.join(DATA, 'b2u%dexam.ts' % n)), 1):
            why = it.get('why') or ''
            if not why or why.lstrip().startswith('"'):
                continue
            why = why.split('. ')
            why = '. '.join(why[-1:]) if len(why) > 1 else why[0]
            allowed = set(words(it.get('prompt'))) | set(words(' '.join(it.get('options') or [])))
            key = it['options'][it['answer']].lower()
            for c in cards.values():
                if c['en'].lower() == key or c['en'].lower() in key:
                    allowed |= set(words(c.get('sense')))
            stray = [w for w in words(why) if w not in allowed and w in dialogue]
            if stray:
                bad.append(('B2U%d' % n, i, stray, why[-70:]))
    if bad:
        print('reason_scope_test: %d reason(s) use a word the item does not' % len(bad))
        for unit, i, stray, tail in bad[:40]:
            print('  %s item %d: %s | ...%s' % (unit, i, ', '.join(stray[:5]), tail))
        return 1
    print('reason_scope_test: every reason stays inside its own item')
    return 0


if __name__ == '__main__':
    sys.exit(main())
