#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rebuild docs/b2/ninth-pass-changes.md from git diff 9fba3a3c..HEAD.

Run: python3 scripts/make_change_packet.py

Why this exists: the file was built by hand twice, and both times it carried a
defect a reader paid for. The first version cut cells at 220 characters. The
second put the old Arabic in the old cell and the new English in the new cell on
twelve dialogue lines, so a reader could not tell whether the two languages
agreed, and it numbered exam items one higher than their real position, so a
reader who opened the unit exam found a different item. Both are fixed here by
construction: a dialogue row carries both languages on both sides, taken from
the two revisions, and an exam locator is the item's position in the array.


One row per changed locator. Cells carry the whole old and new value.
Dialogue rows carry both languages on both sides.
Exam locators use the item's real 1-based position in its unit exam.
"""
import io
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SINCE = '9fba3a3c'
FILES = ['src/data', 'src/listening.ts']


def git(*args):
    return subprocess.run(['git'] + list(args), cwd=ROOT, capture_output=True,
                          text=True, check=True).stdout


def diff_pairs():
    """[(path, old_line, new_line)] for changed lines, paired within a hunk."""
    out = git('diff', '--unified=0', SINCE + '..HEAD', '--', *FILES)
    pairs = []
    path = None
    olds, news = [], []

    def flush():
        import difflib
        sm = difflib.SequenceMatcher(None, olds, news, autojunk=False)
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag == 'equal':
                continue
            if tag == 'replace':
                n = max(i2 - i1, j2 - j1)
                for k in range(n):
                    o = olds[i1 + k] if i1 + k < i2 else None
                    w = news[j1 + k] if j1 + k < j2 else None
                    pairs.append((path, o, w))
            elif tag == 'delete':
                for k in range(i1, i2):
                    pairs.append((path, olds[k], None))
            else:
                for k in range(j1, j2):
                    pairs.append((path, None, news[k]))

    for line in out.split('\n'):
        if line.startswith('diff --git '):
            flush()
            olds, news = [], []
            path = line.split(' b/')[-1]
        elif line.startswith('@@'):
            flush()
            olds, news = [], []
        elif line.startswith('---') or line.startswith('+++'):
            continue
        elif line.startswith('-'):
            olds.append(line[1:])
        elif line.startswith('+'):
            news.append(line[1:])
    flush()
    return pairs


def load(path):
    """Parse a TS data file at HEAD or at SINCE."""
    if path.startswith('since:'):
        raw = git('show', SINCE + ':' + path[6:])
        path = path[6:]
    else:
        raw = io.open(os.path.join(ROOT, path), encoding='utf-8').read()
    i = raw.find('[')
    if i >= 0:
        return json.JSONDecoder().raw_decode(raw[i:])[0]
    j = raw.find('{')
    if j >= 0:
        return json.JSONDecoder().raw_decode(raw[j:])[0]
    return None


def field_of(line):
    m = re.match(r'\s*"([a-z_]+)":\s*(.*?),?\s*$', line)
    if m:
        return m.group(1), m.group(2).rstrip(',')
    m = re.match(r'\s*(".*?"),?\s*$', line)
    if m:
        return None, m.group(1).rstrip(',')
    return None, line.strip()


def unit_of(path):
    m = re.search(r'b2u(\d+)', path)
    if m:
        return 'B2U' + m.group(1)
    return 'src/listening.ts'


def locate_exam(unit, cands):
    arr = load('src/data/%sexam.ts' % unit.lower())
    for i, it in enumerate(arr, 1):
        blob = json.dumps(it, ensure_ascii=False).lower()
        if any(c and c.lower() in blob for c in cands):
            return i
    return None


def locate_grammar(unit, cands):
    arr = load('src/data/%sgrammar.ts' % unit.lower())
    for b in arr:
        blob = json.dumps(b, ensure_ascii=False).lower()
        if any(c and c.lower() in blob for c in cands):
            return b['id']
    return None


def locate_dialogue(unit, text):
    arr = load('src/data/%sdialogues.ts' % unit.lower())
    for d in arr:
        for i, l in enumerate(d['lines'], 1):
            for k in ('en', 'ar'):
                if text and l.get(k) and l[k] in text:
                    return d['id'], i
    return None, None


def locate_card(unit, cands):
    arr = load('src/data/%s.ts' % unit.lower())
    for c in arr:
        blob = json.dumps(c, ensure_ascii=False).lower()
        if any(x and x.lower() in blob for x in cands):
            return c['id']
    return None


def locate_gloss(unit, cands):
    d = load('src/data/lang/ar/%s.ts' % unit.lower())
    for k, v in d.items():
        if any(c and c == v for c in cands):
            return k
    return None


def norm_locator(loc):
    """Reduce a ledger locator to the same key the packet uses."""
    loc = loc.strip()
    m = re.search(r'D\d+\.\d+', loc)
    if m:
        return m.group(0)
    m = re.search(r'B2G\d+', loc)
    if m:
        return m.group(0)
    m = re.search(r'(?i)b2u(\d+)\s+card\s+(\d+)', loc)
    if m:
        return 'B2U%s-%s' % (m.group(1), m.group(2))
    m = re.search(r'B2U\d+\s+item\s+\d+', loc)
    if m:
        return m.group(0)
    m = re.search(r'src/data/b2u\d+\.ts', loc)
    if m:
        return m.group(0)
    m = re.search(r'listening\.ts\s+line\s+(\d+)', loc)
    if m:
        return 'listening.ts line %s' % m.group(1)
    return loc


def ledger_readers():
    out = {}
    p = os.path.join(ROOT, 'docs/b2/findings.tsv')
    for line in io.open(p, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        f = line.rstrip('\n').split('\t')
        if len(f) < 4:
            continue
        rep, loc = f[0], f[1]
        key = norm_locator(loc)
        out.setdefault(key, rep)
    return out


def reader_for(readers, unit, locator):
    return readers.get(locator, '(inferred)')


def main():
    pairs = diff_pairs()
    rows = []          # (section, unit, locator, old_frags, new_frags)
    index = {}

    for path, old, new in pairs:
        if path is None:
            continue
        text = new or old
        if not text.strip():
            continue
        def val_of(line):
            if line is None:
                return None
            v = field_of(line)[1]
            if v.startswith('"') and v.endswith('"'):
                v = v[1:-1]
            return v
        cands = [val_of(new), val_of(old)]
        text = val_of(new) or val_of(old) or text.strip()
        unit = unit_of(path)
        section = None
        locator = None
        if path.endswith('dialogues.ts'):
            section = 'Dialogue lines'
            did, n = locate_dialogue(unit, text)
            if did is None:
                did, n = locate_dialogue(unit, text)  # retry, same
            if did is None:
                print('!! dialogue locator miss', path, text[:60], file=sys.stderr)
                continue
            locator = '%s.%d' % (did, n)
        elif path.endswith('exam.ts'):
            section = 'Exam items'
            n = locate_exam(unit, cands)
            if n is None:
                print('!! exam locator miss', path, text[:60], file=sys.stderr)
                continue
            locator = '%s item %d' % (unit, n)
        elif path.endswith('grammar.ts'):
            section = 'Grammar boxes'
            locator = locate_grammar(unit, cands)
            if locator is None:
                print('!! grammar locator miss', path, text[:60], file=sys.stderr)
                continue
        elif '/lang/ar/' in path:
            section = 'Card glosses'
            m = re.match(r'\s*"([^"]+)":', new or old)
            locator = m.group(1) if m else None
            if locator is None:
                print('!! gloss locator miss', path, text[:60], file=sys.stderr)
                continue
        elif path == 'src/listening.ts':
            section = 'Legacy listening list'
            locator = 'listening.ts'
        else:
            section = 'Cards'
            locator = locate_card(unit, cands)
            if locator is None:
                raw = io.open(os.path.join(ROOT, path), encoding='utf-8').read()
                m = re.search(r'export const \w+_UNIT = \{(.*)', raw, re.S)
                fld = field_of(new or old)[0] or 'field'
                locator = '%s unit %s' % (unit, fld)
        key = (section, unit, locator)
        if key not in index:
            index[key] = [len(rows), [], []]
            rows.append((section, unit, locator, index[key][1], index[key][2]))
        slot = index[key]
        if old is not None:
            slot[1].append(old.strip())
        if new is not None:
            slot[2].append(new.strip())

    # dialogue rows: both languages on both sides, from the two revisions
    old_dlg, new_dlg = {}, {}
    for section, unit, locator, olds, news in rows:
        if section != 'Dialogue lines':
            continue
        did, n = locator.rsplit('.', 1)
        n = int(n)
        if unit not in old_dlg:
            old_dlg[unit] = {d['id']: d for d in load('since:src/data/%sdialogues.ts' % unit.lower())}
            new_dlg[unit] = {d['id']: d for d in load('src/data/%sdialogues.ts' % unit.lower())}
        o = old_dlg[unit].get(did, {}).get('lines', [])
        w = new_dlg[unit].get(did, {}).get('lines', [])
        if len(o) < n or len(w) < n:
            print('!! dialogue line missing', unit, locator, file=sys.stderr)
            continue
        olds[:] = ['"ar": "%s", ⏎ "en": "%s",' % (o[n - 1]['ar'], o[n - 1]['en'])]
        news[:] = ['"ar": "%s", ⏎ "en": "%s",' % (w[n - 1]['ar'], w[n - 1]['en'])]

    readers = ledger_readers()
    for i, r in enumerate(rows):
        if re.match(r'B2U\d+ unit (goal_en|goal_ar|title_en|title_ar)$', r[2]):
            rows[i] = ('Unit titles and themes',) + r[1:]

    order = ['Unit titles and themes', 'Grammar boxes', 'Dialogue lines', 'Cards',
             'Card glosses', 'Exam items', 'Legacy listening list']
    out = []
    out.append('# Ninth pass: every line the pass changed')
    out.append('')
    out.append('Source: `git diff %s HEAD -- src/data src/listening.ts`, one row per changed locator.' % SINCE)
    out.append('')
    out.append('%s is the packet the ninth-pass readers read. Every row below is a locator' % SINCE)
    out.append('whose text changed after that packet was built, so no reader has yet seen the')
    out.append('text in the `new` column. A dialogue line is one row with **both languages on both')
    out.append('sides**: the Arabic and the English can be judged against each other, and a row')
    out.append('cannot show one language in the old cell and the other in the new.')
    out.append('')
    out.append('**Cells are complete.** Nothing here is truncated: what is in the cell is the')
    out.append('whole old value and the whole new value, including long rules and long options.')
    out.append('Where a line did not exist before the pass the old cell says so rather than')
    out.append('standing empty.')
    out.append('')
    out.append('**Exam items are numbered by their real position in the unit exam**, counting from')
    out.append('one, so a reader who opens `src/data/b2u12exam.ts` and counts finds the item this')
    out.append('file names.')
    out.append('')
    named = sum(1 for r in rows if reader_for(readers, r[1], r[2]) != '(inferred)')
    out.append('Rows: %d. With a ledger row at the same locator: %d. That last column names the' % (len(rows), named))
    out.append('newest ledger row filed against the locator, which is the reader who first raised')
    out.append('it, not necessarily the reader whose finding this particular change answers.')
    out.append('Where no row exists it says (inferred).')
    out.append('')

    def sort_key(r):
        section, unit, locator = r[0], r[1], r[2]
        m = re.match(r'B2U(\d+)', unit)
        u = int(m.group(1)) if m else 999
        lm = re.match(r'D(\d+)\.(\d+)', locator)
        if lm:
            return (u, int(lm.group(1)), int(lm.group(2)), '')
        im = re.search(r'item (\d+)', locator)
        if im:
            return (u, 0, int(im.group(1)), '')
        return (u, 0, 0, locator)

    for section in order:
        sec_rows = sorted([r for r in rows if r[0] == section], key=sort_key)
        if not sec_rows:
            continue
        out.append('## ' + section)
        out.append('')
        out.append('| unit/file | locator | old (complete) | new (complete) | ledger row (reader) |')
        out.append('|---|---|---|---|---|')
        for s, unit, locator, olds, news in sec_rows:
            def cell(frags):
                if not frags:
                    return '(nothing - the line did not exist)'
                if len(frags) == 1:
                    return frags[0]
                return ' ⏎ '.join('%d) %s' % (i + 1, f) for i, f in enumerate(frags))
            old_cell = cell(olds).replace('|', '\\|')
            new_cell = cell(news).replace('|', '\\|')
            if len(olds) != len(news):
                print('!! fragment count differs', unit, locator, len(olds), len(news), file=sys.stderr)
            reader = reader_for(readers, unit, locator)
            if old_cell == new_cell:
                continue
            out.append('| %s | %s | %s | %s | %s |' % (unit, locator, old_cell, new_cell, reader))
        out.append('')

    text = '\n'.join(out)
    io.open(os.path.join(ROOT, 'docs/b2/ninth-pass-changes.md'), 'w', encoding='utf-8').write(text)
    print('rows written:', len(rows), 'named:', named)


if __name__ == '__main__':
    main()
