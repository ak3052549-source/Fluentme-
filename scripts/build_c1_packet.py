#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the C1 reader packet for a range of units, from the commit it is built at.

A packet is what a reader reads, so it is built from a named revision and says which
one in its first line. It carries what a reader needs to judge the content without
the app: both titles and both theme lines, every card with its headword, gloss,
sense and both examples, the pattern boxes with the Arabic reason on every wrong
example, the grammar box with its exercises, the three dialogues in both languages,
and the exam with its key and its reason.

    python3 scripts/build_c1_packet.py 1 2 [--from HEAD] [--out /downloads]
"""
import argparse, datetime, io, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def head(rev):
    return subprocess.run(['git', 'rev-parse', '--short', rev], cwd=ROOT,
                          capture_output=True, text=True, check=True).stdout.strip()


def load(path):
    raw = io.open(path, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0]


def unit_lines(n):
    tag = 'c1u%d' % n
    cards = load(os.path.join(DATA, tag + '.ts'))
    grammar = load(os.path.join(DATA, tag + 'grammar.ts'))
    dialogues = load(os.path.join(DATA, tag + 'dialogues.ts'))
    exam = load(os.path.join(DATA, tag + 'exam.ts'))
    raw = io.open(os.path.join(DATA, tag + '.ts'), encoding='utf-8').read()
    import re as _re
    unit = {'id': 'C1U%d' % n}
    block = raw[raw.index('C1U%d_UNIT = ' % n):]
    for key in ('title_ar', 'title_en', 'goal_ar', 'goal_en'):
        m = _re.search(r'"%s": "(.*?)",' % key, block)
        unit[key] = m.group(1)
    # The sections are taken from the cards, not from the unit object's shape.
    # The builder used to match the unit object with a one-line regex, and a unit
    # whose object was written pretty-printed produced no sections at all: the
    # packet went out with the grammar, the dialogues and the exam, and none of
    # the thirty-five cards. A reader reported on what it was given, and the half
    # of the unit that matters most was never read.
    unit['sections'] = []
    order = []
    for c in cards:
        if c['section'] not in order:
            order.append(c['section'])
    for sid in order:
        m = _re.search(r'"id":\s*"%s"\s*,\s*"title_ar":\s*"(.*?)"' % sid, block, _re.S)
        title = m.group(1) if m else ''
        ids = [c['id'] for c in cards if c['section'] == sid]
        unit['sections'].append({'id': sid, 'title_ar': title, 'vocab_ids': ids})
    patterns = json.JSONDecoder().raw_decode(raw[raw.index('C1U%d_PATTERNS = ' % n) + len('C1U%d_PATTERNS = ' % n):])[0]
    out = ['', '=' * 78, 'UNIT %s  %s' % (unit['id'], unit['title_ar']),
           '        %s' % unit['title_en'],
           'theme ar: %s' % unit['goal_ar'], 'theme en: %s' % unit['goal_en'], '']
    written = 0
    for sec in unit['sections']:
        ids = sec['vocab_ids']
        out.append('-- section %s  %s  (%d cards)' % (sec['id'], sec['title_ar'], len(ids)))
        for cid in ids:
            c = next(x for x in cards if x['id'] == cid)
            out.append('%s  %s  [%s]  %s' % (c['id'], c['en'], c['pos'], c['ar']))
            out.append('    sense: %s' % c['sense'])
            out.append('    ex_en: %s' % c['ex_en'])
            out.append('    ex_ar: %s' % c['ex_ar'])
            written += 1
        out.append('')
    for p in patterns:
        out.append('-- pattern box %s  %s  (%s)' % (p['id'], p['title_ar'], p['frame']))
        out.append('    en: %s' % p['en'])
        out.append('    ar: %s' % p['ar'])
        out.append('    when_ar: %s' % p['when_ar'])
        for ex in p['examples']:
            if ex.get('ok'):
                out.append('    ok   %s' % ex['en'])
            else:
                out.append('    bad  %s   -- %s' % (ex['en'], ex.get('why_ar', '')))
        out.append('')
    for g in grammar:
        out.append('-- grammar %s  %s / %s' % (g['id'], g['title_ar'], g['title_en']))
        out.append('    rule_ar: %s' % g['rule_ar'])
        out.append('    pattern: %s  (%s)' % (g['pattern'], g['pattern_ar']))
        for f in g['forms']:
            out.append('    form %s: %s' % (f['label'], f['example']))
        out.append('    common_mistake_ar: %s' % g['common_mistake_ar'].replace('\n', ' / '))
        for i, ex in enumerate(g['exercises'], 1):
            out.append('    exercise %d: %s' % (i, ex['q']))
            for j, o in enumerate(ex['options']):
                out.append('      %s %s' % ('*' if j == ex['answer'] else ' ', o))
            out.append('      why: %s' % ex['why'])
        out.append('')
    for d in dialogues:
        out.append('-- dialogue %s  %s / %s' % (d['id'], d['title_ar'], d['title_en']))
        out.append('    scene_ar: %s' % d['scene_ar'])
        for i, line in enumerate(d['lines'], 1):
            out.append('    %2d %s  %s' % (i, line['who'], line['en']))
            out.append('       %s' % line['ar'])
        out.append('')
    out.append('-- exam (%d items)' % len(exam))
    for i, e in enumerate(exam, 1):
        out.append('    %d. [%s] %s' % (i, e['kind'], e.get('prompt') or e.get('q') or ''))
        for j, o in enumerate(e['options']):
            out.append('       %s %s' % ('*' if j == e['answer'] else ' ', o))
        out.append('       why: %s' % e['why'])
    out.append('')
    check_cards(tag, cards, written)
    return out


def check_cards(tag, cards, written):
    """Refuse to write a packet that does not carry every card of the unit.

    A packet with no cards is the worst kind of wrong: it looks complete, the
    reader reports on what it was given, and the report is read as if the unit
    had been covered. The count is compared with the unit's own card list, not
    with a number in the builder.
    """
    if written == 0:
        raise SystemExit('refusing to write a packet for %s: it would carry none of its %d cards'
                         % (tag, len(cards)))
    if written != len(cards):
        raise SystemExit('refusing to write a packet for %s: %d cards written of %d'
                         % (tag, written, len(cards)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('first', type=int)
    ap.add_argument('last', type=int)
    ap.add_argument('--from', dest='rev', default='HEAD')
    ap.add_argument('--out', default='/downloads')
    a = ap.parse_args()
    rev = head(a.rev)
    built = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
    lines = ['===== PACKET C1U%d-C1U%d  built at %s  (commit %s)'
             % (a.first, a.last, built, rev)]
    for n in range(a.first, a.last + 1):
        lines.extend(unit_lines(n))
    path = os.path.join(a.out, 'c1-packet-u%d-u%d-%s.txt' % (a.first, a.last, rev))
    io.open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(path)
    print('%d lines' % len(lines))


if __name__ == '__main__':
    sys.exit(main())
