#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A sense line defines the word. It may not also comment on the scene.

The fault the English sixth read's fourth batch named at its purest: a sense whose
first half is a real definition and whose second half is a remark about the story.

    "unable to do it alone, which is a fact"
    "the voice that tells it, which is not always the writer"
    "the second bin, which the guest who stayed latest fills"

Each of those passes a definition check, because the first half is a definition. A
learner still cannot produce the word from it, because the second half is about the
scene the word appears in, and the scene is not what the word means.

The shape is mechanical: a comma followed by "which". A definition needs no such
clause - "the speed at which you speak" has no comma - and every one of the eleven
the sweep found was a comment, apart from one colon list. So the check is exact
rather than a sweep, which is what makes it a gate.

What it cannot see: a comment clause that does not use "which" (", and that is the
point", ", nobody named it"). Those stay in the targeted read, and the sweep that
looks for them is scripts/sense_shape_sweep.py.

    python3 tests/sense_comment_test.py [--list]
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
COMMENT = re.compile(r',\s*which\s+(is|was|comes|come|exists|existed|the|nobody|nobody\'s|'
                     r'stops|tells|makes|says|holds|keeps|fills|has|had)\b')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def units():
    for name in sorted(os.listdir(DATA)):
        if re.match(r'b2u\d\d\.ts$', name):
            yield name[:-3], os.path.join(DATA, name)


def offending():
    rows = []
    for unit, path in units():
        for card in payload(path):
            sense = card.get('sense') or ''
            m = COMMENT.search(sense)
            if m:
                rows.append((unit, card['id'], card['en'], sense))
    return rows


def synthetic():
    caught = [s for s in ['unable to do it alone, which is a fact',
                          'the voice that tells it, which is not always the writer',
                          'the second bin, which the guest who stayed latest fills']
              if COMMENT.search(s)]
    passed = [s for s in ['the speed at which you speak',
                          'a thin layer of ice that forms on surfaces outdoors',
                          'to take the skin off a fruit or a vegetable']
              if not COMMENT.search(s)]
    assert len(caught) == 3, caught
    assert len(passed) == 3, passed
    print('synthetic: a sense that comments on its scene is caught (%d), and a sense '
          'that only defines is not (%d)' % (len(caught), len(passed)))


def main():
    synthetic()
    rows = offending()
    if '--list' in sys.argv:
        for unit, cid, en, sense in rows:
            print('%s %s %s: %s' % (unit, cid, en, sense))
    if rows:
        print('sense_comment_test: %d sense line(s) define the word and then comment '
              'on the scene: %s' % (len(rows), ', '.join(r[1] for r in rows[:8])))
        return 1
    print('sense_comment_test: every sense line defines its word and stops there')
    return 0


if __name__ == '__main__':
    sys.exit(main())
