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
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')


def payload(path):
    """The card array, found after the export's '=', not at the first '[' in the file.

    'export const U1: any[] = [' puts a '[' in the type annotation before the array
    starts, so the first bracket in the file is not the array. Reading from the '='
    is what makes this check able to read a card file of any level.
    """
    s = io.open(path, encoding='utf-8').read()
    eq = s.index('= ', s.index('export const'))
    return json.JSONDecoder().raw_decode(s[s.index('[', eq):])[0]


def units():
    return U.paths('card')


def offending():
    rows = []
    for unit, path in units():
        for card in payload(path):
            hw = (card['en'] or '').lower()
            sense = card.get('sense') or ''
            if not sense:
                # A1 and part of A2 carry no sense line at all: the rule is about a
                # sense that repeats its own headword, and a card with no sense has
                # nothing for it to be about.
                continue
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


BACKLOG = os.path.join(ROOT, 'docs', 'sense-selfcontained-backlog.tsv')


def backlog():
    """The sense lines the tree already carries that repeat their own headword.

    A file that may only shrink, the way dialogue-reuse-backlog.tsv works: a listed
    row that stops offending is a stale row and fails, so the file is pruned rather
    than kept, and a new one fails until it is either fixed or listed with a reason.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out.add((parts[0], parts[1]))
    return out


def main():
    synthetic()
    rows = offending()
    if '--list' in sys.argv:
        for unit, cid, en, sense in rows:
            print('%s %s %s: %s' % (unit, cid, en, sense))
    known = backlog()
    new = [r for r in rows if (r[0], r[1]) not in known]
    stale = [k for k in known if k not in {(r[0], r[1]) for r in rows}]
    for unit, cid, en, sense in new:
        print('FAIL %s %s: %r says its own headword' % (unit, cid, sense[:70]))
    for unit, cid in stale:
        print('FAIL stale backlog row %s %s no longer repeats its headword; remove it'
              % (unit, cid))
    print('sense_selfcontained_test: %d card file(s), %d sense line(s) repeat their own '
          'headword (%d new, %d in the backlog)'
          % (len(U.paths('card')), len(rows), len(new), len(rows) - len(new)))
    return 1 if (new or stale) else 0


if __name__ == '__main__':
    sys.exit(main())
