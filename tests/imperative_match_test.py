#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A card and its pattern box must say one sentence the same way in Arabic.

The fault this exists to stop: unit 16's three phrasal cards each wrote an
imperative English sentence as a third-person Arabic statement, while the card's
own pattern box wrote the same English sentence as an imperative. One sentence,
two Arabic forms, three times in one unit. Unit 15's talk through had the same
shape and nobody had seen it.

The rule is exact where it speaks: when a pattern box prints the same English
line as one of its unit's cards, the two Arabic lines must be the same. It says
nothing about any other card, so it cannot misfire on a card that legitimately
opens with a verb that looks third-person. A morphological rule was tried first
and failed on نبّه and فكّر, whose imperative and imperfect forms begin with the
same letters.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def array(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def canon(s):
    return re.sub(r'\s+', ' ', (s or '').replace('\u2019', "'")).strip()


def main():
    bad = []
    checked = 0
    for path in sorted(glob.glob(os.path.join(DATA, 'c1u*patterns.ts')) + glob.glob(os.path.join(DATA, 'c1u[0-9]*.ts'))):
        m = re.search(r'c1u(\d+)\.ts$', os.path.basename(path))
        if not m:
            continue
        n = m.group(1)
        cards = array(path, 'export const C1U%s = ' % n) or []
        pats = array(path, 'export const C1U%s_PATTERNS = ' % n) or []
        if not pats:
            continue
        byen = {}
        for c in cards:
            byen.setdefault(canon(c['ex_en']).lower(), c)
        for b in pats:
            c = byen.get(canon(b.get('en')).lower())
            if not c:
                continue
            checked += 1
            if canon(b.get('ar')) != canon(c['ex_ar']):
                bad.append((c['id'], b['id'], c['en'], c['ex_ar'], b.get('ar', '')))
    print('imperative_match_test: %d card(s) whose line their box also prints' % checked)
    for cid, bid, en, car, bar in bad:
        print('  %s / %s %s' % (cid, bid, en))
        print('     card: %s' % car)
        print('     box:  %s' % bar)
    if bad:
        print('FAIL: %d card(s) and box(es) print one sentence two ways in Arabic' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
