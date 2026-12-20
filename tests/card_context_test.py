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


homes = C.homes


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
    for row in open(BASELINE, encoding='utf-8').read().splitlines():
        if not row.strip() or row.startswith('#'):
            continue
        cells = row.split('\t')
        if cells[0] == 'unit':
            continue
        # The third column is the unmet count. Reading the card count here made
        # the baseline a rubber stamp: unmet could never exceed the number of
        # cards, so every unit in the file passed whatever it did.
        base[cells[0]] = int(cells[2])
    return base


def write_baseline(rows, reasons):
    import subprocess
    try:
        head = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT,
                              capture_output=True, text=True).stdout.strip()
    except OSError:
        head = 'unknown'
    with open(BASELINE, 'w', encoding='utf-8') as fh:
        fh.write('# Snapshot of the coverage tool, not an authority. Regenerate with\n')
        fh.write('# python3 tests/card_context_test.py --write-baseline; the gate fails\n')
        fh.write('# when this file and the tool disagree. Written at %s from %s.\n'
                 % (__import__('datetime').datetime.now().strftime('%Y-%m-%d %H:%M'), head))
        fh.write('unit\tcards\tunmet\tunmet_cards\n')
        for unit, total, missing in rows:
            # A row with a number above zero is an allowance, and an allowance without
            # a reason is indistinguishable from a unit nobody looked at. The reason is
            # written above the row, where it cannot be separated from the number.
            if missing:
                fh.write('# allowance: %s %d unmet -- %s\n' % (unit, len(missing), reasons[unit]))
            fh.write('%s\t%d\t%d\t%s\n' % (unit, total, len(missing), ', '.join(missing)))


def synthetic():
    """The check is proved on a unit built to fail and one built to pass."""
    cards = [{'id': 'X-1', 'en': 'lantern'}, {'id': 'X-2', 'en': 'harbour'}]
    caught = [c['en'] for c in cards
              if not any(shows_en(t, c['en']) for t in ['The harbour was empty that night.'])]
    assert caught == ['lantern'], caught
    assert not any(shows_en(t, 'harbour') for t in []) is True
    # The spelling table is proved the same way, on the forms it claims to know and
    # on a form it does not: a doubled final consonant before -ed, -ing, -er and -est
    # is the base word, and -est was the one missing until 20 December 2026.
    for sentence, word in (('He rebutted the claim in two sentences.', 'rebut'),
                           ('They were rebutting it all evening.', 'rebut'),
                           ('It was the biggest of the three.', 'big'),
                           ('The hottest day of the year.', 'hot')):
        assert shows_en(sentence, word), (sentence, word)
    assert not shows_en('It was the biggest of the three.', 'bigger'), 'the control failed'
    # The irregular forms are a file now, not a table grown here one word at a time,
    # and bear/born is the third hole a unit found in the old table. The control is
    # the pair of forms that made it: the participle that is right, and a word that
    # only looks like it.
    for sentence, word in (('The prediction was borne out by the audit two years later.', 'bear out'),
                           ('The claim was borne out by what followed.', 'bear')):
        assert shows_en(sentence, word), (sentence, word)
    assert not shows_en('a born leader', 'bare'), 'the control failed: born is not bare'
    print('synthetic: a card no script, box or grammar line says is caught (%s), '
          'and a card one of them says is not' % ', '.join(caught))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='*')
    ap.add_argument('--strict', action='store_true', help='ignore the baseline')
    ap.add_argument('--list', action='store_true', help='name the unmet cards')
    ap.add_argument('--write-baseline', action='store_true',
                    help='record the current counts as the worklist')
    ap.add_argument('--allow-unmet', metavar='REASON',
                    help='permit a baseline that records unmet cards, and write this reason '
                         'beside each such row; without it a write refuses')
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
        # A filtered run has rows for one unit only, and writing those replaces the
        # whole worklist with them: the other units lose their rows and every one of
        # them reads as clean. That happened twice, so the tool refuses now.
        if a.units or a.strict:
            print('card_context_test: --write-baseline writes the whole worklist, and a'
                  ' filtered run would replace every other unit\'s row with nothing.'
                  ' Run it without a unit and without --strict.')
            return 2
        # A baseline is a promise that its units are clean. Writing a row with a
        # number above zero turns a fault into a permanent allowance, and the next
        # reader cannot tell that row from one that was never checked. So a write
        # that would record an unmet card refuses unless the writer says why.
        unmet_units = [(u, m) for u, _t, m in rows if m]
        if unmet_units and not a.allow_unmet:
            print('card_context_test: refusing to write a baseline that records %d unit(s)'
                  ' with unmet cards: %s. Make the unit clean, or pass --allow-unmet'
                  ' \"reason\" and the reason is written beside the number.'
                  % (len(unmet_units),
                     ', '.join('%s %d' % (u, len(m)) for u, m in unmet_units)))
            return 2
        reasons = {u: a.allow_unmet for u, _m in unmet_units}
        write_baseline(rows, reasons)
        print('baseline written: %d units -> %s' % (len(rows), BASELINE))
    elif not a.strict and not a.units:
        # A baseline that drifts from the tool is a lie that sits there for hours,
        # so the tool's own answer is recomputed here and compared row by row.
        committed = read_baseline()
        drift = []
        for unit, total, missing in rows:
            if committed.get(unit, 0) != len(missing):
                drift.append('%s: worklist says %d, the tool says %d'
                             % (unit, committed.get(unit, 0), len(missing)))
        for unit in committed:
            if unit not in {r[0] for r in rows}:
                drift.append('%s: in the worklist but not a unit any more' % unit)
        if drift:
            for d in drift[:10]:
                print('DRIFT ' + d)
            print('card_context_test: the worklist and the tool disagree in %d unit(s);'
                  ' regenerate with --write-baseline' % len(drift))
            return 1
    for row in failures:
        print('FAIL ' + row)
    # A unit with no dialogue script cannot meet a card outside its drill, so its
    # count is a shape rather than a defect: A1 is built that way. Those units are
    # named and counted apart instead of inflating the worklist with 88 cards
    # nobody intends to fix. The split is pinned: if has_script ever stops
    # recognising a real script, the number of scripted units collapses and this
    # fails rather than going quiet.
    scripted = [r for r in rows if C.has_script(r[0])]
    scriptless = [r for r in rows if not C.has_script(r[0])]
    on_disk = len([f for f in os.listdir(DATA) if f.endswith('dialogues.ts')])
    file_backed = len([r for r in scripted
                       if os.path.exists(os.path.join(DATA, r[0] + 'dialogues.ts'))])
    if file_backed != on_disk:
        print('FAIL %d unit(s) counted as file-backed, but %d dialogues files exist'
              % (file_backed, on_disk))
        return 1
    carried = len([r for r in scripted if not os.path.exists(os.path.join(DATA, r[0] + 'dialogues.ts'))])
    if carried != len(C.pathmap_texts()) - on_disk and carried == 0:
        print('FAIL no unit is credited with a script carried on the pathmap')
        return 1
    total = sum(len(r[2]) for r in scripted)
    cards = sum(r[1] for r in rows)
    # The baseline is a worklist, not a licence to be quiet. A row that stays
    # unmet reports green for as long as nobody reads the file, which is the same
    # silence as a check that enforces from a later unit. Every unmet row is named
    # with its count on every run, passing or failing.
    unmet_rows = [r for r in rows if r[2]]
    for unit, count, missing in unmet_rows:
        print('  UNMET %s: %d of %d card(s) met nowhere but their own drill'
              % (unit, len(missing), count))
    if unmet_rows:
        print('card_context_test: %d unmet card(s) in %d unit(s) of the worklist'
              % (sum(len(r[2]) for r in unmet_rows), len(unmet_rows)))
    if failures:
        print('card_context_test: %d units with a script, %d cards, %d unmet, %d unit(s) over baseline'
              % (len(scripted), cards, total, len(failures)))
        return 1
    print('card_context_test: %d units with a script, %d cards, %d unmet, none over baseline'
          % (len(scripted), cards, total))
    if scriptless:
        print('card_context_test: %d unit(s) have no dialogue script, counted apart: %s'
              % (len(scriptless),
                 ', '.join('%s %d' % (r[0], len(r[2])) for r in scriptless if r[2]) or 'none unmet'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
