#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A term the card teaches has to be spoken in the unit's own dialogue.

The third read found 22 of these: the card taught معاش and the dialogue said
والمبلغ الشهري الذي أدفعه لأمي, the card taught جوقة and the line said الكورال. The
learner met the word on the card and never met it in the story, which is the one
place it was meant to be met in use. This is not the same fault as
term_consistency_test, which catches two words for one term: here there is only one
word and it is absent.

The list is docs/b2/headwords-in-dialogue.tsv, one row per term, and a unit that
teaches a term adds its row. The check reads the word from the row and looks for it
in the Arabic of that unit's dialogues, diacritics stripped, so inflection and the
article do not matter.

A note on what this does not claim: 645 of the level's 1,393 cards have a gloss that
does not appear verbatim in their unit's dialogue, and most of those are legitimate
paraphrase, because a translation cannot always reuse the gloss's own form. The list
is the terms, not every card.

    python3 tests/headword_in_dialogue_test.py
    python3 tests/headword_in_dialogue_test.py --list
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
TSV = os.path.join(ROOT, 'docs', 'b2', 'headwords-in-dialogue.tsv')
DIAC = re.compile('[\u064B-\u0652\u0670]')


def norm(x):
    return DIAC.sub('', x)


def rows():
    out = []
    for line in io.open(TSV, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3 and parts[0] != 'unit':
            out.append(parts[:3])
    return out


PREFIX = ('وال', 'بال', 'فال', 'كال', 'ال', 'و', 'ف', 'ب', 'ل', 'ك')


def bare(tok):
    for pre in PREFIX:
        if tok.startswith(pre) and len(tok) > len(pre) + 1:
            return tok[len(pre):]
    return tok


def dialogue_text(unit):
    n = unit.lower().replace('b2u', '', 1)
    path = os.path.join(DATA, 'b2u%sdialogues.ts' % n)
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    arr = json.JSONDecoder().raw_decode(s[i:])[0]
    words = set()
    for d in arr:
        for l in d['lines']:
            for t in re.findall('[\u0621-\u064A]+', norm(l['ar'])):
                words.add(t)
                words.add(bare(t))
    return words


def main():
    listing = '--list' in sys.argv
    cache = {}
    fails = []
    for unit, card, word in rows():
        if unit not in cache:
            cache[unit] = dialogue_text(unit)
        ok = all(any(w.startswith(bare(t)) for w in cache[unit])
                 for t in norm(word).split())
        if listing:
            print('%s %s %s %s' % ('ok ' if ok else 'FAIL', unit, card, word))
        if not ok:
            fails.append((unit, card, word))
    if fails:
        print('headword_in_dialogue_test: %d term(s) never spoken in their unit'
              % len(fails))
        for unit, card, word in fails:
            print('  %s %s: %s is not in the unit\'s dialogue' % (unit, card, word))
        return 1
    print('headword_in_dialogue_test: %d listed term(s), every one spoken in its unit'
          % len(rows()))
    return 0


if __name__ == '__main__':
    sys.exit(main())
