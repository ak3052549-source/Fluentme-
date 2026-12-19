#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No two cards in one unit may share an Arabic gloss.

The fifth read found u27 cards 22 and 27 both glossed توتّر, for nerves and for
tension. Each card was internally consistent, so nothing per-card could see it, and
the pair is what a learner meets: a gloss that fits two headwords cannot produce
either of them, because whichever word the definition describes, the gloss answers
with the same one.

The gloss lives in src/data/lang/ar/b2uNN.ts, keyed by card id. Two cards with the
same gloss in the same unit fail, whatever the difference in the examples around
them. Where the two English words really are one Arabic word, one of the cards is
the wrong card for the level; where they are two words, the gloss is the fault.

    python3 tests/gloss_collision_test.py
"""
import io
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LANG = os.path.join(ROOT, 'src', 'data', 'lang', 'ar')
ROW = re.compile(r'"([^"]+)"\s*:\s*"([^"]*)"')


def main():
    bad, missing = [], []
    for n in range(1, 41):
        path = os.path.join(LANG, 'b2u%d.ts' % n)
        if not os.path.exists(path):
            missing.append('b2u%d' % n)
            continue
        seen = {}
        for cid, gloss in ROW.findall(io.open(path, encoding='utf-8').read()):
            g = gloss.strip()
            if not g:
                continue
            if g in seen:
                bad.append(('B2U%d' % n, seen[g], cid, g))
            else:
                seen[g] = cid
    if missing:
        print('gloss_collision_test: %d unit(s) not read, no Arabic layer file: %s'
              % (len(missing), ', '.join(missing)))
    if bad:
        for unit, a, b, g in bad[:40]:
            print('  %s: %s and %s are both %r' % (unit, a, b, g))
        return 1
    print('gloss_collision_test: every card in every unit has its own gloss')
    return 0


if __name__ == '__main__':
    sys.exit(main())
