#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Pattern items whose sentence uses the card's phrasal verb differently from the card.

Two items got in one pass apart by using the verb in a way the card's own example
never does: "walk out on" (the card says walked out, no on) and "start up with" (the
card's own example said the same, which is how the pair stayed wrong together). The
rule is that a pattern item may only test the complement the card teaches.

This prints every pattern item whose key sentence puts a preposition straight after
the verb where the card's example puts a different word or nothing. It is a reading
list, not a gate: a card may legitimately have two complements, and only a reader can
say which one the card is teaching.

    python3 scripts/pattern_complement_sweep.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
PREP = set('with on to for at into of from about by in up down out off over through'.split())


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def after(text, verb):
    """The word that follows the verb in the text, lowercased, or ''."""
    words = re.findall(r"[A-Za-z']+", (text or '').lower())
    v = re.findall(r"[A-Za-z']+", verb.lower())
    for i in range(len(words) - len(v) + 1):
        if words[i:i+len(v)] == v:
            return words[i+len(v)] if i+len(v) < len(words) else ''
    return ''


def main():
    rows = []
    for n in range(1, 41):
        cards = {c['en']: c for c in payload(os.path.join(DATA, 'b2u%d.ts' % n))}
        for i, it in enumerate(payload(os.path.join(DATA, 'b2u%dexam.ts' % n)), 1):
            if it.get('kind') != 'pattern' or not it.get('target'):
                continue
            card = cards.get(it['target'])
            if not card:
                continue
            key = it['options'][it['answer']]
            a_item, a_card = after(key, it['target']), after(card.get('ex_en', ''), it['target'])
            if a_item in PREP and a_item != a_card:
                rows.append(('B2U%d' % n, i, it['target'], a_card or '(nothing)', a_item, key))
    if not rows:
        print('pattern_complement_sweep: no pattern item uses a complement its card does not')
        return 0
    print('pattern_complement_sweep: %d item(s) to read' % len(rows))
    for unit, i, verb, card_after, item_after, key in rows:
        print('  %s item %d: %s | card: %s | item: %s | %s' % (unit, i, verb, card_after, item_after, key))
    return 0


if __name__ == '__main__':
    sys.exit(main())
