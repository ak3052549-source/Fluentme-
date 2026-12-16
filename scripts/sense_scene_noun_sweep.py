#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sense lines whose second clause names a thing from the unit's dialogue.

The definition both this sweep and the targeted read use: a sense line may say what the
word means and what follows from its meaning, and it may not say what happens in the scene
or what the lesson is doing. senior's "asked first" is a property of the word in this
level's world; overnight's "the word that changes a plan" is the lesson talking about itself.

The shape alone is not the fault: "not required, and you may choose it" defines optional,
and "higher in the line, and asked first" defines senior inside the unit's own world. What
makes a sense line unable to produce its word is a second clause that names a prop the
learner meets in the dialogue rather than a property of the word.

So the rule is narrow and it prints the noun it matched: a sense line carrying a second
clause fails when that clause uses a content word that appears in the unit's dialogue and
nowhere in the card's own example or its definition.

    python3 tests/sense_scene_noun_test.py
    python3 tests/sense_scene_noun_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
SHAPE = re.compile(r'(,\s*(?:and|which|where|so|but)\s|\s+and\s+(?:the|nobody|nothing|it|they|that)\b)', re.I)
STOP = set('''a an the of to in on at for and or but is are was were be been being it its this that these those
with by from as not no you your he she they we i his her their him them there here what which who whom whose
when where why how do does did done have has had will would can could shall should may might must if then than
so such very more most less least one two three not only also just even still yet about into over under after
before because while same other another all any some each every both few many much own out up down off again
once you your yours yourself'''.split())


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def words(x):
    return {w for w in re.findall(r"[a-z']+", (x or '').lower()) if len(w) > 3 and w not in STOP}


def main():
    listing = '--list' in sys.argv
    bad = []
    for n in range(1, 41):
        dialogue = set()
        for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)):
            for l in d.get('lines') or []:
                dialogue |= words(l.get('en'))
        for c in payload(os.path.join(DATA, 'b2u%d.ts' % n)):
            sense = c.get('sense') or ''
            m = SHAPE.search(sense)
            if not m:
                continue
            tail = sense[m.end():]
            allowed = words(sense[:m.start()]) | words(c.get('ex_en'))
            stray = sorted(w for w in words(tail) if w in dialogue and w not in allowed)
            if stray:
                bad.append(('B2U%d' % n, c['id'], c['en'], stray, sense))
    if listing:
        for unit, cid, en, stray, sense in bad[:25]:
            print('  %s %s (%s) [%s]: %s' % (unit, cid, en, ', '.join(stray), sense))
    print('sense_scene_noun_sweep: %d sense line(s) name a prop from the dialogue' % len(bad))
    return 0


if __name__ == '__main__':
    sys.exit(main())
