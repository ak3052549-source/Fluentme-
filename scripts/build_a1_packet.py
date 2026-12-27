#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Print one A1 unit as a review packet: its cards, its grammar boxes, its
phrases, its dialogues and its exam with the key and the reason.

A1 is the level every new learner opens, so it gets the same printed review B2
and C1 have rather than an exemption. Its data lives in a different place from
the other levels - one core.ts holds every A1 unit's grammar, phrases and
dialogues, and only the cards are per unit - so this reads core.ts rather than
the per-unit files the other builders read.

    python3 scripts/build_a1_packet.py 1        one unit
    python3 scripts/build_a1_packet.py 1 9      a range
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(path):
    s = io.open(path, encoding='utf-8').read()
    # The first '[' in a card file is the one in the type annotation `any[]`, so
    # decoding from it returns an empty list and the packet prints a unit with no
    # cards at all. Start at the assignment instead.
    i = s.index('= [') + 2 if '= [' in s else s.index('= {') + 2
    return json.JSONDecoder().raw_decode(s[i:])[0]


def core():
    s = io.open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read()
    i = s.index('export const CORE')
    i = s.index('{', i)
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0:
                break
    return json.loads(s[i:j + 1])


def unit_texts():
    """The unit's texts in the order its step list numbers them."""
    pm = io.open(os.path.join(ROOT, 'src', 'pathmap.ts'), encoding='utf-8').read()
    m = re.search(r'UNIT_TEXTS[^{]*\{(.*?)\n\}', pm, re.S)
    out = {}
    if not m:
        return out
    for row in re.finditer(r'\b([A-C]?\d?U\d+):\s*\[([^\]]*)\]', m.group(1)):
        out[row.group(1)] = re.findall(r"'(D\d+)'", row.group(2))
    return out


def unit_lines(n):
    C = core()
    uid = 'U%d' % n
    tag = 'u%d' % n
    cards_path = os.path.join(DATA, tag + '.ts')
    cards = load(cards_path) if os.path.exists(cards_path) else []
    unit = next((u for u in C.get('units', []) if u.get('id') == uid), {})
    exam_path = os.path.join(DATA, tag + 'exam.ts')
    exam = load(exam_path) if os.path.exists(exam_path) else []

    out = ['', '=' * 78, 'UNIT %s  %s' % (uid, unit.get('title_ar', '')),
           '        %s' % unit.get('title_en', ''),
           'theme ar: %s' % unit.get('goal_ar', ''), '']

    # Cards, grouped by the unit's own sections, in the order the sections are taught.
    for sec in unit.get('sections', []):
        ids = sec.get('vocab_ids', [])
        out.append('-- section %s  %s  (%d cards)' % (sec.get('id'), sec.get('title_ar', ''), len(ids)))
        for cid in ids:
            c = next((x for x in cards if x['id'] == cid), None)
            if not c:
                continue
            out.append('%s  %s  [%s]  %s' % (c['id'], c['en'], c.get('pos', ''), c.get('ar', '')))
            out.append('    example: %s' % c.get('ex_en', ''))
            out.append('    ar: %s' % c.get('ex_ar', ''))
        out.append('')

    # Grammar boxes that belong to this unit.
    grammar = [g for g in C.get('grammar', []) if g.get('unit') == uid]
    if grammar:
        out.append('-- grammar (%d points)' % len(grammar))
        for g in grammar:
            out.append('%s  %s  %s' % (g['id'], g.get('title_ar', ''), g.get('title_en', '')))
            out.append('    rule: %s' % g.get('rule_ar', ''))
            out.append('    example: %s' % g.get('example', ''))
        out.append('')

    # The phrases the unit teaches as phrases.
    phrases = [p for p in C.get('phrases', []) if p.get('unit') == uid]
    if phrases:
        out.append('-- phrases (%d)' % len(phrases))
        for p in phrases:
            out.append('%s  %s' % (p.get('en', ''), p.get('ar', '')))
        out.append('')

    # Dialogues, numbered the way the unit's step list numbers them.
    texts = unit_texts().get(uid, [])
    by_id = {d['id']: d for d in C.get('dialogues', [])}
    if texts:
        out.append('-- dialogues (%d)' % len(texts))
        for i, did in enumerate(texts, 1):
            d = by_id.get(did)
            if not d:
                continue
            out.append('استماع %d  %s  %s' % (i, did, d.get('title_ar', '')))
            for ln in d.get('lines', []):
                out.append('    %s %s' % (ln.get('who', ''), ln.get('en', '')))
                out.append('       %s' % ln.get('ar', ''))
        out.append('')

    # The exam, one numbered line per item, with its options and its reason.
    out.append('-- exam (%d items)' % len(exam))
    for i, e in enumerate(exam, 1):
        out.append('    %d. [%s] %s' % (i, e['kind'], e.get('prompt') or e.get('q') or ''))
        for j, o in enumerate(e['options']):
            out.append('       %s %s' % ('*' if j == e['answer'] else ' ', o))
        out.append('       why: %s' % e.get('why', ''))
    out.append('')
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('-')]
    start = int(args[0]) if args else 1
    end = int(args[1]) if len(args) > 1 else start
    for n in range(start, end + 1):
        for line in unit_lines(n):
            print(line)
    return 0


if __name__ == '__main__':
    sys.exit(main())
