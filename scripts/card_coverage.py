#!/usr/bin/env python3
"""Where a unit's cards are met again, beyond the card's own example.

A card that appears nowhere in its unit except its own drill line is met once and
never again: no script uses it, no pattern box shows it, no other card's example
carries it. This counts those, per unit and across every shipped unit.

    python3 scripts/card_coverage.py            # every unit, summary + drill-only cards
    python3 scripts/card_coverage.py b2u34      # one unit, with where each card is met
"""
import json
import re
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
sys.path.insert(0, os.path.join(ROOT, 'tests'))

from word_forms import shows_en  # noqa: E402


def load_ts(path):
    text = open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(text[text.index('= ') + 2:])[0]


def maybe(path):
    return load_ts(path) if os.path.exists(path) else None


def exports(path):
    """Every top-level `export const X = <json>` in a data file, by name."""
    out = {}
    if not os.path.exists(path):
        return out
    text = open(path, encoding='utf-8').read()
    dec = json.JSONDecoder()
    pos = 0
    while True:
        i = text.find('export const ', pos)
        if i < 0:
            return out
        j = text.find('=', i)
        k = text.find(';', j)
        name = text[i + len('export const '):j].strip()
        try:
            out[name] = dec.raw_decode(text[j + 1:k])[0]
        except ValueError:
            pass
        pos = k + 1


def strings_in(path):
    """Every double-quoted string in a data file, whatever its key.

    The files are TypeScript and not all of them parse as JSON, so the coverage
    question - does this word appear anywhere else in the unit - is answered from
    the literals rather than from a parsed structure. Arabic literals cannot
    match an English headword, so nothing needs filtering by key.
    """
    if not os.path.exists(path):
        return []
    text = open(path, encoding='utf-8').read()
    return re.findall(r'"((?:[^"\\]|\\.)*)"', text)


def other_texts(unit):
    """Everything in the unit that could carry a card, with a label per source."""
    texts = []
    for suffix, label in (('grammar.ts', 'grammar'), ('dialogues.ts', 'script'),
                          ('exam.ts', 'exam')):
        for value in strings_in(os.path.join(DATA, unit + suffix)):
            texts.append((label, value))
    texts.extend(core_texts(unit))
    return texts


def core_texts(unit):
    """The A1 units keep their scripts and grammar in one CORE object.

    Their dialogues carry a `unit` field, so only the ones this unit owns count:
    a word met in another unit's script is not met again in this one.
    """
    path = os.path.join(DATA, 'core.ts')
    if not os.path.exists(path) or not re.fullmatch(r'u\d+', unit):
        return []
    core = load_ts(path)
    label = 'U' + unit[1:]
    found = []

    def walk(node):
        if isinstance(node, dict):
            if node.get('unit') == label:
                stack = [node]
                while stack:
                    cur = stack.pop()
                    if isinstance(cur, dict):
                        stack.extend(cur.values())
                    elif isinstance(cur, list):
                        stack.extend(cur)
                    elif isinstance(cur, str):
                        found.append(cur)
                return
            for value in node.values():
                walk(value)
        elif isinstance(node, list):
            for value in node:
                walk(value)

    walk(core)
    return [('script', text) for text in found]


def homes(unit):
    """Only the three places a card is met in context, not the drill in disguise.

    The level's rule: a card is met again in the unit's dialogue lines, in its
    pattern-box examples, or in its grammar examples. An exam item and another
    card's example are the drill again in a different shape, so they do not count
    here. This is the one definition; `tests/card_context_test.py` imports it, so
    the worklist and the gate cannot measure different things.
    """
    out = []
    for label, text in other_texts(unit):
        if label.startswith('script') or label == 'grammar' or 'pattern' in label:
            out.append((label, text))
    for name, value in exports(os.path.join(DATA, unit + '.ts')).items():
        if isinstance(value, list) and value and isinstance(value[0], dict) and 'examples' in value[0]:
            for box in value:
                for ex in box.get('examples') or []:
                    out.append(('pattern box', ex.get('en', '')))
    return out


def coverage(unit):
    cards = load_ts(os.path.join(DATA, unit + '.ts'))
    texts = homes(unit)
    rows = []
    for card in cards:
        word = card['en']
        where = []
        for label, text in texts:
            if text and shows_en(text, word):
                where.append(label)
        for other in cards:
            if other['id'] == card['id']:
                continue
            if other.get('ex_en') and shows_en(other['ex_en'], word):
                where.append("example of %s" % other['en'])
        rows.append({'id': card['id'], 'en': word, 'where': sorted(set(where))})
    return rows


def units():
    out = []
    for name in sorted(os.listdir(DATA)):
        if not name.endswith('.ts'):
            continue
        stem = name[:-3]
        if stem in ('index', 'core', 'topics', 'returning', 'drill', 'placementReading',
                    'placementItems'):
            continue
        if stem.endswith('grammar') or stem.endswith('dialogues') or stem.endswith('exam'):
            continue
        out.append(stem)
    return out


def main(argv):
    if argv:
        for unit in argv:
            rows = coverage(unit)
            lonely = [r for r in rows if not r['where']]
            print('%s: %d cards, %d with no other home' % (unit, len(rows), len(lonely)))
            for r in rows:
                print('  %-14s %-22s %s' % (r['id'], r['en'], ', '.join(r['where']) or 'ONLY ITS OWN DRILL'))
        return 0
    total = lonely_total = 0
    per = []
    for unit in units():
        rows = coverage(unit)
        lonely = [r for r in rows if not r['where']]
        total += len(rows)
        lonely_total += len(lonely)
        per.append((unit, len(rows), lonely))
    for unit, n, lonely in per:
        if lonely:
            print('%-8s %3d cards, %2d with no other home: %s'
                  % (unit, n, len(lonely), ', '.join(r['en'] for r in lonely)))
    print('\n%d units, %d cards, %d meet the learner only in their own drill'
          % (len(per), total, lonely_total))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
