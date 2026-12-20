#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No two cards in one unit may share an Arabic gloss.

The fifth read found u27 cards 22 and 27 both glossed توتّر, for nerves and for
tension. Each card was internally consistent, so nothing per-card could see it, and
the pair is what a learner meets: a gloss that fits two headwords cannot produce
either of them, because whichever word the definition describes, the gloss answers
with the same one.

Two widenings on 20 December 2026, both from the scope audit.

The first was the levels. This walked B2 only, so C1's and C2's units were read by
gloss_unique_test and by nothing else.

The second was the file type. The gloss lives in the Arabic layer, lang/ar/*uN.ts,
where a unit has one: 39 of B2's 40 units, all 34 C1 and all 24 C2. A2 and B1 have no
layer file at all, because their gloss sits inline in the card file, so two whole
levels had never been collision-checked and the check said so in one line about a
single B2 unit rather than about the levels it never opened. It now reads the layer
where there is one and the card file where there is not.

Collisions the tree already carries are listed in docs/gloss-collision-backlog.tsv,
which may only shrink: a collision not listed fails, and a row that no longer collides
fails as stale.

    python3 tests/gloss_collision_test.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
LANG = os.path.join(DATA, 'lang', 'ar')
BACKLOG = os.path.join(ROOT, 'docs', 'gloss-collision-backlog.tsv')
ROW = re.compile(r'"([^"]+)"\s*:\s*"([^"]*)"')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def layer(unit):
    path = os.path.join(LANG, unit + '.ts')
    if not os.path.exists(path):
        return None
    return {cid: g.strip() for cid, g in ROW.findall(io.open(path, encoding='utf-8').read())}


def backlog():
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2:
            out.add((parts[0], parts[1]))
    return out


def collisions():
    """(unit, first card, second card, gloss) for every shared gloss inside one unit."""
    out, sources = [], {'layer': 0, 'inline': 0}
    for path in sorted(glob.glob(os.path.join(DATA, '*u[0-9]*.ts'))):
        name = os.path.basename(path)
        if not re.fullmatch(r'[a-z][a-z0-9]*u\d+\.ts', name):
            continue          # an exam, grammar or dialogue file, not a card file
        unit = name[:-3]
        lay = layer(unit)
        sources['layer' if lay is not None else 'inline'] += 1
        seen = {}
        for card in payload(path):
            cid = card.get('id')
            gloss = (lay or {}).get(cid) or (card.get('ar') or '').strip()
            if not gloss:
                continue
            if gloss in seen:
                out.append((unit, seen[gloss], cid, gloss))
            else:
                seen[gloss] = cid
    return out, sources


def main():
    listing = '--list' in sys.argv
    found, sources = collisions()
    known = backlog()
    fresh = [r for r in found if (r[0], r[2]) not in known]
    seen = {(r[0], r[2]) for r in found}
    stale = sorted(known - seen)
    if listing:
        for unit, a, b, g in found:
            print('%s\t%s\t%s\t%s' % (unit, b, a, g))
    for unit, a, b, g in fresh[:40]:
        print('  %s: %s and %s are both %r' % (unit, a, b, g))
    for unit, cid in stale:
        print('FAIL stale gloss-collision row %s %s no longer collides' % (unit, cid))
    if fresh or stale:
        print('gloss_collision_test: %d new collision(s), %d stale backlog row(s), '
              '%d listed; %d unit(s) read from the Arabic layer, %d from the card file'
              % (len(fresh), len(stale), len(found) - len(fresh), sources['layer'],
                 sources['inline']))
        return 1
    print('gloss_collision_test: %d unit(s) read from the Arabic layer, %d from the card '
          'file, %d collision(s) and all of them listed in docs/gloss-collision-backlog.tsv'
          % (sources['layer'], sources['inline'], len(found)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
