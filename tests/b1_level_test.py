#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The B1 level, tested as a level rather than unit by unit.

The same instrument as the A2 level test, pointed at B1: a unit's sections must
add up to its own word list, its exam must really be thirteen items with three
of them heard, no B1 word may teach an A1 or A2 word again, and the grammar
spine must be unbroken. It runs while the level still has one unit, so the
things that only show in the joins are caught before there are joins.

The exam is not modelled here. It is built by the same code the screen runs -
UnitExam.buildItems - compiled and executed, because a second implementation of
the rules is a test that agrees with itself.

Run: python3 tests/b1_level_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/b1level_build'
PROBE = os.path.join(ROOT, '.probe')
# The level's units come from the data, not from a list written by hand: a
# hand-written list goes stale the moment a unit is added, and then the test
# checks the level it remembers instead of the level that ships.
UNITS: list = []
EARLIER = ['A1', 'A2']


def compiled():
    """The data modules the app reads, compiled once."""
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    r = subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', 'src/data/returning.ts', 'src/data/drill.ts',
                        '--ignoreConfig', '--outDir', OUT,
                        '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                        '--esModuleInterop'], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('FAIL: the data does not compile\n' + r.stdout + r.stderr)
    base = OUT + '/data' if os.path.exists(OUT + '/data/indexAll.js') else OUT
    node = ('const m=require(process.argv[1]+"/indexAll.js");'
            'console.log(JSON.stringify({vocab:m.VOCAB,units:m.D.units,grammar:m.D.grammar,'
            'phrases:m.D.phrases,dialogues:m.D.dialogues,returning:require(process.argv[1]+"/returning.js").RETURNING,'
            'drill:require(process.argv[1]+"/drill.js").DRILL,marathons:require(process.argv[1]+"/drill.js").MARATHONS}));')
    r = subprocess.run(['node', '-e', node, base], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('FAIL: could not read the compiled data\n' + r.stderr)
    return json.loads(r.stdout)


def build_probe():
    """Compile the exam probe once; the screen's own builder is what it runs."""
    if os.path.isdir(PROBE):
        shutil.rmtree(PROBE)
    r = subprocess.run(['npx', 'vite', 'build', '--ssr', 'tests/examprobe.ts', '--outDir', '.probe',
                        '--logLevel', 'error'], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('FAIL: the exam probe did not build\n' + r.stdout + r.stderr)


def exams():
    """One run of the probe: each unit's exam as the screen builds it."""
    r = subprocess.run(['node', os.path.join(PROBE, 'examprobe.js')], cwd=ROOT, capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('FAIL: the exam probe did not run\n' + r.stderr)
    return json.loads(r.stdout)


def main():
    data = compiled()
    vocab, units, grammar, phrases = data['vocab'], data['units'], data['grammar'], data['phrases']
    returning, drill, marathons = data['returning'], data['drill'], data['marathons']
    global UNITS
    UNITS = sorted((str(u['id']) for u in units if str(u['id']).startswith('B1U')),
                   key=lambda x: int(x.split('U')[-1]))
    by_id = {u['id']: u for u in units}
    b1_units = [u for u in units if u['id'] in UNITS]
    earlier_words = [w for w in vocab if not str(w.get('unit') or '').startswith('B1U')]
    earlier_heads = {w['en'].strip().lower(): w['id'] for w in earlier_words}

    fails, notes = [], []

    # 1. the units exist, in order, each with what the shape promises
    if [u['id'] for u in b1_units] != UNITS:
        fails.append('the level is not %d units in order: %s' % (len(UNITS), [u['id'] for u in units if str(u['id']).startswith('B1U')]))
    for uid in UNITS:
        u = by_id.get(uid)
        if not u:
            fails.append('%s is missing from the level' % uid)
            continue
        words = [w for w in vocab if w.get('unit') == uid]
        pats = [p for p in phrases if p.get('unit') == uid]
        points = [g for g in grammar if g.get('unit') == uid]
        if not 28 <= len(words) <= 44:
            fails.append('%s has %d words, outside the 28-44 the level allows' % (uid, len(words)))
        if len(pats) != 10:
            fails.append('%s has %d patterns, not 10' % (uid, len(pats)))
        # Two is the shape. Three is allowed where a unit was completed against
        # its own source pages: B1U1 gained been/gone, B1U4 gained the present
        # perfect against the present continuous, B1U7 gained the present perfect
        # passive. Each carries six exercises of its own, so the six-exercise
        # promise per point still holds.
        if len(points) not in (2, 3):
            fails.append('%s has %d grammar points, not 2 or 3' % (uid, len(points)))
        if uid not in drill:
            fails.append('%s has no drill' % uid)
        # sections must partition the unit's own word list exactly
        ids = list(u.get('vocab_ids') or [])
        sec = [i for s in (u.get('sections') or []) for i in (s.get('vocab_ids') or [])]
        if sorted(ids) != sorted(sec):
            fails.append('%s: sections do not add up to the word list (%d vs %d)' % (uid, len(sec), len(ids)))
        if len(set(sec)) != len(sec):
            fails.append('%s: a word is in two sections' % uid)

    # 2. no B1 word teaches an A1 or A2 word again as new
    for w in vocab:
        if str(w.get('unit') or '').startswith('B1U'):
            low = w['en'].strip().lower()
            if low in earlier_heads:
                fails.append('%s (%s) is %s taught again as new' % (w['id'], w['en'], earlier_heads[low]))

    # 3. the grammar spine is unbroken
    b1g = [g for g in grammar if str(g.get('id', '')).startswith('B1G')]
    nums = sorted(int(g['id'][3:]) for g in b1g)
    if nums != list(range(1, len(nums) + 1)):
        fails.append('the B1 grammar ids are not 1..%d: %s' % (len(nums), nums))
    orders = [g.get('order') for g in b1g]
    if len(set(orders)) != len(orders):
        fails.append('two B1 grammar points share an order: %s' % orders)
    for g in b1g:
        ex = g.get('exercises') or []
        if len(ex) < 6:
            fails.append('%s has %d exercises, fewer than the six the level promises' % (g['id'], len(ex)))
        if not g.get('examples'):
            fails.append('%s has no examples' % g['id'])

    # 4. every returning list is a real review, and from an earlier level only
    for uid in UNITS:
        rows = returning.get(uid) or []
        if len(rows) < 35:
            fails.append('%s names %d returning words, under the 35 a review needs' % (uid, len(rows)))
        for r in rows:
            w = next((x for x in vocab if x['id'] == r['id']), None)
            if not w:
                fails.append('%s: returning word %s is not in the bank' % (uid, r['id']))
            elif str(w.get('unit') or '').startswith('B1U'):
                fails.append('%s: returning word %s is a B1 word' % (uid, r['id']))

    # 5. the marathon carries the whole level, once the level has one
    m = marathons.get('B1')
    if not m:
        notes.append('B1 has no marathon yet: one is built when the level is complete')
    else:
        m_units = [u['unit'] for u in m['units']]
        if m_units != UNITS:
            fails.append('the B1 marathon covers %s' % m_units)
        parts = sum(len(u['parts']) for u in m['units'])
        if parts != len(UNITS) * 4:
            fails.append('the B1 marathon has %d parts, not four per unit' % parts)

    # 5b. a word cut from a unit never comes back as an option. The list is short
    # and it is the only place a cut is recorded, because the bank has no memory
    # of what it used to hold; without it, "mark" returns as a distractor the
    # moment a hand-written item feels like it needs one.
    CUT = {'B1U5': ['mark']}
    # the probe is rebuilt here rather than reused: a cached build would check
    # the exam as it was before the last edit, which is how a check like this
    # passes while the fault it names is sitting in the data
    build_probe()
    exam_by_unit = {e['unit']: e for e in exams()}
    for uid, cut in CUT.items():
        e = exam_by_unit.get(uid)
        if not e:
            continue
        for it in e['items']:
            for opt in (it.get('options') or []):
                low = str(opt).lower().strip()
                for c in cut:
                    if low == c or low == c + 's' or low == c + 'ing':
                        fails.append('%s: a cut word (%s) is an option in "%s"' % (uid, c, it.get('prompt')))

    # 6. every exam is thirteen, five word, three grammar, two pattern, three ear
    build_probe()
    exam = {e['unit']: e for e in exams()}
    for uid in UNITS:
        e = exam.get(uid)
        if not e:
            fails.append('%s has no exam' % uid)
            continue
        if e['total'] != 13:
            fails.append('%s exam has %d items, not 13' % (uid, e['total']))
        want = {'word': 5, 'grammar': 3, 'pattern': 2, 'listen': 3}
        for k, n in want.items():
            if (e['kinds'].get(k) or 0) != n:
                fails.append('%s exam has %d %s items, not %d' % (uid, e['kinds'].get(k) or 0, k, n))
        for it in e['items']:
            opts = it['options'] or []
            if len(set(opts)) != len(opts):
                fails.append('%s: an item offers the same option twice: %r' % (uid, opts))
            if not (0 <= it['answer'] < len(opts)):
                fails.append('%s: an item\'s answer index is outside its options' % uid)
            if any(not str(o).strip() for o in opts):
                fails.append('%s: an item offers an empty option' % uid)

    # 7. answer position across the whole level, sampled the way the screen does
    dist = {0: 0, 1: 0, 2: 0, 3: 0}
    total = 0
    for _ in range(25):
        for e in exams():
            for it in e['items']:
                n = len(it['options'] or [])
                if n:
                    dist[it['answer']] = dist.get(it['answer'], 0) + 1
                    total += 1
    shutil.rmtree(PROBE, ignore_errors=True)
    share = {k: round(100.0 * v / total, 1) for k, v in sorted(dist.items())}
    for k, v in share.items():
        if v > 40.0:
            fails.append('the right answer sits in position %d for %.0f%% of the level\'s items' % (k + 1, v))

    words = len([w for w in vocab if str(w.get('unit') or '').startswith('B1U')])
    print('B1 level: %d units, %d words, %d patterns, %d grammar points, %d drills%s'
          % (len(b1_units), words, len([p for p in phrases if p.get('unit') in UNITS]),
             len(b1g), len([u for u in UNITS if u in drill]),
             (', marathon %.2f s (%d:%05.2f)' % (m['duration'], m['duration'] // 60, m['duration'] % 60)) if m else ''))
    print('exams: %s' % ' '.join('%s %d' % (u, exam[u]['total']) for u in UNITS if u in exam))
    print('answer position across %d sampled items: %s' % (total, share))
    for n in notes:
        print('  note: ' + n)
    if fails:
        print('failures: %d' % len(fails))
        for f in fails[:30]:
            print('  ' + f)
        return 1
    print('PASS: the level holds together as a level - %d units, no word taught twice, sections, exams, '
          'returning lists, drills and the marathon all agreeing.' % len(b1_units))
    return 0


if __name__ == '__main__':
    sys.exit(main())
