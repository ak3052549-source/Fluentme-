#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A word item may not be the card's own example with the word taken out.

The fourth read found the level's largest remaining class: 167 of the 240 word items
were the card's example sentence with the target blanked, sometimes with a few words
added or dropped, in 39 of 40 units. A learner who studied the card answers from
memory of the sentence rather than from the word, so the item cannot tell knowing the
word from remembering the example it came with.

Two rules:

  a word item's sentence may not be a near-copy of its own card's example. Similarity
  is measured on the two sentences after the blank is filled with the key and both are
  reduced to words.

  The threshold is 0.85, and it is set from the data rather than by taste. Across the
  238 word items on this tree the scores run from 0.24 to 0.614 and stop there: no
  item reaches 0.62, because the fourth read rewrote the class that used to. A copy
  with two words changed was then generated from every card example (2,786 of them):
  it scores 0.557 at the lowest, 0.780 at the fifth percentile and 0.851 at the
  median. The two bands overlap between 0.557 and 0.614, so no single threshold
  separates them.

  What the gate therefore catches is the near-verbatim copy - the median copy and
  everything above it. What it cannot see, and what a reader has to sweep for, is a
  copy with several words changed, and a short item against a short example where one
  shared content word is most of the score. --top N prints the highest-scoring items
  for exactly that read.

  no two items in a unit may ask about the same sentence, whatever their kind, so a
  word item cannot hand the answer to a pattern item later in the same exam.

docs/b2/word-item-copies.tsv is the worklist: the items found on the day the rule was
written, which may only shrink. An item not on the list has to pass, and a listed item
that now passes is reported so the row can go.

    python3 tests/word_item_fresh_test.py
    python3 tests/word_item_fresh_test.py --list
    python3 tests/word_item_fresh_test.py --top 3
"""
import difflib
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from word_forms import base_of, shows_en  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
WORKLIST = os.path.join(ROOT, 'docs', 'b2', 'word-item-copies.tsv')
LIMIT = 0.85


def loadarr(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0]


def norm(x):
    x = re.sub(r'[^a-z ]', ' ', (x or '').lower())
    return re.sub(r'\s+', ' ', x).strip()


def worklist():
    out = set()
    if not os.path.exists(WORKLIST):
        return out
    for line in io.open(WORKLIST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 2 and p[0] != 'unit':
            out.add((p[0].lower(), int(p[1])))
    return out


def main():
    listing = '--list' in sys.argv
    listed = worklist()
    copies, shared, still, fixed = [], [], 0, []
    unresolved = []
    for n in range(1, 41):
        unit = 'b2u%d' % n
        cards = dict((c['en'], c) for c in loadarr(os.path.join(DATA, unit + '.ts')))
        items = loadarr(os.path.join(DATA, unit + 'exam.ts'))
        sentences = {}
        for i, it in enumerate(items, 1):
            body = it.get('prompt', '')
            if it.get('kind') == 'word':
                key = it['options'][it['answer']]
                body = body.replace('___', key)
            k = norm(body)
            if k and k in sentences:
                shared.append((unit, sentences[k], i))
            sentences.setdefault(k, i)
        for i, it in enumerate(items, 1):
            if it.get('kind') != 'word':
                continue
            key = it['options'][it['answer']]
            lk = key.strip().lower()
            card = cards.get(key) or cards.get(lk) or cards.get(base_of(lk))
            if not card:
                found = [c for c in cards.values() if shows_en(key, c['en'])]
                card = found[0] if len(found) == 1 else None
            if not card:
                unresolved.append((unit, i, key))
                continue
            a = norm(it['prompt'].replace('___', key))
            b = norm(card['ex_en'])
            r = difflib.SequenceMatcher(None, a, b).ratio()
            on = (unit, i) in listed
            if r >= LIMIT:
                still += 1
                if not on:
                    copies.append((unit, i, key, round(r, 2)))
                elif listing:
                    print('open  %s item %d %s %.2f' % (unit, i, key, r))
            elif on:
                fixed.append((unit, i, key))
    if fixed:
        print('word_item_fresh_test: %d worklist row(s) now pass and can be removed:'
              % len(fixed))
        for unit, i, key in fixed[:20]:
            print('  %s item %d %s' % (unit, i, key))
    if shared:
        print('word_item_fresh_test: %d pair(s) of items ask about the same sentence'
              % len(shared))
        for unit, a, b in shared[:20]:
            print('  %s items %d and %d' % (unit, a, b))
    if unresolved:
        print('word_item_fresh_test: %d word item(s) whose key is no card in their unit'
              % len(unresolved))
        for unit, i, key in unresolved[:20]:
            print('  %s item %d: %r' % (unit, i, key))
    if '--top' in sys.argv:
        want = int(sys.argv[sys.argv.index('--top') + 1])
        scored = []
        for n in range(1, 41):
            unit = 'b2u%d' % n
            cards = dict((c['en'], c) for c in loadarr(os.path.join(DATA, unit + '.ts')))
            for i, it in enumerate(loadarr(os.path.join(DATA, unit + 'exam.ts')), 1):
                if it.get('kind') != 'word':
                    continue
                key = it['options'][it['answer']]
                lk = key.strip().lower()
                card = cards.get(key) or cards.get(lk) or cards.get(base_of(lk))
                if not card:
                    continue
                a = norm(it['prompt'].replace('___', key))
                b = norm(card['ex_en'])
                scored.append((difflib.SequenceMatcher(None, a, b).ratio(), unit, i, key))
        scored.sort(reverse=True)
        for r, unit, i, key in scored[:want]:
            print('top %.3f %s item %d %s' % (r, unit, i, key))
        return 0
    if copies:
        print('word_item_fresh_test: %d word item(s) copy their own card example'
              % len(copies))
        for unit, i, key, r in copies[:30]:
            print('  %s item %d %s %.2f' % (unit, i, key, r))
        return 1
    if shared:
        return 1
    print('word_item_fresh_test: %d word items on the worklist, no new copies, no '
          'shared sentences' % still)
    return 0


if __name__ == '__main__':
    sys.exit(main())
