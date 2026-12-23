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
import unit_files as U  # noqa: E402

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


def card_for(key, cards):
    """The card an item's key belongs to, or None.

    The key is not always a card's headword and not always one word: "spell"
    belongs to the card "spell out", "claw" to "claw back", "comes down" to "come
    down to", "purports" to "purport", and "albeit briefly" to the two cards
    "albeit" and "briefly" together. Comparing the key to the card list as strings
    calls all five of those faults.
    """
    k = (key or '').strip().lower()
    if not k:
        return None
    if k in cards:
        return cards[k]
    b = base_of(k)
    if b in cards:
        return cards[b]
    if k.endswith('s') and k[:-1] in cards:
        return cards[k[:-1]]
    words = [base_of(w) for w in k.split()]
    # "comes down" against the card "come down to": the verb's -s is inflection
    words = [w[:-1] if w.endswith('s') and len(w) > 3 else w for w in words]
    for word, card in cards.items():
        parts = [base_of(x) for x in word.split()]
        if len(parts) > 1 and parts[0] == words[0]:
            return card
        if len(parts) > 1 and all(x in words for x in parts):
            return card
    if len(words) > 1:
        hits = [card for word, card in cards.items()
                if any(base_of(x) in words for x in word.split())]
        if len(hits) >= 2:
            return hits[0]
    return None


def sentence_asked(it):
    """The sentence an item actually puts in front of the learner.

    A word item asks about its prompt with the key filled in. A grammar or pattern
    item asks "Which sentence is correct?", so the sentence it asks about is the
    keyed option. Comparing prompts says every grammar item in a C1 or C2 unit asks
    the same sentence, which is true of the instruction and false of the question.
    """
    key = it['options'][it['answer']] if isinstance(it.get('answer'), int) else ''
    prompt = it.get('prompt') or it.get('q') or ''
    if it.get('kind') == 'word':
        return prompt.replace('___', key)
    return key or prompt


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
    card_path = dict(U.paths('card'))
    # Every unit with an exam file, from the tree: this walked b2u1 to b2u40 until
    # 23 December 2026, so C1's and C2's word items were never asked whether they are
    # their own card's example with the word taken out.
    for unit, exam_path in U.paths('exam'):
        cards = dict((c['en'].strip().lower(), c) for c in U.load(card_path[unit])) if unit in card_path else {}
        items = U.load(exam_path)
        sentences = {}
        for i, it in enumerate(items, 1):
            k = norm(sentence_asked(it))
            if k and k in sentences:
                shared.append((unit, sentences[k], i))
            sentences.setdefault(k, i)
        for i, it in enumerate(items, 1):
            if it.get('kind') != 'word':
                continue
            key = it['options'][it['answer']]
            card = card_for(key, cards)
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
    # A key with no card in its unit has nothing here to copy, so it is not a finding
    # of this check: exam_section_test owns the question of whether an item tests a
    # word its unit teaches. The count is printed so the two are not confused.
    if unresolved:
        print('word_item_fresh_test: %d word item(s) whose key is no card in their unit, '
              'which exam_section_test owns: %s'
              % (len(unresolved), ', '.join('%s %d' % (u, i) for u, i, _ in unresolved[:12])))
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
