#!/usr/bin/env python3
"""A unit's listening clips must be about the unit they sit in.

The fault this exists for: a unit carried a clip that taught nothing it teaches.
The parcel row sat in U1, the gym row in U3 and the barber row in U6 - the
learner heard a conversation about a trade the unit never covered, then answered
an exam item about it. Every count passed: the unit had its clips, each clip had
its audio, each exam had its listening items.

What "belongs" means here, stated once so the judgement can be checked rather
than only the result:

    A clip belongs to a unit when it carries at least one of that unit's cards -
    the card's headword, in any form `word_forms.shows_en` accepts, spoken
    somewhere in the clip's own lines. Cards are the unit's claim on a text: the
    unit says "these words are taught here", and the clip that says them back is
    the one that belongs.

That test is deliberately narrow. A clip can fit a unit's situation and share no
card with it - a checkout clip in a food unit is numbers and bags, not bread -
so a zero is a question, not a verdict, and every zero in the A1 path is judged
one by one in docs/a1-listen-pass.tsv with the reason it stays. This test holds
that list still: a new zero fails, a listed zero that gains a card fails as a
stale baseline, and the counts are printed so a parse that read nothing cannot
pass.

    python3 tests/listen_place_test.py            # gate mode, against the baseline
    python3 tests/listen_place_test.py --strict   # every clip must carry a card
    python3 tests/listen_place_test.py --list     # print every row and its count
"""
import argparse
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BASELINE = os.path.join(ROOT, 'docs', 'a1-listen-pass.tsv')
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, os.path.join(ROOT, 'tests'))

from word_forms import shows_en  # noqa: E402
import card_coverage as C  # noqa: E402


def core_texts_by_id():
    """Every dialogue in CORE, flattened to its English lines, keyed by id."""
    raw = open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read()
    core = json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0]
    found = {}

    def strings(node, out):
        if isinstance(node, dict):
            for key, value in node.items():
                if key in ('ar', 'title_ar', 'scene_ar'):
                    continue
                strings(value, out)
        elif isinstance(node, list):
            for value in node:
                strings(value, out)
        elif isinstance(node, str):
            out.append(node)
        return out

    def walk(node):
        if isinstance(node, dict):
            if 'id' in node and 'lines' in node:
                found[node['id']] = ' '.join(strings(node['lines'], []))
            for value in node.values():
                walk(value)
        elif isinstance(node, list):
            for value in node:
                walk(value)

    walk(core)
    return found


def exam_listen_rows(unit):
    """The listening items a unit's exam shows, as (listenIndex, prompt)."""
    path = os.path.join(DATA, unit.lower() + 'exam.ts')
    if not os.path.exists(path):
        return []
    text = open(path, encoding='utf-8').read()
    rows = []
    for m in re.finditer(r'"kind":\s*"listen"(.*?)\n    \}', text, re.S):
        obj = m.group(0)
        idx = re.search(r'"listenIndex":\s*(\d+)', obj)
        prompt = re.search(r'"prompt":\s*"([^"]*)"', obj)
        rows.append((int(idx.group(1)) if idx else None, prompt.group(1) if prompt else ''))
    return rows


def baseline():
    out = {}
    if not os.path.exists(BASELINE):
        return out
    for line in open(BASELINE, encoding='utf-8').read().splitlines():
        if not line.strip() or line.startswith('#') or line.startswith('unit\t'):
            continue
        cells = line.split('\t')
        out[(cells[0], cells[1])] = cells[4] if len(cells) > 4 else ''
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--strict', action='store_true')
    ap.add_argument('--list', action='store_true')
    args = ap.parse_args()

    units = C.pathmap_texts()
    a1 = ['U%d' % i for i in range(1, 10)]
    missing_units = [u for u in a1 if u not in units]
    if missing_units:
        print('FAIL: pathmap has no listening list for %s' % missing_units)
        return 1

    texts = core_texts_by_id()
    clips = [(u, c) for u in a1 for c in units[u]]
    if not clips:
        print('FAIL: read 0 clips - the parse returned nothing')
        return 1
    no_text = [(u, c) for u, c in clips if c not in texts]
    if no_text:
        print('FAIL: clips with no dialogue in CORE: %s' % no_text)
        return 1

    cards = {u: C.load_ts(os.path.join(DATA, u.lower() + '.ts')) for u in a1}
    empty = [u for u in a1 if not cards[u]]
    if empty:
        print('FAIL: read 0 cards for %s' % empty)
        return 1

    rows_read = 0
    for u in a1:
        rows = exam_listen_rows(u)
        rows_read += len(rows)
        for idx, _ in rows:
            if idx is None or idx > len(units[u]):
                print('FAIL: %s asks for listening item %s but carries %d clips'
                      % (u, idx, len(units[u])))
                return 1

    zero = []
    for u in a1:
        for i, clip in enumerate(units[u], start=1):
            text = texts[clip]
            own = [c['en'] for c in cards[u] if shows_en(text, c['en'])]
            if args.list:
                print('%-3s %-4s listen %-2d own cards %2d  %s'
                      % (u, clip, i, len(own), ', '.join(own[:4])))
            if not own:
                zero.append((u, clip))

    print('read %d units, %d clips, %d cards, %d exam listening rows; %d clips carry none of their unit\'s cards'
          % (len(a1), len(clips), sum(len(v) for v in cards.values()), rows_read, len(zero)))

    known = baseline()
    if args.strict:
        if zero:
            print('FAIL: %d clip(s) carry none of their unit\'s cards: %s' % (len(zero), zero))
            return 1
        print('ok: every clip carries at least one of its unit\'s cards')
        return 0

    new = [z for z in zero if z not in known]
    stale = [k for k in known if k not in zero]
    if new:
        for u, clip in new:
            others = []
            for v in a1:
                if v == u:
                    continue
                n = sum(1 for c in cards[v] if shows_en(texts[clip], c['en']))
                if n:
                    others.append('%s(%d)' % (v, n))
            others.sort(key=lambda s: -int(s.split('(')[1].rstrip(')')))
            print('FAIL: %s clip %s carries none of its unit\'s cards and is not in the baseline.'
                  ' Other units that would take it: %s'
                  % (u, clip, ', '.join(others) or 'none'))
        return 1
    if stale:
        print('FAIL: baseline lists clips that now carry a card, so the list is stale: %s' % stale)
        return 1
    print('ok: the %d clip(s) with no card of their own unit are exactly the ones judged in docs/a1-listen-pass.tsv'
          % len(zero))
    return 0


if __name__ == '__main__':
    sys.exit(main())
