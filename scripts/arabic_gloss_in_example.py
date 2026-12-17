#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A card's Arabic gloss should be the word its own Arabic example uses.

Lane B's Arabic reader named this as a class inside a single card: u2 access is glossed
ينفذ إلى while its own example says تصل, and u2 submit is glossed يسلّم while the
example says قدّمت. No dialogue, no unit comparison, no stemming across files - the
card disagrees with itself, which makes it the cheapest class in the level to close.

Matching is by stem after stripping the article and the common prefixes and suffixes.
It does not work: measured on the tree it flags 304 of 1393 cards, and reading the top
of the list shows why - يوضّح against توضيح, يفسّر against أفسّر, متوافق against
يتوافق. Arabic inflects with weak letters, doubled radicals and pattern changes, and
string matching cannot see through them without a morphological analyser. A second
attempt comparing the first three letters of the stem flagged 251, with the same
obvious false positives.

So this is a sweep whose number cannot be trusted, and it is kept as the record of a
check that was tried and did not work rather than as a check. The dozen the reader
named are real; the way to find them is to read the cards, or to bring a root
analyser, not to run this.

    python3 scripts/arabic_gloss_in_example.py [--count]
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LANG = os.path.join(DATA, 'lang', 'ar')

PREFIX = ('وال', 'بال', 'كال', 'فال', 'ال', 'و', 'ف', 'ب', 'ل', 'ي', 'ت', 'ن', 'أ', 'ا')
SUFFIX = ('كما', 'هما', 'كم', 'كن', 'نا', 'ها', 'هم', 'هن', 'ون', 'ين', 'ات', 'ان', 'ة', 'ه', 'ي', 'ا', 'ت')


def stem(word):
    w = re.sub(r'[^\u0621-\u064A]', '', word)
    for p in PREFIX:
        if w.startswith(p) and len(w) - len(p) >= 3:
            w = w[len(p):]
            break
    for s in SUFFIX:
        if w.endswith(s) and len(w) - len(s) >= 3:
            w = w[:-len(s)]
            break
    return w


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def glosses(unit):
    path = os.path.join(LANG, '%s.ts' % unit)
    if not os.path.exists(path):
        return {}
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('{'):])[0]


def main():
    rows = []
    for n in range(1, 41):
        unit = 'b2u%d' % n
        path = os.path.join(DATA, '%s.ts' % unit)
        if not os.path.exists(path):
            continue
        ar = glosses(unit)
        for card in payload(path):
            gloss = card.get('ar') or ar.get(card['id']) or ''
            example = card.get('ex_ar') or ''
            if not gloss or not example:
                continue
            words = [stem(w) for w in re.split(r'\s+', example) if w]
            parts = [stem(w) for w in re.split(r'\s+', gloss) if w]
            if not any(p and p in words for p in parts):
                rows.append((card['id'], card['en'], gloss, example))
    if '--count' in sys.argv:
        print(len(rows))
        return 0
    for cid, en, gloss, example in rows:
        print('%s %s | gloss: %s | example: %s' % (cid, en, gloss, example))
    print('arabic_gloss_in_example: %d card(s) whose own example never uses the gloss' % len(rows))
    return 0


if __name__ == '__main__':
    sys.exit(main())
