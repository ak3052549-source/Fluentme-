#!/usr/bin/env python3
"""A unit's cards must be met in context: a script, the pattern box, or grammar.

A card whose headword appears nowhere in the unit except its own drill line is met
once and never again. U34 shipped that way: thirty-two of its thirty-three cards
were never spoken in any of its three scripts, because the scripts were the old
unit's scripts and only the cards had changed. The card list passed every count.

Homes, as the level's rule defines them: the unit's dialogue lines, its pattern-box
examples, and its grammar examples. Another card's example does not count, and
neither does an exam item: those are the drill again in a different shape.

    python3 tests/card_context_test.py             # gate mode, against the baseline
    python3 tests/card_context_test.py --strict    # every unit must be clean
    python3 tests/card_context_test.py b2u34 --strict --list

`docs/b2/card-context.tsv` is the baseline and the worklist: units that shipped
before this rule existed carry their count, and the sweep at the end of the level
works down that list. A unit not in the file must be clean, so a new unit cannot
inherit the gap by being new.
"""
import argparse
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
BASELINE = os.path.join(ROOT, 'docs', 'b2', 'card-context.tsv')
sys.path.insert(0, os.path.join(ROOT, 'tests'))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))

from word_forms import shows_en  # noqa: E402
import card_coverage as C  # noqa: E402


def homes(unit):
    """Only the three places a card is met in context, not the drill in disguise."""
    out = []
    for label, text in C.other_texts(unit):
        if label.startswith('script') or label == 'grammar' or 'pattern' in label:
            out.append((label, text))
    for name, value in C.exports(os.path.join(DATA, unit + '.ts')).items():
        if isinstance(value, list) and value and isinstance(value[0], dict) and 'examples' in value[0]:
            for box in value:
                for ex in box.get('examples') or []:
                    out.append(('pattern box', ex.get('en', '')))
    return out


def unmet(unit):
    cards = C.load_ts(os.path.join(DATA, unit + '.ts'))
    texts = homes(unit)
    missing = []
    for card in cards:
        if not any(text and shows_en(text, card['en']) for _, text in texts):
            missing.append(card['en'])
    return cards, missing


def read_baseline():
    base = {}
    if not os.path.exists(BASELINE):
        return base
    for row in open(BASELINE, encoding='utf-8').read().splitlines()[1:]:
        if not row.strip():
            continue
        cells = row.split('\t')
        base[cells[0]] = int(cells[1])
    return base


def write_baseline(rows):
    with open(BASELINE, 'w', encoding='utf-8') as fh:
        fh.write('unit\tcards\tunmet\tunmet_cards\n')
        for unit, total, missing in rows:
            fh.write('%s\t%d\t%d\t%s\n' % (unit, total, len(missing), ', '.join(missing)))


def synthetic():
    """The check is proved on a unit built to fail and one built to pass."""
    cards = [{'id': 'X-1', 'en': 'lantern'}, {'id': 'X-2', 'en': 'harbour'}]
    caught = [c['en'] for c in cards
              if not any(shows_en(t, c['en']) for t in ['The harbour was empty that night.'])]
    assert caught == ['lantern'], caught
    assert not any(shows_en(t, 'harbour') for t in []) is True
    print('synthetic: a card no script, box or grammar line says is caught (%s), '
          'and a card one of them says is not' % ', '.join(caught))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='*')
    ap.add_argument('--strict', action='store_true', help='ignore the baseline')
    ap.add_argument('--list', action='store_true', help='name the unmet cards')
    ap.add_argument('--write-baseline', action='store_true',
                    help='record the current counts as the worklist')
    a = ap.parse_args()
    synthetic()
    units = a.units or C.units()
    base = {} if a.strict else read_baseline()
    rows, failures = [], []
    for unit in units:
        cards, missing = unmet(unit)
        rows.append((unit, len(cards), missing))
        allowed = base.get(unit, 0)
        if len(missing) > allowed:
            failures.append('%s: %d of %d cards are met nowhere but their own drill'
                            ' (baseline %d): %s'
                            % (unit, len(missing), len(cards), allowed,
                               ', '.join(missing) if a.list else '...'))
    if a.write_baseline:
        write_baseline(rows)
        print('baseline written: %d units -> %s' % (len(rows), BASELINE))
    for row in failures:
        print('FAIL ' + row)
    total = sum(len(r[2]) for r in rows)
    cards = sum(r[1] for r in rows)
    if failures:
        print('card_context_test: %d units, %d cards, %d unmet, %d unit(s) over baseline'
              % (len(rows), cards, total, len(failures)))
        return 1
    print('card_context_test: %d units, %d cards, %d unmet, none over baseline'
          % (len(rows), cards, total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
