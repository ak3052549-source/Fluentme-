#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every verb headword in the bank is accounted for by the form table.

The irregular table used to grow one word at a time, and each word was found by a
unit that failed: -est, then the doubled consonant, then bear/born. That makes every
later unit a test case for the table, and the tree never asserts what the table covers.

So the table is now a file (docs/sources/irregular-verbs.tsv) read by
tests/word_forms.py, and this check walks every verb card in the bank and names the
ones the file and the spelling rules together cannot account for. A named card is one
of three things, and a person decides which:

  a sentence that uses a form no rule produces   the example is wrong
  a spelling rule that is missing                tests/word_forms.py is short
  a verb the list does not carry                 the file is short, and the row
                                                 goes in with its source, not to
                                                 make this card pass

Run: python3 tests/verb_forms_test.py
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tests'))
import word_forms  # noqa: E402

VERB_POS = ('فعل', 'فعل مساعد', 'فعل مركب')


def card_files():
    """Every unit card file, decided by its name, as bank_test decides it."""
    data = os.path.join(ROOT, 'src', 'data')
    out = []
    for name in sorted(os.listdir(data)):
        if not name.endswith('.ts'):
            continue
        if not re.match(r'^(?:[abc][0-9]+u[0-9]+|u[0-9]+)\.ts$', name):
            continue
        out.append(os.path.join(data, name))
    return out


def cards(path):
    s = open(path, encoding='utf-8').read()
    i = s.find('= [')
    while i != -1:
        i += 2
        depth = 0
        j = None
        for k in range(i, len(s)):
            if s[k] == '[':
                depth += 1
            elif s[k] == ']':
                depth -= 1
                if depth == 0:
                    j = k
                    break
        if j is None:
            break
        try:
            data = json.loads(s[i:j + 1])
        except Exception:
            data = None
        if isinstance(data, list):
            for row in data:
                if isinstance(row, dict) and row.get('en') and row.get('pos'):
                    yield row
        i = s.find('= [', j)


def verb_of(card):
    """The word whose forms the matcher must know: the verb of a phrasal headword."""
    en = (card.get('en') or '').strip().lower()
    if card.get('pos') == 'فعل مركب':
        return en.split()[0] if en.split() else en
    return en


def main():
    checked = 0
    unaccounted = []
    bases = set(word_forms.IRREGULAR)
    listed = set()
    with open(word_forms.IRREGULAR_FILE, encoding='utf-8') as fh:
        for line in fh:
            line = line.strip()
            if line and not line.startswith('#'):
                listed.add(line.split('\t')[0])
    lost = sorted(listed - bases)

    for path in card_files():
        for card in cards(path):
            if card.get('pos') not in VERB_POS:
                continue
            checked += 1
            en = card['en']
            if word_forms.shows_en(card.get('ex_en') or '', en):
                continue
            unaccounted.append((card.get('id'), en, verb_of(card), card.get('ex_en')))

    print('verb_forms_test: %d verb card(s) in the bank, %d base(s) in the table, '
          '%d row(s) in the file' % (checked, len(bases), len(listed)))
    if lost:
        print('  the loader dropped %d row(s) the file carries: %s'
              % (len(lost), ', '.join(lost[:10])))
    for cid, en, verb, sentence in unaccounted:
        print('  %s: the forms of %r (%r) cannot account for the example: %r'
              % (cid, en, verb, sentence))
    if unaccounted or lost:
        print('FAIL: %d verb card(s) unaccounted for, %d row(s) dropped'
              % (len(unaccounted), len(lost)))
        return 1
    print('PASS: every verb headword in the bank has its forms in the file or under '
          'the spelling rules')
    return 0


if __name__ == '__main__':
    sys.exit(main())
