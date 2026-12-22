#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A written MSA level does not use the spoken dialects' words for the same thing.

The fourth Arabic read found nine colloquial words across six units while the
cards themselves used the MSA word for the same thing. Fixing the nine lines
would have taught nobody anything, so the words live in docs/b2/colloquial.tsv
and this fails on any occurrence in any B2 card, gloss or dialogue line, whatever
prefix it wears.

Words that are legitimate MSA in another sense are deliberately NOT on the list:
عين is an eye and فرن is an oven, and both are correct MSA. Only their colloquial
senses are wrong, and a word list cannot tell the senses apart; those are found by
reading, and the sense rows are named in the tsv header.

    python3 tests/colloquial_test.py
    python3 tests/colloquial_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files as U  # noqa: E402

AR_DIR = os.path.join(DATA, 'lang', 'ar')
TSV = os.path.join(ROOT, 'docs', 'b2', 'colloquial.tsv')
PREFIX = ('وال', 'بال', 'فال', 'كال', 'ال', 'و', 'ف', 'ل', 'ب', 'ك')
AR = '\u0621-\u064A\u064B-\u0652'


def words():
    out = []
    for line in io.open(TSV, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 2 and p[0] != 'colloquial':
            out.append((p[0], p[1]))
    return out


def payload(path):
    """The exported value, found after the export's '=', not at the first bracket.

    'export const U1: any[] = [' has a bracket in its type annotation before the value
    starts, so a loader that takes the first bracket reads the annotation. Reading from
    the '=' is what lets this check open a card file of any level.
    """
    s = io.open(path, encoding='utf-8').read()
    eq = s.find('=', s.find('export const'))
    i = min([x for x in (s.find('[', eq), s.find('{', eq)) if x >= 0])
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else None


CARDS = dict(U.paths('card'))
DIALS = dict(U.paths('dialogues'))


def texts(key):
    for c in payload(CARDS[key]) or []:
        for field in ('ar', 'ex_ar'):
            if c.get(field):
                yield '%s %s' % (c['id'], field), c[field]
    for d in payload(DIALS[key]) if key in DIALS else []:
        for j, l in enumerate(d['lines'], 1):
            yield '%s.%d' % (d['id'], j), l.get('ar', '')
    gloss = os.path.join(AR_DIR, key + '.ts')
    if os.path.exists(gloss):
        for k, v in (payload(gloss) or {}).items():
            if isinstance(v, str):
                yield k, v


def main():
    listing = '--list' in sys.argv
    rules = words()
    msa_of = dict((a, b) for a, b in rules)
    fails = []
    seen = 0
    for key in sorted(CARDS):
        unit = key.upper()
        for loc, text in texts(key):
            for w in re.findall('[' + AR + ']+', text):
                stem = w
                if stem in msa_of:
                    fails.append((unit, loc, w, msa_of[stem]))
                    continue
                for pre in PREFIX:
                    if stem.startswith(pre) and stem[len(pre):] in msa_of:
                        fails.append((unit, loc, w, msa_of[stem[len(pre):]]))
                        break
                else:
                    seen += 1
    if listing:
        print('%d colloquial word(s) listed, %d other token(s) checked' % (len(rules), seen))
    if fails:
        print('colloquial_test: %d occurrence(s) of a listed colloquial word' % len(fails))
        for unit, loc, w, msa in fails[:60]:
            print('  %s %s: %s, use %s' % (unit, loc, w, msa))
        return 1
    print('colloquial_test: %d unit(s) read, %d listed word(s), none present in cards, '
          'glosses or dialogues' % (len(CARDS), len(rules)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
