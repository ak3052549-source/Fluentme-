#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One numeral system in Arabic: Arabic-Indic digits everywhere.

The fifth read found the level showing both systems: u1 writes ١٢, ٢١ and ٨٦ in
Arabic-Indic digits, u28 and u31 write 1950, 1780, 1990, 1970 and 1985 in Western
ones. Both are readable and neither is wrong on its own; a level that uses both
teaches a learner that the choice is arbitrary, which is the one thing it is not
in a script. The level's decision is Arabic-Indic, years included.

Any Western digit inside a field that is Arabic fails. Digits inside an English
field are not this test's business.

    python3 tests/arabic_numerals_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
ARABIC_FIELDS = ('ar', 'ex_ar', 'title_ar', 'scene_ar', 'gloss_ar', 'ar_why')
DIGIT = re.compile(r'[0-9]')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def walk(node, out, where):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in ARABIC_FIELDS and isinstance(v, str) and DIGIT.search(v):
                out.append((where, k, v))
            else:
                walk(v, out, where)
    elif isinstance(node, list):
        for v in node:
            walk(v, out, where)


def main():
    bad = []
    for n in range(1, 41):
        for name in ('b2u%d.ts' % n, 'b2u%dexam.ts' % n, 'b2u%ddialogues.ts' % n):
            path = os.path.join(DATA, name)
            if os.path.exists(path):
                for item in payload(path):
                    walk(item, bad, '%s %s' % ('B2U%d' % n, item.get('id') or item.get('kind')))
    if bad:
        print('arabic_numerals_test: %d Arabic field(s) with a Western digit' % len(bad))
        for where, field, text in bad[:40]:
            print('  %s (%s): %s' % (where, field, text[:70]))
        return 1
    print('arabic_numerals_test: Arabic fields use Arabic-Indic digits throughout')
    return 0


if __name__ == '__main__':
    sys.exit(main())
