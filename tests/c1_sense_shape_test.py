#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One shape for a verb's sense, across every C1 unit.

A reader found unit 1 writing verb senses bare ("express an idea clearly in words")
and unit 2 writing them with "to" ("to suggest an idea for others to consider"). Both
read as definitions, but the same field with two shapes is a drift a reader has to
notice by eye. B2, the level below, writes them bare, so C1 does too, and this keeps
it that way: a verb card's sense may not begin with "to", and a card that is not a
verb may not either.

    python3 tests/c1_sense_shape_test.py
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(path):
    s = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('= ') + 2:])[0]


def main():
    bad, n = [], 0
    for name in sorted(os.listdir(DATA)):
        if not re.fullmatch(r'c1u\d+\.ts', name):
            continue
        for c in load(os.path.join(DATA, name)):
            if not isinstance(c, dict) or 'sense' not in c:
                continue
            n += 1
            if c['sense'].strip().lower().startswith('to '):
                bad.append('%s %s: %r' % (name[:-3], c['en'], c['sense']))
    for b in bad:
        print('FAIL %s' % b)
    if bad:
        print('c1_sense_shape_test: %d sense(s) begin with "to"' % len(bad))
        return 1
    print('c1_sense_shape_test: %d C1 senses, none begins with "to"' % n)
    return 0


if __name__ == '__main__':
    sys.exit(main())
