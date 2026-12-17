#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A dialogue line that repeats a card's example must say what the card says.

Three batches in a row (units 10, 11, 12) changed a card's wording and left a
dialogue line still carrying the old words, because the line was an echo of the
card's example and nothing checked that the two moved together. This test is
that check: where a line's English is the card's example verbatim, its Arabic
must be the card's Arabic verbatim.

A failure is one of two things, and both are the writer's to settle: update the
line to the card, or reword the line so it stops being an echo.
"""
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def array(path, name):
    raw = io.open(path, encoding='utf-8').read()
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    return re.sub(r'\s+', ' ', s.replace('\u2019', "'").replace('\u2018', "'")).strip()


def main():
    bad = []
    checked = 0
    for n in unit_files.c1_with('dialogues'):
        cards = array(os.path.join(DATA, 'c1u%d.ts' % n), 'export const C1U%d = ' % n)
        byen = {}
        for c in cards:
            byen.setdefault(canon(c['ex_en']).lower(), c)
        dlg = array(os.path.join(DATA, 'c1u%ddialogues.ts' % n), 'export const C1U%d_DIALOGUES = ' % n)
        for d in dlg:
            for i, line in enumerate(d['lines'], 1):
                key = canon(line['en']).lower()
                if key not in byen:
                    continue
                checked += 1
                card = byen[key]
                if canon(line['ar']) != canon(card['ex_ar']):
                    bad.append((n, d['id'], i, card['id'], line['ar'], card['ex_ar']))
    print('card_dialogue_echo_test: %d echoing line(s) checked, %d disagree' % (checked, len(bad)))
    for n, did, i, cid, la, ca in bad:
        print('  C1U%d %s:%d echoes %s' % (n, did, i, cid))
        print('     line: %s' % la)
        print('     card: %s' % ca)
    if bad:
        print('FAIL: %d dialogue line(s) repeat a card example and disagree with it' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
