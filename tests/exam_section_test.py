#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every section of a C1 unit has one word item in that unit's exam.

Five word items and five sections is not a coincidence: one item per section is
the balance the unit is built for. Unit 13 shipped with its five word items
drawn from sections 3 and 4 and nothing testing sections 1 and 2, and no check
said so, because a check for "no item from section 1" would only have caught that
one shape.

The item is matched to a section by its key word, so an item whose key is not a
card in the unit fails here too: the exam can only test what the unit teaches.
"""
import glob
import io
import json
import math
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402
import unit_files as U  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def arr(path, name):
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


BACKLOG = os.path.join(ROOT, 'docs', 'exam-section-backlog.tsv')


def allowance():
    """How many section findings each unit may carry, as unit/count rows.

    Found when this check was widened from C1 to every level on 22 December 2026: the
    one-word-item-per-section rule had never been asked of B2 or C2. A file that may
    only shrink - a unit whose count drops below its allowance fails, so the row is
    removed rather than left behind.
    """
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out[parts[0]] = int(parts[1])
    return out


def main():
    bad = []
    cards_by = dict(U.paths('card'))
    units = [key for key, _ in U.paths('exam')]
    for key in units:
        unit = key.upper()
        cards = U.load(cards_by[key]) if key in cards_by else []
        exam = U.load(dict(U.paths('exam'))[key]) or []
        if not cards or not exam:
            continue
        section = {c['en'].strip().lower(): c.get('section') for c in cards}

        # A key may be the irregular past form of a card in this unit. The cards are base forms
        # and a unit whose section is the irregular past cannot test the thing it teaches
        # otherwise: on 27 December 2026 unit 9's paper asked for "wrote" and this check refused
        # it because wrote and write share no prefix. The allowance is bounded three ways: the
        # base form must be a card in this unit, the past form must be in the table below, and the
        # section the item lands in is the section of that card - so a past form cannot smuggle an
        # item into a section its own card does not belong to, and a word that is nobody's past
        # form is still "not a card in the unit".
        IRREGULAR_PAST = {
            'be': 'was', 'become': 'became', 'begin': 'began', 'break': 'broke', 'bring': 'brought',
            'build': 'built', 'buy': 'bought', 'catch': 'caught', 'choose': 'chose', 'come': 'came',
            'cost': 'cost', 'cut': 'cut', 'do': 'did', 'drink': 'drank', 'drive': 'drove',
            'eat': 'ate', 'fall': 'fell', 'feel': 'felt', 'find': 'found', 'fly': 'flew',
            'forget': 'forgot', 'get': 'got', 'give': 'gave', 'go': 'went', 'grow': 'grew',
            'have': 'had', 'hear': 'heard', 'hold': 'held', 'keep': 'kept', 'know': 'knew',
            'leave': 'left', 'lend': 'lent', 'lose': 'lost', 'make': 'made', 'mean': 'meant',
            'meet': 'met', 'pay': 'paid', 'put': 'put', 'read': 'read', 'ride': 'rode',
            'ring': 'rang', 'run': 'ran', 'say': 'said', 'see': 'saw', 'sell': 'sold',
            'send': 'sent', 'sit': 'sat', 'sleep': 'slept', 'speak': 'spoke', 'spend': 'spent',
            'stand': 'stood', 'steal': 'stole', 'swim': 'swam', 'take': 'took', 'teach': 'taught',
            'tell': 'told', 'think': 'thought', 'understand': 'understood', 'wake': 'woke',
            'wear': 'wore', 'win': 'won', 'write': 'wrote',
        }
        past_of = {past: base for base, past in IRREGULAR_PAST.items()}

        def lookup(key):
            # The past form of a card in this unit lands in that card's own section.
            if key not in section and key in past_of and past_of[key] in section:
                return section[past_of[key]]
            # A key may be an inflected form of its card: bolsters for bolster,
            # phased out for phase out.
            if key in section:
                return section[key]
            # A card plus a real inflection, and nothing else. This used to accept any key that
            # started with a card or any card that started with the key, which let a misspelled
            # key through - "writed" passed because it starts with write - and a misspelled key is
            # exactly the error a learner is told they are wrong about. The allowance is the
            # regular endings on the card and on the last word of a two-word card (phased out for
            # phase out), plus the irregular past table below.
            for word, sec in section.items():
                head, _, tail = word.rpartition(' ')
                if not head:
                    if key in (word + 's', word + 'es', word + 'ed', word + 'd', word + 'ing'):
                        return sec
                else:
                    for end in ('s', 'es', 'ed', 'd', 'ing'):
                        if key == head + ' ' + tail + end:
                            return sec
            return None
        word_items = [e for e in exam if e.get('kind') == 'word']
        seen = {}
        for e in word_items:
            key = (e['options'][e['answer']] or '').strip().lower()
            sec = lookup(key)
            if sec is None:
                bad.append((unit, 'key %r is not a card in the unit' % key))
                continue
            seen.setdefault(sec, []).append(key)
        # The rule: every section is represented, and no section carries more than
        # its share. "Exactly one per section" is only satisfiable by a paper with
        # as many word items as the unit has sections, which was true of C1 and of
        # nothing else - A1 asks six items over two sections. The fault the rule
        # was written for, a paper drawn from some sections and not others, still
        # fails: a section with no item is a finding, and a section over its share
        # is a finding.
        secs = sorted({s for s in section.values() if s})
        cap = int(math.ceil(float(len(word_items)) / len(secs))) if secs else 0
        for sec in secs:
            n = len(seen.get(sec, []))
            if n == 0:
                bad.append((unit, '%s has no word item at all' % sec))
            elif n > cap:
                bad.append((unit, '%s has %d word item(s), more than its share of %d: %s'
                            % (sec, n, cap, ', '.join(seen.get(sec, [])))))
    print('exam_section_test: %d unit(s) checked across every level' % len(units))
    # The allowance is per unit and written down in docs/c1/c1-gate-backlog.md.
    # Units 1 to 12 are the ones the one-per-section pass has not reached yet; a
    # listed unit may not go over its number, and a unit that is not listed has no
    # allowance at all, so unit 13 onward is enforced from its first commit.
    ALLOWANCE = allowance()
    counts = {}
    for unit, why in bad:
        counts[unit] = counts.get(unit, 0) + 1
    for unit in sorted(counts):
        if unit in ALLOWANCE:
            print('  known %s: %d of %d allowed' % (unit, counts[unit], ALLOWANCE[unit]))
    over = [(u, c, ALLOWANCE.get(u, 0)) for u, c in counts.items() if c > ALLOWANCE.get(u, 0)]
    under = [(u, c, ALLOWANCE[u]) for u, c in counts.items() if u in ALLOWANCE and c < ALLOWANCE[u]]
    for u, c, a in under:
        print('  %s: %d finding(s) but the backlog allows %d; lower or remove the row' % (u, c, a))
    if under:
        return 1
    for unit, why in bad:
        if unit in counts and counts[unit] <= ALLOWANCE.get(unit, 0):
            continue
        print('  %s: %s' % (unit, why))
    if over:
        print('FAIL: %d unit(s) with more section findings than the backlog allows' % len(over))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
