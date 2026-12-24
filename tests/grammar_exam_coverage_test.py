#!/usr/bin/env python3
"""Every grammar point a level teaches must be examined somewhere in that level.

A unit exam takes three grammar items, round-robin over the unit's points, so a unit with seven
points has four that its own exam never reaches. That was true before the level moves began; the
moves only made it visible. The guarantee is meant to be structural - the unit quiz samples, and
the level paper carries whatever the units do not - and this check is how that claim is held to.

It replicates the builder's selection exactly rather than running the app: same order, same
"usable" filter, same six rounds and the same stop at three. A point counts as examined if a unit
exam picks it; the level paper's grammar items are not tagged by point yet, so they are counted
separately rather than credited.

    python3 tests/grammar_exam_coverage_test.py
"""
import glob, io, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
USABLE = ('choice', 'answer', 'say')


def arr(path):
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'export const [A-Z0-9_]+[^=]*=', s)
    if not m:
        return []
    try:
        return json.JSONDecoder().raw_decode(s[s.index('[', m.end()):])[0]
    except ValueError:
        return []


def points_by_unit():
    out = {}
    # A1 keeps its points inside core.ts, under the unit blocks, so it is read from there.
    core = os.path.join(DATA, 'core.ts')
    if os.path.exists(core):
        text = io.open(core, encoding='utf-8').read()
        m = re.search(r'"grammar": \[', text)
        if m:
            for g in json.JSONDecoder().raw_decode(text[m.end() - 1:])[0]:
                # A point marked reference is the overview block, not a taught point: it has no
                # unit of its own and no exercises, so it cannot be examined and is not counted.
                if isinstance(g, dict) and g.get('title_en') and not g.get('reference'):
                    unit = 'A1' + str(g.get('unit') or 'REF')
                    out.setdefault(unit, []).append(g)
    for p in sorted(glob.glob(os.path.join(DATA, '*u[0-9]*grammar.ts'))):
        m = re.match(r'([a-z0-9]+)u(\d+)grammar\.ts$', os.path.basename(p))
        if not m:
            continue
        unit = '%sU%d' % (m.group(1).upper(), int(m.group(2)))
        out[unit] = [g for g in arr(p) if isinstance(g, dict) and g.get('title_en')]
    return out


def picked(points):
    """The point ids a unit exam takes: the builder's own loop, in the builder's own order."""
    got = []
    for rnd in range(6):
        for g in points:
            if not g.get('exercises'):
                continue
            ex = [e for e in g['exercises'] if isinstance(e, dict) and e.get('kind') in USABLE]
            if rnd < len(ex):
                got.append(g['id'])
            if len(got) >= 3:
                return got
    return got


def main():
    units = points_by_unit()
    rows, uncovered = [], []
    for lv in LEVELS:
        pts = [(u, g) for u, gs in units.items() if u.startswith(lv) for g in gs]
        if not pts:
            continue
        seen = set()
        for u, gs in units.items():
            if u.startswith(lv):
                seen.update(picked(gs))
        miss = [(u, g['id'], g['title_en']) for u, g in pts if g['id'] not in seen]
        rows.append((lv, len(pts), len(seen), len(miss)))
        uncovered.extend((lv, u, i, t) for u, i, t in miss)
    for lv, n, s, m in rows:
        print('%s: %d points, %d picked by a unit exam, %d examined nowhere' % (lv, n, s, m))
    base = os.path.join(ROOT, 'tests', 'grammar_exam_coverage_baseline.json')
    known = json.load(io.open(base, encoding='utf-8')) if os.path.exists(base) else {'count': 0, 'points': []}
    print('grammar_exam_coverage_test: %d point(s) examined by no unit exam, baseline %d'
          % (len(uncovered), known['count']))
    for lv, u, i, t in uncovered[:40]:
        print('   %s %-6s %-7s %s' % (lv, u, i, t[:60]))
    if len(uncovered) > known['count']:
        print('grammar_exam_coverage_test: FAILED the gap grew: %d against %d recorded'
              % (len(uncovered), known['count']))
        sys.exit(1)


if __name__ == '__main__':
    main()
