#!/usr/bin/env python3
"""A review row may only name a level its drawn points actually come from.

The row said «مراجعة من A1» on every unit of every level. pickPoints draws from the
points of every unit at or before the one the learner is in, so from A2 onwards the
review is that level's own earlier ground and the label named a level the points were
not from. Read from the screen it looked like a point from a later level; the pool was
right and the label was the lie.

Two rules, and this holds both across the whole tree:
  - the unit-list row is drawn before anything is picked, so it names no level;
  - the screen names the levels of the points it drew, and the unit only when they agree.
The label rule below mirrors src/reviewLabel.ts; the source assertions tie the app to it.

Run: python3 tests/review_label_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']


def level_of(unit):
    m = re.match(r'[ABC][12]', unit or '')
    return m.group(0) if m else 'A1'


_ARABIC_NUM = ['', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠',
               '١١', '١٢', '١٣', '١٤', '١٥', '١٦', '١٧', '١٨', '١٩', '٢٠']


def _unit_number(unit):
    m = re.search(r'U(\d+)$', unit or '')
    return int(m.group(1)) if m else 0


def _num(n):
    return _ARABIC_NUM[n] if 0 < n < len(_ARABIC_NUM) else str(n)


def label(units, current=None):
    """Mirror of reviewLabel() in src/reviewLabel.ts."""
    clean = [u for u in units if u]
    if not clean:
        return 'مراجعة'
    levels = sorted(set(level_of(u) for u in clean))
    if len(levels) > 1:
        return 'مراجعة من ' + ' و'.join(levels)
    # A unit drawing on itself (A1's first, which has nothing before it) must not name a
    # unit: «الوحدة ١» under a unit's own rows reads as an earlier unit coming back.
    if current and all(u == current for u in clean):
        return 'مراجعة من ' + levels[0]
    if len(set(clean)) == 1 and _unit_number(clean[0]):
        return 'مراجعة من ' + levels[0] + ' · الوحدة ' + _num(_unit_number(clean[0]))
    return 'مراجعة من ' + levels[0]


def tree():
    units, points = [], {}
    core = json.JSONDecoder().raw_decode(
        open(os.path.join(DATA, 'core.ts'), encoding='utf-8').read().split('= ', 1)[1])[0]
    units += [u['id'] for u in core.get('units', [])]
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        t = open(path, encoding='utf-8').read()
        for m in re.finditer(r'export const ([A-Z0-9_]+)_UNIT[^=]*=\s*\{', t):
            depth, i = 0, m.end() - 1
            while i < len(t):
                if t[i] == '{':
                    depth += 1
                elif t[i] == '}':
                    depth -= 1
                    if depth == 0:
                        break
                i += 1
            mid = re.search(r'"id":\s*"([^"]+)"', t[m.end() - 1:i + 1])
            if mid:
                units.append(mid.group(1))
        if 'export const' not in t:
            continue
        try:
            body = json.JSONDecoder().raw_decode(t[t.index('= ') + 2:])[0]
        except ValueError:
            continue
        stack = [body]
        while stack:
            n = stack.pop()
            if isinstance(n, dict):
                if isinstance(n.get('id'), str) and 'title_ar' in n and 'unit' in n and 'exercises' in n:
                    points.setdefault(n['id'], n.get('unit'))
                stack.extend(n.values())
            elif isinstance(n, list):
                stack.extend(n)
    units = sorted(set(units), key=lambda u: (LEVELS.index(level_of(u)),
                                              int((re.search(r'U(\d+)$', u) or [0, 0])[1] if re.search(r'U(\d+)$', u) else 0)))
    return units, points


def main():
    units, points = tree()
    bad = []
    checked = 0
    # The review must not draw from the unit the learner is in. It sat under that
    # unit's own grammar rows and re-asked the item just answered with the options
    # shuffled - the walker hit it twice in a row on B2 units 27 and 28. A planted
    # `slice(0, at + 1)` in GrammarReturn.tsx must fail here.
    src_ret = open(os.path.join(ROOT, 'src', 'GrammarReturn.tsx'), encoding='utf-8').read()
    code = re.sub(r'//[^\n]*', '', src_ret)
    m = re.search(r'const finished = new Set\(ids\.slice\(0, ([^)]+)\)\)', code)
    if not m:
        bad.append('GrammarReturn.tsx: the review pool is not built from a slice of the unit list')
    elif m.group(1).strip() != 'at':
        bad.append('GrammarReturn.tsx: the review pool still counts the current unit (slice 0, %s)'
                   % m.group(1).strip())
    for i, u in enumerate(units):
        pool = [k for k, v in points.items() if v in set(units[:i])]
        if not pool:
            continue
        # Every pair the screen can draw, plus the single-point pool.
        pairs = [(pool[a], pool[b]) for a in range(len(pool)) for b in range(a + 1, len(pool))][:400]
        if not pairs:
            pairs = [(pool[0], pool[0])]
        for p, q in pairs:
            checked += 1
            text = label([points[p], points[q]])
            for pid in (p, q):
                lv = level_of(points[pid])
                if lv not in text:
                    bad.append('%s: label «%s» does not name %s\'s level %s' % (u, text, pid, lv))
                    break
    # Planted: the old fixed label must fail the same rule it now enforces.
    planted_text = 'مراجعة من A1'
    planted_points = ['B2G3', 'B2G4']
    if all(level_of(points[k]) in planted_text for k in planted_points):
        bad.append('the planted fixed «مراجعة من A1» was not caught for B2 points')
    # The one unit that draws on itself must not name a unit.
    if label(['U1', 'U1'], 'U1') != 'مراجعة من A1':
        bad.append('A1 U1 draws its own points but its label names a unit: %r' % label(['U1', 'U1'], 'U1'))
    # Two points from one unit are named once, not twice.
    if label(['B2U6', 'B2U6', 'B2U6'], 'B2U28') != 'مراجعة من B2 · الوحدة ٦':
        bad.append('a repeated source unit is named more than once: %r' % label(['B2U6', 'B2U6', 'B2U6'], 'B2U28'))
    if label(['B2U6', 'B2U6'], 'B2U28') != 'مراجعة من B2 · الوحدة ٦':
        bad.append('a unit reviewing an earlier unit no longer names it')
    # The rule itself must be computed from the points, not typed as a fixed level.
    rl = open(os.path.join(ROOT, 'src', 'reviewLabel.ts'), encoding='utf-8').read()
    code = re.sub(r'//[^\n]*', '', rl)
    code = re.sub(r'/\*.*?\*/', '', code, flags=re.S)
    if re.search(r'["\']مراجعة من [ABC][12]', code):
        bad.append('src/reviewLabel.ts returns a fixed level instead of computing it')
    if 'levelOf' not in code:
        bad.append('src/reviewLabel.ts does not read the points\' level')
    src_app = open(os.path.join(ROOT, 'src', 'App.tsx'), encoding='utf-8').read()
    src_ret = open(os.path.join(ROOT, 'src', 'GrammarReturn.tsx'), encoding='utf-8').read()
    if '} مراجعة\n' not in src_app and 'مراجعة\n' not in src_app:
        bad.append('the unit row still carries a level in its label')
    if 'reviewLabel(items.map((it) => it.pointUnit), unitId)' not in src_ret:
        bad.append('the review screen does not label from the points it drew')
    for b in bad[:12]:
        print('FAIL ' + b)
    if bad:
        return 1
    print('ok: %d unit(s), %d draw(s) checked, every label names only the levels it drew'
          % (len(units), checked))
    return 0


if __name__ == '__main__':
    sys.exit(main())
