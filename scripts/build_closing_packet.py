#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build a closing packet: only what this round touched, with its neighbours.

The verification round rewrote lines after the last reader had seen the text, and
a change made after a read is the only place a new fault can live. A full packet
would bury that in a whole unit, so this one carries the changed lines alone, each
with the two or three lines around it, so a reader can judge whether the new line
answers the line before it and whether the facts hold inside the exchange.

For each unit:

  1. every changed dialogue line, marked, with the line before and after it, and
     the line it replaced
  2. every exam item whose prompt, options, key or why changed, marked with the
     part that changed, as it now stands
  3. every listening question whose quote changed
  4. the recordings re-cut in this range

A unit where only the audio changed gets one line saying so.

    python3 scripts/build_closing_packet.py c1u25 c1u27 ... [--base REV] [--out /downloads]
"""
import argparse
import io
import json
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(*args):
    return subprocess.run(['git'] + list(args), cwd=ROOT, capture_output=True,
                          text=True, check=True).stdout


def at(rev, path):
    try:
        return git('show', '%s:%s' % (rev, path))
    except subprocess.CalledProcessError:
        return None


def now(path):
    p = os.path.join(ROOT, path)
    return io.open(p, encoding='utf-8').read() if os.path.exists(p) else None


def arr_text(raw, name):
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def dialogues_of(raw, tag):
    name = 'export const %s_DIALOGUES = ' % tag.upper()
    return arr_text(raw, name) if raw and name in raw else []


def exam_of(raw, tag):
    name = 'export const %s_EXAM = ' % tag.upper()
    if not raw or name not in raw:
        return []
    return arr_text(raw, name)


def listening_entries(raw):
    out = {}
    if not raw:
        return out
    body = raw[raw.index('export const LISTEN_QUESTIONS'):]
    for did, block in re.findall(r'(?m)^\s{4}(D\d{3}): \[(.*?)^\s{4}\],', body, re.S):
        qs = []
        for q, opts, ans, why in re.findall(
                r"q: \"(.*?)\", options: \[(.*?)\], answer: (\d+), why: '(.*?)' \}",
                block, re.S):
            options = [o.strip().strip('"') for o in re.findall(r'"(?:[^"\\]|\\.)*"', opts)]
            qs.append({'q': q, 'options': options, 'answer': int(ans), 'why': why})
        out[did] = qs
    return out


def build(tag, base, out_dir):
    lines = []
    dlg_path = 'src/data/%sdialogues.ts' % tag
    ex_path = 'src/data/%sexam.ts' % tag
    new_dlg = dialogues_of(now(dlg_path), tag)
    old_dlg = {d['id']: d for d in dialogues_of(at(base, dlg_path), tag)}
    new_ex = exam_of(now(ex_path), tag)
    old_ex = exam_of(at(base, ex_path), tag)

    changed_lines, blocks = 0, []
    for d in new_dlg:
        old = old_dlg.get(d['id'])
        old_lines = old['lines'] if old else []
        for i, line in enumerate(d['lines']):
            prev = old_lines[i] if i < len(old_lines) else None
            if prev and prev.get('en') == line.get('en') and prev.get('ar') == line.get('ar'):
                continue
            changed_lines += 1
            lo, hi = max(0, i - 2), min(len(d['lines']), i + 3)
            block = ['', '%s  line %d of %d  %s' % (d['id'], i + 1, len(d['lines']), line['who'])]
            for j in range(lo, hi):
                mark = '>>>' if j == i else '   '
                l = d['lines'][j]
                block.append('%s %s:%d  %s' % (mark, d['id'], j + 1, l['who']))
                block.append('%s     EN  %s' % (mark, l['en']))
                block.append('%s     AR  %s' % (mark, l['ar']))
            if prev:
                block.append('   was EN  %s' % prev.get('en'))
                block.append('   was AR  %s' % prev.get('ar'))
            blocks.append('\n'.join(block))

    exam_blocks, changed_items = [], 0
    for idx, item in enumerate(new_ex):
        old = old_ex[idx] if idx < len(old_ex) else None

        def sig(it):
            return (it.get('prompt'), tuple(it.get('options') or []),
                    it.get('answer'), it.get('why'))
        if old is not None and sig(old) == sig(item):
            continue
        changed_items += 1
        parts = []
        if old:
            for field, label in (('prompt', 'prompt'), ('options', 'options'),
                                 ('answer', 'key'), ('why', 'why')):
                was, isnow = old.get(field), item.get(field)
                if isinstance(was, list):
                    was, isnow = tuple(was), tuple(isnow or [])
                if was != isnow:
                    parts.append(label)
        b = ['', '>>> item %d (%s), changed: %s' % (idx + 1, item.get('kind'),
                                                    ', '.join(parts) or 'position only')]
        b.append('  prompt  %s' % item.get('prompt'))
        for oi, o in enumerate(item.get('options') or []):
            b.append('    %s%s' % (o, '  <-- key' if oi == item.get('answer') else ''))
        b.append('  why     %s' % item.get('why'))
        exam_blocks.append('\n'.join(b))

    old_l = listening_entries(at(base, 'src/listening.ts'))
    new_l = listening_entries(now('src/listening.ts'))
    quote_blocks, changed_quotes = [], 0
    for d in new_dlg:
        did = d['id']
        olds = {q['q']: q for q in old_l.get(did, [])}
        for q in new_l.get(did, []):
            o = olds.get(q['q'])
            if o is not None and o.get('why') == q.get('why') and o.get('options') == q.get('options'):
                continue
            changed_quotes += 1
            b = ['', '>>> %s  %s' % (did, q['q'])]
            for oi, opt in enumerate(q.get('options') or []):
                b.append('    %s%s' % (opt, '  <-- key' if oi == q.get('answer') else ''))
            b.append('  now quotes  %s' % q.get('why'))
            if o:
                b.append('  quoted      %s' % o.get('why'))
            quote_blocks.append('\n'.join(b))

    card_path = 'src/data/%s.ts' % tag
    old_cards = {c['id']: c for c in arr_text(at(base, card_path) or '', '= [')
                 if isinstance(c, dict) and 'id' in c}
    new_cards = arr_text(now(card_path) or '', '= [')
    card_blocks = []
    for c in new_cards:
        o = old_cards.get(c['id'])
        if not o:
            continue
        diffs = [(f, o.get(f), c.get(f)) for f in ('ar', 'ex_ar', 'ex_en')
                 if o.get(f) != c.get(f)]
        if not diffs:
            continue
        b = ['', '>>> card %s  (%s)' % (c['id'], c.get('en'))]
        for f, was, isnow in diffs:
            b.append('    %s  now  %s' % (f, isnow))
            b.append('    %s  was  %s' % (f, was))
        card_blocks.append('\n'.join(b))

    touched = git('diff', '--name-only', '%s..HEAD' % base, '--', 'src/assets/listen').split()
    cut = sorted({os.path.basename(p).split('.')[0] for p in touched
                  if re.search(r'/D\d{3}\.mp3$', p)})
    unit_cut = [d for d in cut if d in {x['id'] for x in new_dlg}]

    title = 'CLOSING PACKET  %s' % tag.upper()
    lines.append(title)
    lines.append('=' * len(title))
    lines.append('')
    lines.append('What this round changed in this unit, against %s, with the lines around'
                 % base)
    lines.append('each change so a reader can judge whether the new line answers the line')
    lines.append('before it. >>> marks what is new. Every other line is context and is')
    lines.append('unchanged.')
    lines.append('')
    if not changed_lines and not changed_items and not changed_quotes and not card_blocks:
        if unit_cut:
            lines.append('Only the audio changed in this unit: %s re-cut, no line, item or'
                         % ', '.join(unit_cut))
            lines.append('quote touched. There is nothing here for a reader to read.')
        else:
            lines.append('Nothing in this unit changed in this round.')
    else:
        lines.append('%d dialogue line(s), %d exam item(s) and %d listening quote(s) changed.'
                     % (changed_lines, changed_items, changed_quotes))
        if changed_lines:
            lines.append('')
            lines.append('-' * 78)
            lines.append('DIALOGUE LINES THAT CHANGED, WITH THEIR NEIGHBOURS')
            lines.append('-' * 78)
            lines.extend(blocks)
        if exam_blocks:
            lines.append('')
            lines.append('-' * 78)
            lines.append('EXAM ITEMS THAT CHANGED')
            lines.append('-' * 78)
            lines.extend(exam_blocks)
        if card_blocks:
            lines.append('')
            lines.append('-' * 78)
            lines.append('CARDS WHOSE ARABIC CHANGED')
            lines.append('-' * 78)
            lines.extend(card_blocks)
        if quote_blocks:
            lines.append('')
            lines.append('-' * 78)
            lines.append('LISTENING QUESTIONS WHOSE QUOTE CHANGED')
            lines.append('-' * 78)
            lines.extend(quote_blocks)
        lines.append('')
        lines.append('-' * 78)
        lines.append('RECORDINGS')
        lines.append('-' * 78)
        if unit_cut:
            lines.append('%s re-cut in this range.' % ', '.join(unit_cut))
        else:
            lines.append('No recording was re-cut: this unit\'s changes were Arabic only,')
            lines.append('or the lines it quotes were not touched.')
    path = os.path.join(out_dir, 'closing-%s.txt' % tag)
    io.open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    return path, len(lines), changed_lines, changed_items, changed_quotes


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='+')
    ap.add_argument('--base', default='1b3469e2')
    ap.add_argument('--out', default='/downloads')
    a = ap.parse_args()
    for tag in a.units:
        path, n, cl, ci, cq = build(tag, a.base, a.out)
        print('%s  %d lines, %d dialogue line(s), %d exam item(s), %d quote(s)'
              % (path, n, cl, ci, cq))


if __name__ == '__main__':
    main()
