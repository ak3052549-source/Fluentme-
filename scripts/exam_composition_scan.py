#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Does a unit exam test one grammar point while another of its points goes untested?

C1 unit 3's exam spent all three of its grammar items on the reported passive while the unit's
second point - the reported passive with get and the causative chain - was never asked. The
items carried no point id, so nothing in the app could tell they were the same point, and the
composition rule only ran for units without a stored exam.

This maps each stored grammar item back to a grammar point by its own words: an item belongs to
the point whose exercises carry the sentences in its options. Then it reports every unit whose
exam draws its grammar items from fewer points than the unit has with a usable exercise.

What it cannot conclude: an item rewritten so far from its exercise that no sentence matches is
unmapped, and it says so rather than guessing. A unit where the second point's only exercises
are kinds an exam cannot present is reported too - that is a real imbalance, but the fix for it
is authoring, not composition.

Run: python3 scripts/exam_composition_scan.py [--list]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def load(pattern):
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, pattern))):
        text = io.open(path, encoding='utf-8').read()
        m = re.search(r'=\s*(\[[\s\S]*\])\s*;?\s*$', text)
        if not m:
            continue
        try:
            arr = json.loads(m.group(1))
        except ValueError:
            continue
        out.append((os.path.basename(path), arr))
    return out


def norm(s):
    return re.sub(r'[^a-z ]', ' ', (s or '').lower()).split()


def main():
    listing = '--list' in sys.argv
    grammar = []
    for _, arr in load('*grammar.ts'):
        grammar.extend([g for g in arr if isinstance(g, dict) and g.get('unit')])
    usable = lambda ex: ex.get('kind') in ('choice', 'answer', 'say')
    by_unit = {}
    for g in grammar:
        by_unit.setdefault(g['unit'], []).append(g)

    rows = []
    for name, arr in load('*exam.ts'):
        if not arr or not isinstance(arr[0], dict):
            continue
        unit = re.match(r'([a-z0-9]+)exam\.ts$', name)
        if not unit:
            continue
        u = unit.group(1).upper()
        items = [it for it in arr if it.get('kind') == 'grammar']
        if not items:
            continue
        points = [g for g in by_unit.get(u, []) if any(usable(ex) for ex in (g.get('exercises') or []))]
        if len(points) < 2:
            continue
        ids = []
        for it in items:
            hit = None
            for g in points:
                if it.get('pointId') == g.get('id'):
                    hit = g['id']
                    break
            if not hit:
                words = set(norm(' '.join(it.get('options') or [])))
                for g in points:
                    for ex in g.get('exercises') or []:
                        if words & set(norm(' '.join(ex.get('options') or []))) == set(norm(' '.join(ex.get('options') or []))) and norm(' '.join(ex.get('options') or [])):
                            hit = g['id']
                            break
                    if hit:
                        break
            ids.append(hit)
        distinct = {i for i in ids if i}
        if len(distinct) < 2:
            rows.append((u, len(items), len(points), sorted(distinct), sum(1 for i in ids if not i)))
    if listing:
        for u, n, p, distinct, unmapped in rows:
            print('  %s: %d grammar item(s), %d point(s) usable, drawn from %s, %d unmapped'
                  % (u, n, p, ', '.join(distinct) or 'none', unmapped))
    print('exam_composition_scan: %d unit exam(s) whose authored grammar items come from fewer '
          'than two of the unit\'s points. It reads the authored files, not the exam the app builds: '
          'balanceGrammar() in UnitExam.tsx substitutes an item from an uncovered point at build '
          'time, so a unit listed here may still be balanced when it is sat. What the row means is '
          'that the authored exam alone would not be. It maps an item to a point by its own '
          'sentences, so an item rewritten away from its exercise is unmapped and counted as such, '
          'not guessed.' % len(rows))
    return 1 if rows else 0


if __name__ == '__main__':
    sys.exit(main())
