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

It globbed c1u[0-9]*.ts until 22 December 2026, so a card and its box disagreeing
in Arabic had only ever been looked for in C1. It now reads every card file the
tree has, and reads the pattern block of whatever name the file gives it.
"""
import io
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BACKLOG = os.path.join(ROOT, 'docs', 'imperative-match-backlog.tsv')


def arr(path):
    try:
        return unit_files.load(path)
    except (ValueError, IndexError):
        return []


def patterns(path):
    """The pattern block of a card file, read as text.

    Older units write their example objects with bare keys, so the block is not
    JSON. Each box is taken as a run of en/ar pairs in file order.
    """
    raw = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const \w*_PATTERNS\s*[:=]', raw)
    if not m:
        return []
    block = raw[raw.index(m.group(0)):]
    out = []
    for mm in re.finditer(r'(?:^|[{,\s])(?:"en"|en)\s*:\s*["\']((?:[^"\'\\]|\\.)*)["\']'
                          r'(?:(?!["\'](?:en|ar)["\']).)*?(?:"ar"|ar)\s*:\s*["\']((?:[^"\'\\]|\\.)*)["\']',
                          block, re.S):
        out.append({'en': mm.group(1), 'ar': mm.group(2)})
    return out


def canon(s):
    return re.sub(r'\s+', ' ', (s or '').replace('\u2019', "'")).strip()


def backlog():
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out[parts[0]] = int(parts[1])
    return out


def main():
    files = unit_files.paths('card')
    if not files:
        print('imperative_match_test: FAIL -- no card file matched, so this check asserted nothing')
        return 1
    known = backlog()
    found = {}
    bad = []
    checked = 0
    for key, path in files:
        cards = arr(path)
        pats = patterns(path)
        if not cards or not pats:
            continue
        byen = {}
        for c in cards:
            if c.get('ex_en'):
                byen.setdefault(canon(c['ex_en']).lower(), c)
        for b in pats:
            c = byen.get(canon(b.get('en')).lower())
            if not c:
                continue
            checked += 1
            if canon(b.get('ar')) != canon(c.get('ex_ar')):
                k = key.upper()
                found[k] = found.get(k, 0) + 1
                if found[k] > known.get(k, 0):
                    bad.append((c.get('id'), k, c.get('en'), c.get('ex_ar'), b.get('ar', '')))
    for k in sorted(known):
        if found.get(k, 0) < known[k]:
            print('FAIL stale row %s: %d finding(s) where the backlog records %d' % (k, found.get(k, 0), known[k]))
            bad.append(('stale', k, '', '', ''))
    print('imperative_match_test: %d card file(s), %d card(s) whose line their box also prints, %d disagreeing in Arabic'
          % (len(files), checked, sum(found.values())))
    for cid, k, en, car, bar in bad:
        if cid == 'stale':
            continue
        print('  %s / %s %s' % (cid, k, en))
        print('     card: %s' % car)
        print('     box:  %s' % bar)
    if bad:
        print('FAIL: %d card(s) and box(es) print one sentence two ways in Arabic, or the backlog is stale' % len([b for b in bad if b[0] != 'stale']))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
