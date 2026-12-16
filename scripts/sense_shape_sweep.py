#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sense lines that carry a second clause after the definition.

The sixth read's diagnosis of why the sense-line class regrew: the check only asks whether
a definition exists, so a line whose first half defines the word and whose second half
comments on the scene passes and still cannot produce the word. "and the first thing to
fail", "which is how a shared meal ends", "and nobody has moved it".

The shape is mechanical: a comma, and, or which after a complete definition. This prints
the count and the lines; it does not fail, because the decision about which of them to keep
is a reading decision and this is the list to read.

    python3 scripts/sense_shape_sweep.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
SHAPE = re.compile(r',\s*(?:and|which|where|so|but)\s|\s+and\s+(?:the|nobody|nothing|it|they|that)\b', re.I)


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def main():
    rows = []
    total = 0
    for n in range(1, 41):
        for c in payload(os.path.join(DATA, 'b2u%d.ts' % n)):
            sense = c.get('sense') or ''
            total += 1
            if SHAPE.search(sense):
                rows.append(('B2U%d' % n, c['id'], c['en'], sense))
    print('sense_shape_sweep: %d of %d sense lines carry a second clause' % (len(rows), total))
    for unit, cid, en, sense in rows:
        print('  %s %s (%s): %s' % (unit, cid, en, sense))
    return 0


if __name__ == '__main__':
    sys.exit(main())
