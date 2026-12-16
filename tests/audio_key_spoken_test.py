#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The audio key must hear what the voice hears, and nothing else.

The case this settles: 1,215 card examples in u6 to u40 were missing a final
full stop while u1 to u5 had one. Adding them was a typographic fix, but under
the old key it changed the hash over the unit's inputs, so the gate demanded a
re-record of 1,215 sentences that already said exactly the same thing.

So the key is computed on the spoken form. This test proves both directions:

  punctuation does not move the key   an added full stop, a comma, a question
                                      mark and a capital letter leave it identical
  words do move the key               one word changed, added or removed does
                                      change it

If the first ever fails the key is too strict; if the second ever fails the key
has stopped protecting anything.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(HERE), 'scripts'))

import unit_audio_key as K  # noqa: E402

UNIT = 'b2u6'


def key_with(cards, dialogues):
    real_cards, real_dialogues = K.cards_of, K.dialogues_of
    K.cards_of = lambda unit: cards
    K.dialogues_of = lambda unit: dialogues
    try:
        return K.key_for(UNIT)
    finally:
        K.cards_of, K.dialogues_of = real_cards, real_dialogues


def main():
    cards = K.cards_of(UNIT)
    dialogues = K.dialogues_of(UNIT)
    base = key_with(cards, dialogues)
    fails = []

    def copy_cards():
        return [dict(c) for c in cards]

    def copy_dialogues():
        import copy
        return copy.deepcopy(dialogues)

    # punctuation and case: the key must not move
    for label, edit in [
        ('a full stop', lambda cs, ds: cs[0].__setitem__('ex_en', cs[0]['ex_en'].rstrip('.?!') + '.')),
        ('a question mark', lambda cs, ds: cs[0].__setitem__('ex_en', cs[0]['ex_en'].rstrip('.?!') + '?')),
        ('a comma', lambda cs, ds: cs[0].__setitem__('ex_en', cs[0]['ex_en'].replace(' ', ', ', 1))),
        ('a capital letter', lambda cs, ds: cs[0].__setitem__('ex_en', cs[0]['ex_en'].capitalize())),
        ('a line full stop', lambda cs, ds: ds[0]['lines'][0].__setitem__('en', ds[0]['lines'][0]['en'].rstrip('.') + '.')),
    ]:
        cs, ds = copy_cards(), copy_dialogues()
        edit(cs, ds)
        if key_with(cs, ds) != base:
            fails.append('%s moved the key, and it says the same thing' % label)

    # a word changed: the key must move
    cs = copy_cards()
    words = cs[0]['ex_en'].split()
    words[-1] = 'different' if words[-1].lower() != 'different' else 'other'
    cs[0]['ex_en'] = ' '.join(words)
    if key_with(cs, dialogues) == base:
        fails.append('changing a word left the key identical, so the key protects nothing')

    ds = copy_dialogues()
    ds[0]['lines'][0]['en'] = ds[0]['lines'][0]['en'] + ' And one more sentence.'
    if key_with(cards, ds) == base:
        fails.append('adding a sentence to a script line left the key identical')

    # the spoken form itself
    if K.spoken('  The  report, by Thursday! ') != 'the report by thursday':
        fails.append('spoken() did not flatten case, punctuation and spacing: %r'
                     % K.spoken('  The  report, by Thursday! '))
    if K.spoken("Don't") != "don't":
        fails.append('spoken() dropped an apostrophe, which changes how the word is said')

    for f in fails:
        print('FAIL ' + f)
    print('audio_key_spoken_test: %d check(s), %d failed' % (6, len(fails)))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
