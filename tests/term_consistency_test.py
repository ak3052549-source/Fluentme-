#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A unit's technical term is one Arabic word in its cards and its dialogues.

The fault this exists for: the second Arabic read found the seal as الحشوة on the
card and الحاجز in four dialogue lines, and the canal as الترعة on the card and
القناة in three. Each line is correct Arabic on its own, which is why reading them
one at a time never caught it: the unit teaches two words for one thing.

The terms are listed in docs/b2/terms.tsv, one per line: unit, English, Arabic.
The list is curated rather than inferred, because a general rule flags every
paraphrase in the level - a first attempt flagged 716 lines, nearly all of them
correct Arabic translating the same idea with a different word. A curated list
says which words are terms, and then the check is exact: every dialogue line in
that unit whose English contains the term must carry the listed Arabic.

Adding a term is the work of a moment and is how this grows: when a reader finds
a unit teaching two words for one thing, the pair goes in the file.

Run: python3 tests/term_consistency_test.py [--list]
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
TERMS = os.path.join(ROOT, 'docs', 'b2', 'terms.tsv')


def arr(path):
    if not os.path.exists(path):
        return []
    text = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]


def bare(text):
    return re.sub(r'[\u064b-\u065f\u0670\u0640]', '', text or '')


def stem(ar):
    t = bare(ar).strip()
    t = re.sub(r'^(ال|وال|بال|كال|فال)', '', t)
    return t[:5]


def terms():
    out = []
    if not os.path.exists(TERMS):
        return out
    for line in open(TERMS, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3:
            out.append(parts[:3])
    return out


def main():
    listed = '--list' in sys.argv
    flags = []
    for unit, english, arabic in terms():
        want = stem(arabic)
        for d in arr(os.path.join(DATA, unit + 'dialogues.ts')):
            for i, line in enumerate(d.get('lines') or [], 1):
                en = (line.get('en') or '').lower()
                if english.lower() not in en:
                    continue
                if want and want in bare(line.get('ar')):
                    continue
                flags.append((unit, d['id'], i, english, arabic, line.get('en'), line.get('ar')))
    for unit, did, i, english, arabic, en, ar in flags:
        if listed:
            print('FAIL %s %s.%d: %r is %r on the card and this line says %r | %r'
                  % (unit, did, i, english, arabic, ar, en))
        else:
            print('FAIL %s %s.%d: the unit teaches %r for %r and this line uses another word'
                  % (unit, did, i, arabic, english))
    if flags:
        print('term_consistency_test: %d dialogue line(s) use a different word for a listed '
              'term' % len(flags))
        return 1
    print('term_consistency_test: %d listed term(s), every dialogue line that names one uses '
          'the card\'s own word' % len(terms()))
    return 0


if __name__ == '__main__':
    sys.exit(main())
