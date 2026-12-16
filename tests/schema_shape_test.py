#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Three data faults no language check can see.

The fifth read found all three, in different units, and each is a shape rather than a
sentence:

  a sense line must not contain its own example. A definition that quotes the sentence
  it defines gives a learner nothing to produce the word from.
  a part of speech must come from the level's own label set, so a card cannot carry a
  label nothing else uses or none at all.
  an exam item's options must be distinct and its key must be one of them, so a key
  cannot point at an option that is not there.

    python3 tests/schema_shape_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
POS = {'اسم', 'فعل', 'صفة', 'فعل مركب', 'ظرف', 'أداة ربط'}


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def norm(x):
    return re.sub(r'[^a-z ]', ' ', (x or '').lower()).strip()


def main():
    bad = []
    for n in range(1, 41):
        for c in payload(os.path.join(DATA, 'b2u%d.ts' % n)):
            sense, ex = norm(c.get('sense')), norm(c.get('ex_en'))
            if sense and ex and (sense == ex or (len(sense) > 20 and sense in ex)):
                bad.append(('B2U%d' % n, c['id'], 'sense line contains its example'))
            if c.get('pos') not in POS:
                bad.append(('B2U%d' % n, c['id'], 'part of speech %r is not in the label set' % c.get('pos')))
        for i, it in enumerate(payload(os.path.join(DATA, 'b2u%dexam.ts' % n)), 1):
            opts = it.get('options') or []
            if len(set(opts)) != len(opts):
                bad.append(('B2U%d' % n, 'item %d' % i, 'two options are the same'))
            if not (0 <= it.get('answer', -1) < len(opts)) or not opts[it['answer']].strip():
                bad.append(('B2U%d' % n, 'item %d' % i, 'the key does not point at an option'))
    if bad:
        print('schema_shape_test: %d fault(s)' % len(bad))
        for unit, ident, why in bad[:40]:
            print('  %s %s: %s' % (unit, ident, why))
        return 1
    print('schema_shape_test: sense lines, labels and keys are shaped as the level requires')
    return 0


if __name__ == '__main__':
    sys.exit(main())
