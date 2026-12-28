#!/usr/bin/env python3
"""Every grammar point a level teaches must be examined somewhere in that level.

A unit exam takes three grammar items, round-robin over the unit's points, so a unit with seven
points has four that its own exam never reaches. That was true before the level moves began; the
moves only made it visible. The guarantee is meant to be structural - the unit quiz samples, and
the level paper carries whatever the units do not - and this check is how that claim is held to.

It replicates the builder's selection exactly rather than running the app: same order, same
"usable" filter, same six rounds and the same stop at three. A point counts as examined if a unit
exam picks it, or if the level paper carries it: the paper's grammar section is built from exactly
the points no unit exam asks about, so this check builds the real paper through the level probe and
credits the point ids it reports. A point whose only exercise the paper cannot use therefore still
shows up here as examined nowhere.

    python3 tests/grammar_exam_coverage_test.py
"""
import glob, io, json, os, re, shutil, subprocess, sys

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


def level_gap():
    """The GAP table from tests/level_exam_test.py, the one recorded copy of it."""
    src = io.open(os.path.join(ROOT, 'tests', 'level_exam_test.py'), encoding='utf-8').read()
    m = re.search(r"GAP = \{([^}]*)\}", src)
    return {k: int(v) for k, v in re.findall(r"'(\w+)': (\d+)", m.group(1))}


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


PROBE = os.path.join(ROOT, '.levelprobe')


def paper_points():
    """The points each level's real paper examines, built by the app's own builder."""
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--bypass-lock', '--ssr', 'tests/levelprobe.ts',
                        '--outDir', '.levelprobe', '--logLevel', 'error'],
                       cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the level probe did not build\n' + (r.stdout + r.stderr)[-1200:])
        sys.exit(1)
    r = subprocess.run(['node', os.path.join(PROBE, 'levelprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        print('FAIL: the level probe did not run\n' + r.stderr[-1200:])
        sys.exit(1)
    shape = json.loads(r.stdout.strip().split('\n')[-1])
    return {lv: set(row.get('pointIds') or []) for lv, row in shape.items()}


def order_items_without_a_target_line():
    """Every ordering exercise must say, in Arabic, which sentence to build.

    The screen shows five English tiles and asks the learner to arrange them. An
    item with no target line asks for a sentence whose meaning is nowhere on the
    page - solvable only when one arrangement happens to be the only grammatical
    one. That was true of all 88 order items in the tree on 28 December.
    """
    missing = []
    for path in sorted(glob.glob(os.path.join(DATA, '*grammar.ts')) + glob.glob(os.path.join(DATA, 'core.ts'))):
        for g in arr(path):
            if not isinstance(g, dict):
                continue
            for ex in (g.get('exercises') or []):
                if not isinstance(ex, dict) or ex.get('kind') != 'order':
                    continue
                if not str(ex.get('sentenceAr') or '').strip():
                    missing.append((g.get('unit'), g.get('id'), ex.get('answer')))
    return missing


def main():
    gaps_order = order_items_without_a_target_line()
    if gaps_order:
        for u, gid, en in gaps_order[:10]:
            print('ORDER NO TARGET  %s %s  %s' % (u, gid, en))
        print('FAIL: %d ordering item(s) ask for a sentence without saying what it means' % len(gaps_order))
        return 1
    units = points_by_unit()
    paper = paper_points()
    rows, uncovered, gaps = [], [], {}
    for lv in LEVELS:
        pts = [(u, g) for u, gs in units.items() if u.startswith(lv) for g in gs]
        if not pts:
            continue
        unit_seen = set()
        for u, gs in units.items():
            if u.startswith(lv):
                unit_seen.update(picked(gs))
        seen = unit_seen | set(paper.get(lv) or ())
        miss = [(u, g['id'], g['title_en']) for u, g in pts if g['id'] not in seen]
        rows.append((lv, len(pts), len(seen), len(miss)))
        gaps[lv] = len(pts) - len(unit_seen)
        uncovered.extend((lv, u, i, t) for u, i, t in miss)
    # The level paper's length follows this gap, and level_exam_test holds the recorded copy of it.
    # Read from that file rather than copied here: two copies of one number is how the paper's
    # shape and its gap drift apart without either check failing.
    table = level_gap()
    drift = [(lv, gaps[lv], table[lv]) for lv in gaps if gaps[lv] != table[lv]]
    for lv, got, want in drift:
        print('   %s: unit exams miss %d point(s), level_exam_test records %d' % (lv, got, want))
    if drift:
        print('grammar_exam_coverage_test: FAILED the unit gap changed; update GAP in level_exam_test.py')
        sys.exit(1)
    for lv, n, s, m in rows:
        print('%s: %d points, %d examined (unit exam or level paper), %d examined nowhere' % (lv, n, s, m))
    base = os.path.join(ROOT, 'tests', 'grammar_exam_coverage_baseline.json')
    known = json.load(io.open(base, encoding='utf-8')) if os.path.exists(base) else {'count': 0, 'points': []}
    print('grammar_exam_coverage_test: %d point(s) examined nowhere, baseline %d'
          % (len(uncovered), known['count']))
    for lv, u, i, t in uncovered[:40]:
        print('   %s %-6s %-7s %s' % (lv, u, i, t[:60]))
    if len(uncovered) > known['count']:
        print('grammar_exam_coverage_test: FAILED the gap grew: %d against %d recorded'
              % (len(uncovered), known['count']))
        sys.exit(1)


if __name__ == '__main__':
    main()
