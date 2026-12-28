#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Print one B1 unit as a review packet: its cards by section, its grammar boxes,
its phrases, its three texts and its exam with the key and the reason.

B1 keeps its material the way A2 does: per-unit files (b1u1.ts for the cards, the
unit and its phrases; b1u1grammar.ts for the points; b1u1dialogues.ts for the
texts; b1u1exam.ts for the paper). This is A2's builder with B1's file names, so
the two levels' packets cannot drift apart in shape.

    python3 scripts/build_b1_packet.py 1        one unit
    python3 scripts/build_b1_packet.py 1 8      a range
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(path, name=None):
    """Decode the exported array or object from a data file.

    The first '[' in a card file is the one in the type annotation `any[]`, so the
    decode starts at the assignment, not at the first bracket.
    """
    s = io.open(path, encoding='utf-8').read()
    if name:
        s = s[s.index(name):]
    i = s.index('= [') + 2 if '= [' in s else s.index('= {') + 2
    return json.JSONDecoder().raw_decode(s[i:])[0]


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


def unit_meta(path, uid):
    """The unit's own title and goal.

    The unit object is not JSON: its vocab_ids and sections are built with
    expressions over the card array (`B1U1.map((w) => w.id)`), so it cannot be
    decoded. The three strings the packet prints are plain, so they are read as
    strings and the sections are grouped from the cards themselves.
    """
    s = io.open(path, encoding='utf-8').read()
    k = s.index('export const ' + uid + '_UNIT')
    block = s[k:s.index('\n};', k)]
    out = {}
    for field in ('title_ar', 'title_en', 'goal_ar'):
        m = re.search(r'"%s":\s*"([^"]*)"' % field, block)
        out[field] = m.group(1) if m else ''
    return out


def sections_of(cards):
    """The unit's sections in the order the cards teach them, each with its label."""
    out = []
    for c in cards:
        sid = c.get('section')
        if not sid:
            continue
        hit = next((x for x in out if x[0] == sid), None)
        if hit is None:
            out.append([sid, c.get('group') or '', []])
            hit = out[-1]
        hit[2].append(c['id'])
    return [{'id': a, 'title_ar': b, 'vocab_ids': c} for a, b, c in out]


def unit_lines(n):
    uid = 'B1U%d' % n
    tag = 'b1u%d' % n
    cards_path = os.path.join(DATA, tag + '.ts')
    if not os.path.exists(cards_path):
        return []
    cards = load(cards_path, 'export const ' + uid.upper() + ':')
    unit = unit_meta(cards_path, uid)
    phrases = load(cards_path, 'export const ' + uid + '_PATTERNS')

    grammar_path = os.path.join(DATA, tag + 'grammar.ts')
    grammar = load(grammar_path, 'export const ' + uid + '_GRAMMAR') if os.path.exists(grammar_path) else []
    dialogues_path = os.path.join(DATA, tag + 'dialogues.ts')
    dialogues = load(dialogues_path, 'export const ' + uid + '_DIALOGUES') if os.path.exists(dialogues_path) else (
        load(grammar_path, 'export const ' + uid + '_DIALOGUES') if os.path.exists(grammar_path) else [])
    exam_path = os.path.join(DATA, tag + 'exam.ts')
    exam = load(exam_path) if os.path.exists(exam_path) else []

    out = ['', '=' * 78, 'UNIT %s  %s' % (uid, unit.get('title_ar', '')),
           '        %s' % unit.get('title_en', ''),
           'theme ar: %s' % (unit.get('goal_ar') or ''), '']

    for sec in sections_of(cards):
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

    if grammar:
        out.append('-- grammar (%d points)' % len(grammar))
        for g in grammar:
            out.append('%s  %s  %s' % (g['id'], g.get('title_ar', ''), g.get('title_en', '')))
            out.append('    rule: %s' % (g.get('rule_ar') or '').replace('\n', ' / '))
            out.append('    example: %s' % (g.get('example') or ''))
        out.append('')

    if phrases:
        out.append('-- phrases (%d)' % len(phrases))
        for p in phrases:
            out.append('%s  %s' % (p.get('en', ''), p.get('ar', '')))
        out.append('')

    texts = unit_texts().get(uid, [])
    by_id = {d['id']: d for d in dialogues}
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

    out.append('-- exam (%d items)' % len(exam))
    for i, e in enumerate(exam, 1):
        out.append('    %d. [%s] %s' % (i, e['kind'], e.get('prompt') or e.get('q') or ''))
        for j, o in enumerate(e['options']):
            out.append('       %s %s' % ('*' if j == e['answer'] else ' ', o))
        out.append('       why: %s' % (e.get('why') or ''))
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
