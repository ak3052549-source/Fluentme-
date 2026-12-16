#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A sense line has to define its word with the words in the line.

The English seventh read named the class as self-containment: a sense that refers to
something the learner has not been given - a pronoun whose antecedent is the card
above, a comparative with no second term, or the headword inside its own definition.
The learner cannot produce the word from it, because half the definition is somewhere
else.

Two shapes were measured across the 1393 sense lines:

  the headword inside its own definition  4 hits, 4 real
  a pronoun with no noun in the line      14 hits, about 8 real

Only the first is gated here. The second is a sweep, because "not working as it
should" and "not where it should be" use a generic it that binds to nothing and needs
no antecedent, while "to speak for them" and "the state of not having it" lean on the
card above - and no rule tried so far separates them without condemning the ordinary
ones. `scripts/sense_pronoun_sweep.py` prints the fourteen for a reader.

The comparative shape is not gated either: "an older person who advises and supports
you" is a good definition, and the shape would condemn it.

    python3 tests/sense_selfcontained_test.py [--list]
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('['):])[0]


def units():
    for n in range(1, 41):
        yield 'b2u%d' % n, os.path.join(DATA, 'b2u%d.ts' % n)


def offending():
    rows = []
    for unit, path in units():
        for card in payload(path):
            hw = (card['en'] or '').lower()
            sense = card['sense'] or ''
            if re.search(r'\b' + re.escape(hw) + r'(s|es|ed|ing)?\b', sense, re.I):
                rows.append((unit, card['id'], card['en'], sense))
    return rows


def synthetic():
    caught = [c['en'] for c in [{'en': 'screen'}, {'en': 'learning'}]
              if re.search(r'\b' + re.escape(c['en']) + r'(s|es|ed|ing)?\b',
                           'show a film or pictures on a screen' if c['en'] == 'screen'
                           else 'the process of learning a job by doing it', re.I)]
    passed = [c['en'] for c in [{'en': 'screen'}, {'en': 'learning'}]
              if not re.search(r'\b' + re.escape(c['en']) + r'(s|es|ed|ing)?\b',
                               'to show a film or a programme to an audience' if c['en'] == 'screen'
                               else 'the process of gaining a skill by doing the work', re.I)]
    assert caught == ['screen', 'learning'], caught
    assert passed == ['screen', 'learning'], passed
    print('synthetic: a sense that says its own headword is caught (%d), and one that '
          'does not is not (%d)' % (len(caught), len(passed)))


def main():
    synthetic()
    rows = offending()
    if '--list' in sys.argv:
        for unit, cid, en, sense in rows:
            print('%s %s %s: %s' % (unit, cid, en, sense))
    if rows:
        print('sense_selfcontained_test: %d sense line(s) use their own headword: %s'
              % (len(rows), ', '.join(r[2] for r in rows[:8])))
        return 1
    print('sense_selfcontained_test: every sense line defines its word without saying it')
    return 0


if __name__ == '__main__':
    sys.exit(main())
