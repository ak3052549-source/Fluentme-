#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Word-order items whose sentence ends in two phrases that can swap.

The adverb scan (order_alt_scan.py) only knows single words. A sentence can also be marked wrong by
swapping its last two phrases - «went at auction for almost nothing» against «went for almost nothing at
auction» - and no field on the entry can express that: ex_en_float declares one word and its slots.

So this lists the candidates: a sentence whose last two phrases are each introduced by a preposition, or
each a bare time or place expression, with the swapped order printed beside the authored one. It does not
decide which swaps are genuine. Two trailing adverbials usually do swap, and the ones that do not are
mostly where one phrase is fixed to the verb ("put up with it for years"), so this is a list to read.

Run: python3 scripts/phrase_order_scan.py [--list]
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')

PREPS = set('''at in on for with by from to of about into over under after before during since until
through across against among around behind beside between beyond near off onto out outside past per
toward towards under upon within without'''.split())

# A bare time or place expression the sentence can end with: "last night", "every morning", "this week".
TIMEY = re.compile(r'^(last|next|this|that|every|each|one|some)\s+\w+$|^(today|tomorrow|yesterday|tonight|now|then|soon|later|recently|abroad|home|upstairs|downstairs|outside|inside)$', re.I)


def entries():
    for name in sorted(os.listdir(DATA)):
        if not name.endswith('.ts') or name.startswith('level') or name.startswith('index'):
            continue
        path = os.path.join(DATA, name)
        text = io.open(path, encoding='utf-8').read()
        start = text.find('[')
        if start < 0:
            continue
        depth = 0
        for i in range(start, len(text)):
            if text[i] == '[':
                depth += 1
            elif text[i] == ']':
                depth -= 1
                if depth == 0:
                    blob = text[start:i + 1]
                    break
        else:
            continue
        try:
            rows = json.loads(blob)
        except Exception:
            continue
        for e in rows:
            if isinstance(e, dict) and e.get('ex_en'):
                yield e


PRONOUN = set('it them him her us me you this that these those there here'.split())
CONJ = set('and but or because which who that while when although though if so yet'.split())


def prep_at(toks, i):
    return toks[i].lower().strip(',.;:?!') in PREPS


def main_candidates(toks):
    """The two trailing phrases and where each begins, or None.

    Only the end of the sentence is considered, and only when the two phrases are adjacent and nothing
    between them is a conjunction: «gave ground on the date and stood on the cause» is two clauses and
    swapping its phrases produces nonsense, which is most of what a looser rule produced.
    """
    body = toks[:]
    punct = ''
    if body and body[-1][-1] in '.,;:?!':
        punct = body[-1][-1]
        body[-1] = body[-1][:-1]
    preps = [i for i in range(len(body)) if prep_at(body, i)]
    if len(preps) < 2:
        return None
    p2 = preps[-1]
    p1 = preps[-2]
    if p2 - p1 < 2 or p2 - p1 > 4 or len(body) - p2 > 4:
        return None
    if any(t.lower() in CONJ for t in body[p1:]):
        return None
    # A comma inside the tail usually separates a tag or an aside, and the swap then moves the comma
    # with the words, which is not the same sentence any more.
    if any(t.endswith(',') for t in body[p1:]):
        return None
    # «with the figure in it» is one phrase whose last word is a preposition: a phrase that starts with a
    # pronoun is the complement of the one before it, not a second phrase that can move.
    if len(body) - p2 < 2 or body[p2 + 1].lower().strip(',.') in PRONOUN:
        return None
    return p1, p2, punct


def main():
    listing = '--list' in sys.argv
    rows = []
    read = 0
    for e in entries():
        read += 1
        toks = e['ex_en'].split()
        if len(toks) < 6:
            continue
        found = main_candidates(toks)
        if not found:
            continue
        p1, p2, punct = found
        body = toks[:]
        if punct:
            body[-1] = body[-1][:-1]
        first, second = body[p1:p2], body[p2:]
        swapped = ' '.join(body[:p1] + second + first) + punct
        accepted = {e['ex_en']} | set(e.get('ex_en_alt') or [])
        if swapped in accepted:
            continue
        rows.append((e.get('unit') or '', e['id'], e['ex_en'], swapped))
    if listing:
        for unit, eid, sent, swapped in sorted(rows):
            print('  %s %s: «%s»  ->  «%s»' % (unit, eid, sent, swapped))
    print('phrase_order_scan: %d word entries read, %d sentence(s) end in two phrases whose swap the '
          'entry does not accept. Each is a candidate to read, not a defect.' % (read, len(rows)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
