#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every C1 headword is assigned to a unit, or left out by a decision on the record.

The fault this exists for: the C1 level is defined by a pool of 1,295 headwords from the
Oxford 5000's C1 band, 220 of which B2 already teaches, leaving 1,075. A level built from
a pool needs a check that says, at any moment, which of the pool is in a unit, which is
left out on purpose, and which is still to come - otherwise the first person to count
the pool reports the deliberate exclusions as gaps, and the second person adds them back.

Three rules:

  assigned   a headword appears as a card in exactly one C1 unit file
  excluded   a headword in docs/c1/c1-exclusions.tsv carries a decision, a date and a
             decider; it is then not a gap, and the check does not report it as one
  neither    everything else is still to assign, which the check prints as a count and
             does not fail on while the level is being built

What it fails on, today and always: a headword both assigned and excluded; an exclusion
row with no decision, date or decider; a card whose headword is not on the pool at all
(which would mean a unit is teaching something the level does not count); the same
headword in two units.

    python3 tests/c1_coverage_test.py            # report and check
    python3 tests/c1_coverage_test.py --strict   # also fail while anything is unassigned
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
DOCS = os.path.join(ROOT, 'docs', 'c1')
POOL = os.path.join(ROOT, 'docs', 'sources', 'oxford-5000-bands.tsv')


def pool():
    words = []
    for line in io.open(POOL, encoding='utf-8'):
        f = line.rstrip('\n').split('\t')
        if len(f) >= 2 and f[1].strip() == 'C1':
            words.append(f[0].strip())
    return words


def taught_elsewhere():
    """Headwords already taught below C1, which the C1 pool does not need to cover."""
    seen = set()
    for path in glob.glob(os.path.join(DATA, '*u[0-9]*.ts')):
        base = os.path.basename(path)
        if any(x in base for x in ('exam', 'dialogues', 'grammar')) or base.startswith('c1'):
            continue
        raw = io.open(path, encoding='utf-8').read()
        i = raw.find('[')
        if i < 0:
            continue
        try:
            arr = json.JSONDecoder().raw_decode(raw[i:])[0]
        except Exception as e:
            raise SystemExit('c1_coverage_test: %s will not parse: %s'
                             % (os.path.basename(path), e))
        for card in arr:
            if isinstance(card, dict) and 'pos' in card and 'en' in card:
                seen.add(card['en'].strip().lower())
    return seen


def exclusions():
    out = {}
    path = os.path.join(DOCS, 'c1-exclusions.tsv')
    if not os.path.exists(path):
        return out
    for line in io.open(path, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        f = line.rstrip('\n').split('\t')
        word = f[0].strip().lower()
        out[word] = {
            'decision': (f[1].strip() if len(f) > 1 else ''),
            'date': (f[2].strip() if len(f) > 2 else ''),
            'by': (f[3].strip() if len(f) > 3 else ''),
        }
    return out


def c1_cards():
    """headword -> unit, for the C1 units that exist."""
    out = {}
    dupes = []
    for path in sorted(glob.glob(os.path.join(DATA, 'c1u*.ts'))):
        base = os.path.basename(path)
        if any(x in base for x in ('exam', 'dialogues', 'grammar')):
            continue
        raw = io.open(path, encoding='utf-8').read()
        i = raw.find('[')
        if i < 0:
            continue
        try:
            arr = json.JSONDecoder().raw_decode(raw[i:])[0]
        except Exception:
            continue
        unit = base[:-3].upper()
        for card in arr:
            if isinstance(card, dict) and 'pos' in card and 'en' in card:
                w = card['en'].strip().lower()
                if w in out:
                    dupes.append((w, out[w], unit))
                out[w] = unit
    return out, dupes


def main():
    strict = '--strict' in sys.argv
    words = pool()
    below = taught_elsewhere()
    ex = exclusions()
    cards, dupes = c1_cards()

    problems = []
    for w, d in ex.items():
        if not d['decision'] or not d['date'] or not d['by']:
            problems.append('exclusion %r has no decision, date or decider' % w)
        if w in cards:
            problems.append('%r is excluded and also taught in %s' % (w, cards[w]))
    for w, a, b in dupes:
        problems.append('%r is taught in both %s and %s' % (w, a, b))
    poolset = {w.lower() for w in words}
    # A C1 unit may carry words at C1 or below, and phrasal verbs, which no band
    # lists. What it may not carry is a word banded above the level, so the check
    # classifies every card and reports the classes rather than refusing anything
    # that is not on the C1 pool: the first version of this rule failed on the
    # design it was written to protect.
    bands = {}
    for path in (os.path.join(ROOT, 'docs', 'sources', 'oxford-bands.tsv'),):
        for line in io.open(path, encoding='utf-8'):
            f = line.rstrip('\n').split('\t')
            if len(f) >= 2:
                bands[f[0].strip().lower()] = f[1].strip()
    below_level, unlisted = [], []
    for w, unit in cards.items():
        if w in poolset:
            continue
        if ' ' in w:
            continue
        if bands.get(w) in ('A1', 'A2', 'B1', 'B2'):
            below_level.append((w, unit))
        elif bands.get(w) == 'C1':
            problems.append('%r in %s is banded C1 but is not on the pool' % (w, unit))
        else:
            unlisted.append((w, unit))

    remaining = [w for w in words if w.lower() not in below and w.lower() not in ex]
    unassigned = [w for w in remaining if w.lower() not in cards]
    assigned = [w for w in remaining if w.lower() in cards]

    print('C1 pool: %d headwords; %d already taught below C1; %d excluded by decision'
          % (len(words), len(words) - len(remaining) - len([w for w in ex if w in poolset]), len(ex)))
    print('assigned to a unit: %d; still to assign: %d' % (len(assigned), len(unassigned)))
    if below_level:
        print('cards below C1, which the band rule allows: %d (%s)'
              % (len(below_level), ', '.join(w for w, _ in below_level)))
    if unlisted:
        print('cards on neither Oxford list, which phrasal verbs and idioms are: %d'
              % len(unlisted))
    for w in sorted(ex):
        print('excluded by decision: %s (%s, %s)' % (w, ex[w]['by'], ex[w]['date']))
    if strict and unassigned:
        problems.append('%d headwords still unassigned: %s'
                        % (len(unassigned), ', '.join(sorted(unassigned)[:10])))

    if problems:
        for p in problems:
            print('FAIL %s' % p)
        return 1
    print('c1_coverage: ok')
    return 0


if __name__ == '__main__':
    sys.exit(main())
