#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No headword may be a card in two units.

The fault this exists to stop: unit 13 first carried ten headwords that B2
already taught. The bank resolves a headword to one id, so those ten cards fell
out of the unit's own vocabulary list without an error anywhere. The audio built
twenty-five cards of thirty-five, the manifest listed twenty-five, and every
check passed, because every check read the cards that were left.

A card whose headword another unit already owns is a card the app cannot show.
This test names the unit and the word so the unit can be fixed before its audio
is built, rather than after someone wonders why a manifest is short.

Phrasal cards are compared too: a phrasal verb taught in one unit and again in
another is the same fault, even though no dictionary bands it.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def cards_of(path):
    raw = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const ([A-Z0-9]+)\s*(?::\s*[^=]+)?=\s*\[', raw)
    if not m:
        return m, []
    try:
        body = json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]
    except ValueError:
        return m, []
    if not body or not isinstance(body[0], dict) or 'en' not in body[0]:
        return m, []
    return m, body


def find_clashes(units):
    owners = {}
    clashes = []
    for unit, cards in units:
        for c in cards:
            word = (c.get('en') or '').strip().lower()
            if not word:
                continue
            if word in owners and owners[word][0] != unit:
                clashes.append((word, owners[word], (unit, c.get('id'))))
            else:
                owners.setdefault(word, (unit, c.get('id')))
    return owners, clashes


def self_test():
    """Prove the detector red on the fault that produced it.

    Unit 13 first carried ten headwords B2 already taught. The bank resolved
    each to B2's id, so the cards vanished from the unit's own list and the
    audio built twenty-five of thirty-five. Two cards on one headword is that
    fault in miniature, and this test is worth nothing if it cannot see it.
    """
    units = [('C1UX', [{'id': 'C1UX-1', 'en': 'index'}]), ('B2UX', [{'id': 'B2UX-4', 'en': 'index'}])]
    _owners, clashes = find_clashes(units)
    if len(clashes) != 1:
        print('FAIL: the detector did not see two units carrying one headword')
        return False
    return True


def main():
    if not self_test():
        return 1
    units = []
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        m, cards = cards_of(path)
        if not cards:
            continue
        units.append((m.group(1), cards))
    owners, clashes = find_clashes(units)
    print('card_headword_unique_test: %d headwords across %d units, detector proved red'
          % (len(owners), len(units)))
    per_unit = {}
    for word, first, second in clashes:
        per_unit.setdefault(second[0], []).append(word)
    for unit in sorted(per_unit):
        print('  %s: %s' % (unit, ', '.join(sorted(per_unit[unit]))))
    if clashes:
        for word, first, second in clashes:
            print('  %s: %s %s and %s %s' % (word, first[0], first[1], second[0], second[1]))
        print('FAIL: %d headword(s) are cards in two units' % len(clashes))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
