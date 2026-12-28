#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No internal id may appear in text a learner reads.

The A1 unit exam's question 7 explained "the third uses are with one friend, which breaks
G11's table" - a grammar-box id, and a table that is not on the screen. The learner has
never seen a G11. The same sweep found "The card is C2U4-22, from this unit", "from a
rebuilt unit", and "the file shows the reason at work": ids and build notes written by
whoever built the item, left in the why field.

So the fields a learner reads are scanned for the shapes an internal id takes: a grammar id
(G11, A2G15, B1G2), a unit or card id (A2U8, B1U1S1, C2U4-22, D69), a source file name, and
the phrases build notes use ("the card is", "from a rebuilt unit", "the file shows").
Fields that are internal by design - covers, src, the D-number a listening item points at -
are not scanned.

    python3 tests/learner_text_id_test.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

# What a learner reads. covers/src/text are internal and deliberately excluded.
FIELDS = {'why', 'q', 'prompt', 'hint', 'options', 'rule_ar', 'when_ar', 'common_mistake_ar',
          'goal_ar', 'title_ar', 'example', 'examples', 'ex_en', 'ex_ar', 'frame', 'label',
          'scene_ar', 'wrong', 'accept', 'ask', 'note', 'sub'}

ID = re.compile(r'\b(?:[A-C][12]?)?G\d+\b'          # grammar box id: G11, A2G15, B1G2
                r'|\b[A-C][12]U\d+(?:-?S?\d+)?\b'   # unit / card id: A2U8, C2U4-22, B1U1S1
                r'|\bD\d{2,3}\b'                    # dialogue id: D69
                r'|\b[\w-]+\.(?:ts|tsx|json|md)\b') # source file name
# "the file shows" is deliberately absent: in a business-English passage a file is content,
# and C2U5 has a legitimate prompt that says so. The build note this check is for read "the
# file shows the reason at work", and it was fixed by hand.
NOTE = re.compile(r'the card is|from a rebuilt unit|this unit\'s bank|UNIT_TEXTS', re.I)


def arrays(path):
    s = io.open(path, encoding='utf-8').read()
    for m in re.finditer(r'export const \w+[^=]*= \[', s):
        i = m.end() - 1
        try:
            arr, _ = json.JSONDecoder().raw_decode(s[i:])
        except ValueError:
            continue
        if isinstance(arr, list):
            yield arr


def scan(value, field, out, where):
    if isinstance(value, str):
        if field in FIELDS:
            for pat in (ID, NOTE):
                for m in pat.finditer(value):
                    out.append((where, field, m.group(0), value[:110]))
    elif isinstance(value, dict):
        for k, v in value.items():
            scan(v, k, out, where)
    elif isinstance(value, list):
        for v in value:
            scan(v, field, out, where)


def main():
    hits = []
    files = sorted(glob.glob(os.path.join(DATA, '*.ts'))) + [os.path.join(ROOT, 'src', 'listening.ts')]
    for path in files:
        for arr in arrays(path):
            scan(arr, '', hits, os.path.basename(path))
    if hits:
        print('learner_text_id_test: %d internal id(s) or build note(s) in learner-facing text' % len(hits))
        seen = set()
        for where, field, found, text in hits:
            key = (where, found, text)
            if key in seen:
                continue
            seen.add(key)
            print('  %s [%s] "%s": %s' % (where, field, found, text))
        return 1
    print('learner_text_id_test: no internal ids or build notes in the %d file(s) a learner reads' % len(files))
    return 0


if __name__ == '__main__':
    sys.exit(main())
