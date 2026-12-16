#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A geminate lemma carries its shadda everywhere, not in most places.

The third read found 15 lines writing توقف where the level writes توقّف 36 times
elsewhere: one verb, spelled two ways, in the same level. Sixteen hand edits would
have fixed the sixteen lines and taught nobody anything, so the rule lives here and
the lemmas live in docs/b2/shadda.tsv.

Form IV أوقف (to stop something) is a different verb and has no shadda, so it is
not on the list. A lemma goes on the list with its bare form and its shadda form;
the check then fails on any token in any B2 card or dialogue that spells the lemma
without it, whatever prefix it wears.

    python3 tests/shadda_test.py
    python3 tests/shadda_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
TSV = os.path.join(ROOT, 'docs', 'b2', 'shadda.tsv')
PREFIX = ('وال', 'بال', 'فال', 'كال', 'ال', 'و', 'ف', 'ل', 'ب', 'ك')
AR = '\u0621-\u064A\u064B-\u0652'


def lemmas():
    out = []
    for line in io.open(TSV, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'bare':
            out.append((parts[0], parts[1]))
    return out


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else None


def texts(n):
    cards = payload(os.path.join(DATA, 'b2u%d.ts' % n)) or []
    for c in cards:
        for field in ('ar', 'ex_ar'):
            if c.get(field):
                yield '%s %s' % (c['id'], field), c[field]
    for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)) or []:
        for j, l in enumerate(d['lines'], 1):
            yield '%s.%d' % (d['id'], j), l.get('ar', '')


def main():
    listing = '--list' in sys.argv
    rules = lemmas()
    bare_of = dict((b, s) for b, s in rules)
    fails = []
    seen = 0
    for n in range(1, 41):
        for loc, text in texts(n):
            for w in re.findall('[' + AR + ']+', text):
                core = w.replace('ّ', '')
                stem = core
                for pre in PREFIX:
                    if stem.startswith(pre) and stem[len(pre):] in bare_of:
                        stem = stem[len(pre):]
                        break
                if stem in bare_of and 'ّ' not in w:
                    fails.append(('B2U%d' % n, loc, w, bare_of[stem]))
                elif stem in bare_of:
                    seen += 1
    if listing:
        print('%d lemma(s), %d correctly spelled occurrence(s)' % (len(rules), seen))
    if fails:
        print('shadda_test: %d occurrence(s) of a listed lemma without its shadda'
              % len(fails))
        for unit, loc, w, want in fails[:40]:
            print('  %s %s: %s, should be %s' % (unit, loc, w, want))
        return 1
    print('shadda_test: %d listed lemma(s), %d occurrence(s), every one carries its shadda'
          % (len(rules), seen))
    return 0


if __name__ == '__main__':
    sys.exit(main())
