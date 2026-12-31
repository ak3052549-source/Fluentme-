#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""How much of a unit's exam is the unit's own rows, said again.

The walker found it in C2 units 3, 20, 21, 22 and 23: the exam's listening items are the unit's
listening rows word for word, the grammar items are the grammar row's own exercises, and in unit 23
two items key a phrase box's own example sentence. Unit 21 also repeats an item inside itself.

This counts it, per unit and across the tree, from three pools:
  the listening rows   src/listening.ts, keyed by dialogue id
  the grammar row      each point's exercises in *_grammar.ts
  the phrase boxes     each box's example sentences in *_PATTERNS
and it counts an exam's own repeats, because a question asked twice in one sitting measures once.

What it cannot conclude: whether a reused item is a bad item. An exam that asks the unit's own
question again is only a defect if the exam is meant to measure something the row did not. It also
cannot see a paraphrase - an item rewritten from a row is invisible here, and so is a two-correct-
answer pair like unit 23's axiom/conjecture, which no string comparison finds.

Run: python3 scripts/exam_reuse_scan.py [--list] [--items]

--list prints one line per unit that has a reuse, --items names the item number and, for a listening
row, the dialogue it was copied from. A count nobody can trace to a row is a count the next person
has to re-derive.
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
SRC = os.path.join(ROOT, 'src')


def load_array(path, key=None):
    text = io.open(path, encoding='utf-8').read()
    m = re.search((key + r'[^=]*=\s*\[') if key else r'=\s*\[', text)
    if not m:
        return []
    i = m.end() - 1
    depth, j, in_s, esc = 0, i, False, False
    while j < len(text):
        c = text[j]
        if in_s:
            if esc:
                esc = False
            elif c == '\\':
                esc = True
            elif c == '"':
                in_s = False
        else:
            if c == '"':
                in_s = True
            elif c == '[':
                depth += 1
            elif c == ']':
                depth -= 1
                if depth == 0:
                    break
        j += 1
    try:
        return json.loads(re.sub(r',\s*([\]}])', r'\1', text[i:j + 1]))
    except ValueError as e:
        sys.stderr.write('%s: cannot read the array - %s\n' % (path, e))
        raise SystemExit(2)


def norm(s):
    return ' '.join(re.sub(r'[^a-z0-9 ]', ' ', str(s or '').lower()).split())


def opt_key(it):
    return '|'.join(sorted(norm(o) for o in (it.get('options') or [])))


def main():
    listing = '--list' in sys.argv
    # The unit's listening rows.
    text = io.open(os.path.join(SRC, 'listening.ts'), encoding='utf-8').read()
    listen = {}
    for m in re.finditer(r'(D\d+)\s*:\s*\[', text):
        i = m.end() - 1
        depth, j, in_s, esc = 0, i, False, False
        while j < len(text):
            c = text[j]
            if in_s:
                if esc:
                    esc = False
                elif c == '\\':
                    esc = True
                elif c == '"':
                    in_s = False
            else:
                if c == '"':
                    in_s = True
                elif c == '[':
                    depth += 1
                elif c == ']':
                    depth -= 1
                    if depth == 0:
                        break
            j += 1
        # listening.ts is TypeScript, not JSON: its keys are bare (`{ q: ... }`) and its `why` values
        # are single-quoted around text that contains double quotes. Parsed as JSON it read nothing, so
        # the two fields this scan needs are read directly instead.
        block = text[i:j + 1]
        qs = re.findall(r'\bq:\s*"([^"]*)"', block)
        opts = re.findall(r'\boptions:\s*\[([^\]]*)\]', block)
        for n, q in enumerate(qs):
            o = opts[n] if n < len(opts) else ''
            listen.setdefault(m.group(1), []).append(
                {'q': q, 'options': re.findall(r'"([^"]*)"', o)})
    listen_q = {}
    for did, items in listen.items():
        for it in items:
            if isinstance(it, dict) and it.get('q'):
                listen_q[norm(it['q'])] = (did, opt_key(it))

    # The unit's grammar rows and phrase boxes.
    row_items = {}
    box_examples = {}
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts'))):
        unit = re.sub(r'grammar\.ts$', '', os.path.basename(path)).upper()
        for g in load_array(path):
            if not isinstance(g, dict):
                continue
            for ex in g.get('exercises') or []:
                if isinstance(ex, dict) and ex.get('options'):
                    row_items.setdefault(unit, set()).add(opt_key(ex))
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        unit = re.sub(r'\.ts$', '', os.path.basename(path)).upper()
        for b in load_array(path, '_PATTERNS'):
            if not isinstance(b, dict):
                continue
            for ex in b.get('examples') or []:
                if isinstance(ex, dict) and ex.get('en'):
                    box_examples.setdefault(unit, set()).add(norm(ex['en']))

    exams = [p for p in sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
             if 'levelexam' not in os.path.basename(p)]
    rows = []
    row_hits = {}
    total = {'items': 0, 'listen': 0, 'grammar': 0, 'box': 0, 'repeat': 0}
    per_level = {}
    for path in exams:
        unit = re.sub(r'exam\.ts$', '', os.path.basename(path)).upper()
        items = [it for it in load_array(path) if isinstance(it, dict)]
        if not items:
            continue
        seen = {}
        hits = []
        c = {'items': len(items), 'listen': 0, 'grammar': 0, 'box': 0, 'repeat': 0}
        near = []
        for idx, it in enumerate(items, 1):
            q = norm(it.get('prompt') or it.get('q') or '')
            k = q + '#' + opt_key(it)
            if k in seen:
                c['repeat'] += 1
            seen[k] = 1
            # A near-duplicate: the same option set with one sentence reworded. Unit 21's items 7 and 9
            # are this, and the exact test above called it 0 - an option set is the thing to compare,
            # not the question text.
            os_ = set(norm(o) for o in (it.get('options') or []))
            for prev_i, prev_set in near:
                if len(os_) >= 3 and len(os_ & prev_set) >= 3:
                    c.setdefault('near', 0)
                    c['near'] += 1
                    break
            near.append((it, os_))
            if q and q in listen_q and listen_q[q][1] == opt_key(it):
                c['listen'] += 1
                hits.append((idx, 'listen', listen_q[q][0]))
                continue
            if it.get('kind') == 'grammar' and opt_key(it) in row_items.get(unit, set()):
                c['grammar'] += 1
                hits.append((idx, 'grammar', ''))
                continue
            opts = [norm(o) for o in (it.get('options') or [])]
            if any(o in box_examples.get(unit, set()) for o in opts):
                c['box'] += 1
                hits.append((idx, 'box', ''))
        for k in ('items', 'listen', 'grammar', 'box', 'repeat'):
            total[k] += c[k]
        lv = unit[:2] if unit[:2] in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2') else 'A1'
        pl = per_level.setdefault(lv, {'units': 0, 'listen': 0, 'grammar': 0, 'box': 0, 'repeat': 0})
        pl['units'] += 1
        for k in ('listen', 'grammar', 'box', 'repeat'):
            pl[k] += c[k]
        rows.append((unit, c))
        row_hits[unit] = hits

    print('exam_reuse_scan: %d unit exam(s), %d items' % (len(rows), total['items']))
    print('  listening rows asked again verbatim: %d' % total['listen'])
    print('  grammar row exercises asked again:    %d' % total['grammar'])
    print('  a phrase box example used as an option: %d' % total['box'])
    print('  an item repeated inside its own exam:  %d exact' % total['repeat'])
    print('  an item near-repeating its exam (3+ of 4 options shared): %d' % sum(r[1].get('near', 0) for r in rows))
    hit = [r for r in rows if r[1]['listen'] or r[1]['grammar'] or r[1]['box'] or r[1]['repeat']]
    print('  units with any of the four: %d of %d' % (len(hit), len(rows)))
    print('  by level:')
    for lv in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'):
        pl = per_level.get(lv)
        if pl:
            print('    %s  %3d unit(s) | listen %3d  grammar %2d  box %2d  repeat %d'
                  % (lv, pl['units'], pl['listen'], pl['grammar'], pl['box'], pl['repeat']))
    if listing:
        print()
        want_items = '--items' in sys.argv
        for unit, c in hit:
            print('  %-6s %2d of %2d items | listen %d  grammar %d  box %d  repeat %d'
                  % (unit, c['listen'] + c['grammar'] + c['box'], c['items'],
                     c['listen'], c['grammar'], c['box'], c['repeat']))
            if want_items:
                for idx, kind, did in row_hits.get(unit, []):
                    print('      item %-2d %-7s %s' % (idx, kind, did))
    print()
    # The level papers. A1, A2 and B1 are authored files; C1 and C2 are assembled at run time from each
    # unit's stored exam pools (LevelExam.tsx, buildLevelItems), so their reuse is the units' reuse one
    # level down - and their ten listening items are necessarily drawn from listening items.
    print()
    print('the level papers:')
    for path in sorted(glob.glob(os.path.join(DATA, '*levelexam.ts'))):
        level = re.sub(r'levelexam\.ts$', '', os.path.basename(path)).upper()
        items = [it for it in load_array(path) if isinstance(it, dict)]
        c = {'listen': 0, 'grammar': 0, 'box': 0}
        for it in items:
            unit = str(it.get('unit') or '').upper()
            q = norm(it.get('prompt') or it.get('q') or '')
            if q and q in listen_q and listen_q[q][1] == opt_key(it):
                c['listen'] += 1
                continue
            if it.get('kind') == 'grammar' and opt_key(it) in row_items.get(unit, set()):
                c['grammar'] += 1
                continue
            if any(norm(o) in box_examples.get(unit, set()) for o in (it.get('options') or [])):
                c['box'] += 1
        print('  %s: %d items authored | listen %d  grammar %d  box %d  = %d of %d reused'
              % (level, len(items), c['listen'], c['grammar'], c['box'],
                 c['listen'] + c['grammar'] + c['box'], len(items)))
    # This line used to say "every listening item in this level is a row asked again" for both C1 and C2.
    # That was true when it was written and it stopped being true for C2 when its 41 were rewritten - the
    # scan went on asserting it while the count above said 0, which is the fault this file exists to
    # report in other people's work. The sentence is derived from the count now.
    for level in ('C1', 'C2'):
        q = 10
        n_listen = (per_level.get(level) or {}).get('listen', 0)
        if n_listen:
            tail = ('its %d listening items come from listening items, and %d listening row(s) in this '
                    'level are asked again' % (q, n_listen))
        else:
            tail = ('its %d listening items come from listening items, and no listening item in this level '
                    'is a row asked again' % q)
        print('  %s: no authored paper - assembled at run time from the units\' stored exam pools; %s'
              % (level, tail))
    print()
    print('this counts verbatim reuse only; a paraphrase, and a distractor that also fits, are invisible here')


if __name__ == '__main__':
    main()
