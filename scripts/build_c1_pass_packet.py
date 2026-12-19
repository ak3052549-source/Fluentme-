#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build a pass packet: only what the C1 pass changed in one unit.

The full reader packet is a second read of the level. This one carries the three
things the pass touched and nothing else, so a reader can check the new prose:

  1. the three dialogues as they now stand, every line with its id, English and Arabic
  2. every exam item that changed, with which part changed, then its options, key
     and why
  3. every listening question whose quote was changed, with the line it now quotes
  4. which dialogue recordings were actually re-cut, so a reader can see whether a
     rewritten line reached the audio

The base revision is the commit the pass started from, so a diff against it is a
diff against what a reader had already seen.

    python3 scripts/build_c1_pass_packet.py 5 6 10 ... [--base 412e7469] [--out /downloads]
"""
import argparse, io, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def git(*args):
    return subprocess.run(['git'] + list(args), cwd=ROOT, capture_output=True,
                          text=True, check=True).stdout


def arr_text(raw, name):
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


def at(rev, path):
    try:
        return git('show', '%s:%s' % (rev, path))
    except subprocess.CalledProcessError:
        return None


def now(path):
    p = os.path.join(ROOT, path)
    return io.open(p, encoding='utf-8').read() if os.path.exists(p) else None


def exam_items(raw, name):
    if not raw:
        return []
    return arr_text(raw, name)


def listening_entries(raw):
    """Dialogue id -> its questions, read as text because the file is not JSON.

    The questions are written with bare keys and single-quoted quotes, so a JSON
    decoder cannot take the file. The three fields a reader needs are read by
    pattern instead: the question, its options with the key, and the quote.
    """
    import re
    out = {}
    if not raw:
        return out
    body = raw[raw.index('export const LISTEN_QUESTIONS'):]
    for did, block in re.findall(r'(?m)^\s{4}(D\d{3}): \[(.*?)^\s{4}\],', body, re.S):
        qs = []
        for q, opts, ans, why in re.findall(
                r"q: \"(.*?)\", options: \[(.*?)\], answer: (\d+), why: '(.*?)' \}", block, re.S):
            options = [o.strip().strip('"') for o in re.findall(r'"(?:[^"\\]|\\.)*"', opts)]
            qs.append({'q': q, 'options': options, 'answer': int(ans), 'why': why})
        out[did] = qs
    return out


def build(n, base, out_dir, exam_only=False):
    tag = 'c1u%d' % n
    lines = []
    lines.append('C1 unit %d, the pass packet' % n)
    lines.append('Built at %s against the base %s, and it carries only what the pass changed.'
                 % (git('rev-parse', '--short', 'HEAD').strip(), base))
    lines.append('')

    # 1. dialogues
    dlg_path = 'src/data/%sdialogues.ts' % tag
    dlg = arr_text(now(dlg_path), 'export const C1U%d_DIALOGUES = ' % n)
    if not exam_only:
        lines.append('=' * 78)
        lines.append('1. THE THREE DIALOGUES AS THEY NOW STAND')
        lines.append('=' * 78)
    for d in (dlg if not exam_only else []):
        lines.append('')
        lines.append('%s  %s / %s' % (d['id'], d.get('title_en', ''), d.get('title_ar', '')))
        for i, l in enumerate(d['lines'], 1):
            lines.append('%s:%d  %s' % (d['id'], i, l['who']))
            lines.append('    EN  %s' % l['en'])
            lines.append('    AR  %s' % l['ar'])
    lines.append('')

    # 2. exam items changed
    ex_path = 'src/data/%sexam.ts' % tag
    old_ex = exam_items(at(base, ex_path), 'export const C1U%d_EXAM = ' % n)
    new_ex = exam_items(now(ex_path), 'export const C1U%d_EXAM = ' % n)
    lines.append('=' * 78)
    lines.append('2. EXAM ITEMS THAT CHANGED, AND WHICH PART CHANGED')
    lines.append('=' * 78)
    changed = 0
    for idx, new in enumerate(new_ex):
        old = old_ex[idx] if idx < len(old_ex) else None

        def sig(it):
            return (it.get('prompt'), tuple(it.get('options') or []),
                    it.get('answer'), it.get('why'))
        if old is not None and sig(old) == sig(new):
            continue
        changed += 1
        parts = []
        if old:
            for field, label in (('prompt', 'prompt'), ('options', 'options'),
                                 ('answer', 'key'), ('why', 'why')):
                was = old.get(field)
                isnow = new.get(field)
                if isinstance(was, list):
                    was = tuple(was)
                    isnow = tuple(isnow or [])
                if was != isnow:
                    parts.append(label)
        lines.append('')
        lines.append('item %d (%s)%s' % (idx + 1, new.get('kind'),
                                         ', new item' if not old else ''))
        lines.append('  changed %s' % (', '.join(parts) if parts else 'nothing but its position'))
        lines.append('  prompt  %s' % new.get('prompt'))
        for oi, o in enumerate(new.get('options') or []):
            mark = '  <-- key' if oi == new.get('answer') else ''
            lines.append('    %s%s' % (o, mark))
        lines.append('  why     %s' % new.get('why'))
        if old:
            lines.append('  was     %s' % old.get('prompt'))
            lines.append('          options: %s' % ' | '.join(old.get('options') or []))
    if not changed:
        lines.append('')
        lines.append('None. Every exam item in this unit is the one it had before the pass.')
    lines.append('')

    # 3. listening quotes changed
    old_l = listening_entries(at(base, 'src/listening.ts'))
    new_l = listening_entries(now('src/listening.ts'))
    if not exam_only:
        lines.append('=' * 78)
        lines.append('3. LISTENING QUESTIONS WHOSE QUOTE CHANGED')
        lines.append('=' * 78)
    changed_l = 0
    for d in (dlg if not exam_only else []):
        did = d['id']
        olds = {q['q']: q for q in old_l.get(did, [])}
        for q in new_l.get(did, []):
            o = olds.get(q['q'])
            if o is not None and o.get('why') == q.get('why') and o.get('options') == q.get('options'):
                continue
            changed_l += 1
            lines.append('')
            lines.append('%s  %s' % (did, q['q']))
            for oi, opt in enumerate(q.get('options') or []):
                mark = '  <-- key' if oi == q.get('answer') else ''
                lines.append('    %s%s' % (opt, mark))
            parts = []
            if o is not None:
                if o.get('options') != q.get('options'):
                    parts.append('options')
                if o.get('why') != q.get('why'):
                    parts.append('quote')
            else:
                parts.append('new question')
            lines.append('  changed %s' % ', '.join(parts))
            lines.append('  now quotes  %s' % q.get('why'))
            if o is not None:
                lines.append('  quoted      %s' % o.get('why'))
            else:
                lines.append('  quoted      (this question is new)')
    if not changed_l and not exam_only:
        lines.append('')
        lines.append('None. Every listening question in this unit quotes what it quoted before.')
    lines.append('')

    # 4. audio actually re-cut
    if not exam_only:
        lines.append('=' * 78)
        lines.append('4. RECORDINGS RE-CUT IN THIS RANGE')
        lines.append('=' * 78)
        lines.append('')
        dids = [d['id'] for d in dlg]
        touched = git('diff', '--name-only', '%s..HEAD' % base,
                      '--', 'src/assets/listen').split()
        old_dlg = arr_text(at(base, dlg_path), 'export const C1U%d_DIALOGUES = ' % n) or []
        old_lines = {d['id']: [(l.get('en'), l.get('ar')) for l in d['lines']] for d in old_dlg}
        moved_ids = {d['id'] for d in dlg
                     if old_lines.get(d['id']) != [(l.get('en'), l.get('ar')) for l in d['lines']]}
        for did in dids:
            cut = any(p.endswith('%s.mp3' % did) for p in touched)
            line_moved = did in moved_ids
            if cut and line_moved:
                verdict = 're-cut, and its lines changed in the same range'
            elif cut:
                verdict = 're-cut, with no line change in this range'
            elif line_moved:
                verdict = 'NOT RE-CUT, and its lines changed: the audio is stale'
            else:
                verdict = 'unchanged'
            lines.append('%s  %s' % (did, verdict))
        if any('NOT RE-CUT' in l for l in lines):
            lines.append('')
            lines.append('A dialogue marked NOT RE-CUT carries rewritten lines in the audio the '
                         'learner still hears. That is a fault, not a note.')

    path = os.path.join(out_dir, 'c1-pass-u%d.txt' % n)
    io.open(path, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    return path, len(lines), changed, changed_l


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('units', nargs='+', type=int)
    ap.add_argument('--base', default='412e7469')
    ap.add_argument('--out', default='/downloads')
    ap.add_argument('--exam-only', action='store_true',
                    help='the exam items alone, no dialogues and no listening quotes')
    a = ap.parse_args()
    for n in a.units:
        path, count, ex, lq = build(n, a.base, a.out, a.exam_only)
        print('%s  %d lines, %d exam item(s) changed, %d listening question(s) requoted'
              % (path, count, ex, lq))


if __name__ == '__main__':
    sys.exit(main())
