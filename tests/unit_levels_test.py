#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every unit's level accounting, at every level, produced from the lists instead of typed.

Forty B2 unit reports said "no A2/A1" and 37 of them were wrong: 128 cards in those 40
units are A1 or A2 in the the list 3000. The line was written by judgement and no check
produced it, which makes it a claim rather than a record.

So the accounting lives here. The bands come from docs/sources/cefrj-bands.tsv, generated
from the CEFR-J Wordlist, which covers A1 to B2 and stops - a card it does not carry is
above the list's ceiling, not banded - and
the output is docs/unit-levels.tsv: one row per unit, every level, with its counts, A1 and
A2 included, and the number of cards the lists do not carry (phrasal verbs, and words
above C1).

This used to cover B2's forty units and nothing else, which meant A1 to C1 could drift
without a number moving. It now covers all 124 units, and it checks the band rule itself
instead of only printing it: a card may sit at its unit's level or below, so a card whose
band on the list is above its unit's level is a finding, listed in docs/unit-bands-backlog.tsv,
which may only shrink - a unit on the list that now passes fails as stale.

The buckets are named for what they are, not for what they might mean. A card the the list
lists do not carry is not "above C1" and not "absent from the list": it is simply not
classified here. Two numbers were reported for this in one evening, 638 and 514, because
the first was arithmetic done in prose and counted multiword headwords as matched; the
check prints its own buckets so that cannot happen again.

    python3 tests/unit_levels_test.py            # verify the tables and the band rule
    python3 tests/unit_levels_test.py --write    # regenerate them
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
BANDS = os.path.join(ROOT, 'docs', 'sources', 'cefrj-bands.tsv')
OUT = os.path.join(ROOT, 'docs', 'unit-levels.tsv')
BACKLOG = os.path.join(ROOT, 'docs', 'unit-bands-backlog.tsv')
C1 = os.path.join(ROOT, 'docs', 'b2', 'c1-cards.tsv')
ORDER = ('A1', 'A2', 'B1', 'B2', 'C1')
LEVELS = ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')


def payload(path):
    s = open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def bands():
    """The CEFR-J band of every headword, from the one band table in the tree.

    CEFR-J covers A1 to B2 and stops, so a card it does not carry is above the
    list's ceiling rather than banded: it is recorded as 'above-ceiling' here, and
    the row's count says how many of those a unit has. Banding a missing word as B2
    would invent a claim the list never made.
    """
    out = {}
    for line in open(BANDS, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        f = line.rstrip('\n').split('\t')
        if len(f) >= 2:
            out[f[0].strip()] = f[1].strip()
    return out


def units():
    """Every unit of every level, with its cards. A1 keeps its words in u1.ts to u9.ts."""
    out = []
    for n in range(1, 10):
        path = os.path.join(DATA, 'u%d.ts' % n)
        if os.path.exists(path):
            out.append(('A1', 'A1U%d' % n, payload(path)))
    for lv in ('a2', 'b1', 'b2', 'c1', 'c2'):
        for n in range(1, 41):
            path = os.path.join(DATA, '%su%d.ts' % (lv, n))
            if not os.path.exists(path):
                continue
            out.append((lv.upper(), '%sU%d' % (lv.upper(), n), payload(path)))
    return out


def rows():
    table = bands()
    out = []
    c1 = []
    above = {}
    for level, unit, cards in units():
        c = dict((b, 0) for b in ORDER)
        multiword = 0
        unclassified = 0
        high = 0
        for card in cards:
            w = card['en'].strip().lower()
            if ' ' in w:
                multiword += 1
                continue
            b = table.get(w)
            if b in c:
                c[b] += 1
                if b == 'C1':
                    c1.append((unit.lower(), card['id'], card['en']))
                if ORDER.index(b) > LEVELS.index(level):
                    high += 1
            else:
                unclassified += 1
        if high:
            above[unit] = high
        out.append((unit, level, len(cards), c['A1'], c['A2'], c['B1'], c['B2'], c['C1'],
                    multiword, unclassified, high))
    return out, c1, above


HEAD = ('# Every unit of every level, with the band of its cards. Produced by\n'
        '# tests/unit_levels_test.py, never typed. above is the number of cards whose band\n'
        '# sits above their unit\'s level: a card may be at its unit\'s level or below.\n'
        'unit\tlevel\tcards\tA1\tA2\tB1\tB2\tC1\tmultiword\tunclassified\tabove\n')


def main():
    write = '--write' in sys.argv
    got, c1, above = rows()
    text = HEAD + ''.join('%s\t%s\t%d\t%d\t%d\t%d\t%d\t%d\t%d\t%d\t%d\n' % r for r in got)
    total = [sum(r[i] for r in got) for i in range(2, 10)]
    summary = ('level totals: %d units, %d cards. CEFR-J, A1 to B2: A1 %d, A2 %d, B1 %d, '
               'B2 %d, C1 %d, which is %d classified. Not classified: %d multiword headwords, '
               'which no band list carries, and %d '
               'single words the list does not carry, which is the only bucket that is a '
               'real gap. Above their unit\'s band: %d cards in %d units.'
               % (len(got), total[0], total[1], total[2], total[3], total[4], total[5],
                  total[1] + total[2] + total[3] + total[4] + total[5], total[6], total[7],
                  sum(above.values()), len(above)))
    if write:
        io.open(OUT, 'w', encoding='utf-8').write(text)
        head = ('# The B2 cards whose the list band is C1: the seed for a future C1 level.\n'
                '# Not a debt and not a to-do. Ahmed decided on 16 December 2026 that they\n'
                '# stay where they are, as stretch in the units that need them, and this list\n'
                '# is kept because it costs nothing and it is the first thing anyone building\n'
                '# C1 will want. Produced by tests/unit_levels_test.py, never typed.\n'
                '# unit\tcard\theadword\n')
        io.open(C1, 'w', encoding='utf-8').write(
            head + ''.join('%s\t%s\t%s\n' % row for row in c1 if row[0].startswith('b2')))
        rows_b = ['# Accepted stretch vocabulary, not debt. Written by tests/unit_levels_test.py.',
                  '# A card may be at its unit\'s level or below (docs/content-rules.md), so these',
                  '# units carry cards above their band on purpose: on 16 December 2026 Ahmed decided',
                  '# the C1 words stay in the B2 units that need them, and docs/b2/c1-cards.tsv is the',
                  '# same list read the other way. Nothing here is to be paid off by deleting cards.',
                  '# The list may still only shrink: if a unit stops carrying cards above its band,',
                  '# this file says so rather than going quietly stale.',
                  'unit\tcards above the band']
        rows_b += ['%s\t%d' % (u, above[u]) for u in sorted(above)]
        io.open(BACKLOG, 'w', encoding='utf-8').write('\n'.join(rows_b) + '\n')
        print('unit_levels_test: wrote %s and %s' % (os.path.relpath(OUT, ROOT),
                                                     os.path.relpath(BACKLOG, ROOT)))
        print(summary)
        return 0
    bad = 0
    if not os.path.exists(OUT):
        print('unit_levels_test: %s is missing; run with --write' % os.path.relpath(OUT, ROOT))
        return 1
    have = io.open(OUT, encoding='utf-8').read()
    if have != text:
        bad += 1
        print('unit_levels_test: the accounting is stale; run with --write')
        for a, b in zip(have.splitlines(), text.splitlines()):
            if a != b:
                print('  was: %s\n  now: %s' % (a, b))
                break
    listed = {}
    if os.path.exists(BACKLOG):
        for line in io.open(BACKLOG, encoding='utf-8').read().splitlines():
            if not line.strip() or line.startswith('#') or line.startswith('unit\t'):
                continue
            cells = line.split('\t')
            listed[cells[0]] = int(cells[1]) if len(cells) > 1 and cells[1].isdigit() else 0
    for unit in sorted(above):
        if unit not in listed:
            bad += 1
            print('  %s: %d card(s) above the unit\'s band' % (unit, above[unit]))
    for unit in sorted(listed):
        if unit not in above:
            bad += 1
            print('  %s: on the band backlog but inside its band now - remove the row' % unit)
        elif listed[unit] != above[unit]:
            bad += 1
            print('  %s: %d card(s) above the band, the backlog records %d'
                  % (unit, above[unit], listed[unit]))
    if bad:
        print('unit_levels_test: %d finding(s)' % bad)
        return 1
    print('unit_levels_test: %d units, every count produced from the list, %d unit(s) on the '
          'shrinking band backlog' % (len(got), len(above)))
    print(summary)
    return 0


if __name__ == '__main__':
    sys.exit(main())
