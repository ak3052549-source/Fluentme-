#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every unit's level accounting, produced from the list instead of typed.

Forty unit reports said "no A2/A1" and 37 of them were wrong: 128 cards in the 40
units are A1 or A2 in the Oxford 3000. The line was written by judgement and no
check produced it, which makes it a claim rather than a record.

So the accounting lives here. The bands come from docs/sources/oxford-bands.tsv,
parsed from the official Oxford 3000 by CEFR level, and the output is
docs/b2/unit-levels.tsv: one row per unit with its counts, A1 and A2 included, and
the number of cards the list does not carry (phrasal verbs, and words above B2).

The band rule itself (a card may be at the unit's level or below) is Ahmed's and
lives in docs/content-rules.md; this prints what is there, it does not police it.

The buckets are named for what they are, not for what they might mean. A card the
Oxford 3000 does not carry is not "above B2" and not "absent from Oxford": the
3000 stops at B2 and the 5000 is not parsed yet, so it is simply not classified
here. Two numbers were reported for this in one evening, 638 and 514, because the
first was arithmetic done in prose and counted multiword headwords as matched; the
check prints its own three buckets so that cannot happen again.

    python3 tests/unit_levels_test.py            # verify docs/b2/unit-levels.tsv
    python3 tests/unit_levels_test.py --write    # regenerate it
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
BANDS = os.path.join(ROOT, 'docs', 'sources', 'oxford-bands.tsv')
BANDS5 = os.path.join(ROOT, 'docs', 'sources', 'oxford-5000-bands.tsv')
OUT = os.path.join(ROOT, 'docs', 'b2', 'unit-levels.tsv')
C1 = os.path.join(ROOT, 'docs', 'b2', 'c1-cards.tsv')
ORDER = ('A1', 'A2', 'B1', 'B2', 'C1')


def payload(path):
    s = open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def bands():
    """The Oxford 3000 first (A1 to B2), then the Oxford 5000 (B2 and C1).

    The 3000 wins where both carry a word: it is the more conservative band, and a
    word listed in both is not a C1 word. What the 5000 adds is the B2 and C1
    vocabulary the 3000 stops short of, which is the 755 single words that were
    unclassified before it was parsed.
    """
    out = {}
    for path in (BANDS5, BANDS):
        for line in open(path, encoding='utf-8'):
            if not line.strip():
                continue
            w, b = line.rstrip('\n').split('\t')
            out[w] = b
    return out


def rows():
    table = bands()
    out = []
    c1 = []
    for n in range(1, 41):
        unit = 'b2u%d' % n
        cards = payload(os.path.join(DATA, unit + '.ts'))
        c = dict((b, 0) for b in ORDER)
        multiword = 0
        unclassified = 0
        for card in cards:
            w = card['en'].strip().lower()
            if ' ' in w:
                multiword += 1
                continue
            b = table.get(w)
            if b in c:
                c[b] += 1
                if b == 'C1':
                    c1.append((unit, card['id'], card['en']))
            else:
                unclassified += 1
        out.append((unit, len(cards), c['A1'], c['A2'], c['B1'], c['B2'], c['C1'],
                    multiword, unclassified))
    return out, c1


def main():
    write = '--write' in sys.argv
    got, c1 = rows()
    head = 'unit\tcards\tA1\tA2\tB1\tB2\tC1\tmultiword\tunclassified'
    body = ['%s\t%d\t%d\t%d\t%d\t%d\t%d\t%d\t%d' % r for r in got]
    text = head + '\n' + '\n'.join(body) + '\n'
    total = tuple(sum(r[i] for r in got) for i in range(1, 9))
    summary = ('level totals: %d cards. Oxford 3000 and 5000: A1 %d, A2 %d, B1 %d, B2 %d, '
               'C1 %d, which is %d classified. Not classified: %d multiword headwords, which '
               'no Oxford list carries and the Cambridge list is their authority, and %d '
               'single words neither Oxford list carries, which is the only bucket that is a '
               'real gap. Every card is in exactly one bucket.'
               % (total[0], total[1], total[2], total[3], total[4], total[5],
                  total[1] + total[2] + total[3] + total[4] + total[5], total[6], total[7]))
    if write:
        open(OUT, 'w', encoding='utf-8').write(text)
        head = ('# The B2 cards whose Oxford band is C1: the seed for a future C1 level.\n'
                '# Not a debt and not a to-do. Ahmed decided on 16 December 2026 that they\n'
                '# stay where they are, as stretch in the units that need them, and this list\n'
                '# is kept because it costs nothing and it is the first thing anyone building\n'
                '# C1 will want. Produced by tests/unit_levels_test.py, never typed.\n'
                '# unit\tcard\theadword\n')
        open(C1, 'w', encoding='utf-8').write(
            head + ''.join('%s\t%s\t%s\n' % row for row in c1))
        print('unit_levels_test: wrote %s' % os.path.relpath(OUT, ROOT))
        print(summary)
        return 0
    if not os.path.exists(OUT):
        print('unit_levels_test: %s is missing; run with --write' % os.path.relpath(OUT, ROOT))
        return 1
    have = open(OUT, encoding='utf-8').read()
    if have != text:
        print('unit_levels_test: the accounting is stale; run with --write')
        for a, b in zip(have.splitlines(), text.splitlines()):
            if a != b:
                print('  was: %s\n  now: %s' % (a, b))
                break
        return 1
    print('unit_levels_test: %d units, every count produced from the list' % len(got))
    print(summary)
    return 0


if __name__ == '__main__':
    sys.exit(main())
