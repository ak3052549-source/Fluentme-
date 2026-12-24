#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No exam may put its key at one position, and no item may offer the same option twice.

The key of a multiple-choice item is a position in its option list. The app shuffles at render
(src/UnitExam.tsx, resolveStored), so a learner using the app never sees a fixed position - but
a static export, a printed paper version, or a build with the shuffle turned off all read
straight off the data, and a key that is always first is a defect in the data whatever the
renderer does with it.

Two faults, one check:
  * a unit whose every key sits at one index, or whose commonest index carries more than half
    its items, is a unit that can be passed without reading the questions;
  * an item whose options are not distinct cannot be scored correctly whatever the key says,
    because the renderer maps the key back by string.

The offenders found when this check was written are listed in docs/exam-key-backlog.tsv, which
may only shrink: a unit on the list that now passes fails as stale, so the list cannot hide a
new one and cannot outlive its reason.

Run: python3 tests/exam_key_spread_test.py [--write-backlog]
"""
import collections
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BACKLOG = os.path.join(ROOT, 'docs', 'exam-key-backlog.tsv')

failures = []


def fail(msg):
    failures.append(msg)


def items_in(path):
    s = io.open(path, encoding='utf-8').read()
    if '"answer"' not in s:
        return []
    out = []
    for m in re.finditer(r'= (\[[\s\S]*?\]);', s):
        try:
            arr = json.loads(m.group(1))
        except Exception:
            continue
        if not isinstance(arr, list):
            continue
        for it in arr:
            if isinstance(it, dict) and isinstance(it.get('answer'), int) and isinstance(it.get('options'), list):
                out.append(it)
            elif isinstance(it, dict):
                for ex in it.get('exercises') or []:
                    if isinstance(ex, dict) and isinstance(ex.get('answer'), int) and isinstance(ex.get('options'), list):
                        out.append(ex)
    return out


def unit_of(path):
    return os.path.basename(path).replace('.ts', '')


def collect():
    units = collections.defaultdict(list)
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        if os.sep + 'lang' + os.sep in path:
            continue
        # A level paper is not a unit exam. Its items are grouped here by the unit they name, so a
        # paper's three items for A2U1 used to be judged as part of A2U1's exam and could fail a unit
        # whose own exam is fine. The paper's grammar section is also built at render (LevelExam's
        # derived section), so its key positions are not in the data at all.
        if 'levelexam' in os.path.basename(path):
            continue
        got = items_in(path)
        for it in got:
            units[it.get('unit') or unit_of(path)].append(it)
    return units


def verdict(items):
    n = len(items)
    dist = collections.Counter(it['answer'] for it in items)
    top = max(dist.values())
    if len(dist) == 1:
        return 'all-one', dict(sorted(dist.items())), top, n
    if top > n / 2:
        return 'dominant', dict(sorted(dist.items())), top, n
    return 'ok', dict(sorted(dist.items())), top, n


def read_backlog():
    if not os.path.exists(BACKLOG):
        return {}
    out = {}
    for row in io.open(BACKLOG, encoding='utf-8').read().splitlines():
        if not row.strip() or row.startswith('#'):
            continue
        cells = row.split('\t')
        if cells[0] == 'unit':
            continue
        out[cells[0]] = cells[1] if len(cells) > 1 else 'listed'
    return out


def main():
    write = '--write-backlog' in sys.argv
    units = collect()
    if not units:
        fail('no exam items found at all - the glob has not run')
    listed = read_backlog()
    offenders = {}
    for unit, items in sorted(units.items()):
        kind, dist, top, n = verdict(items)
        if kind != 'ok':
            offenders[unit] = '%s %d/%d at the commonest index' % (kind, top, n)
        for it in items:
            opts = [str(o) for o in it['options']]
            if len(set(opts)) != len(opts):
                fail('%s: an item offers the same option twice (%s)' % (unit, it.get('q') or it.get('prompt')))
            if not (0 <= it['answer'] < len(opts)):
                fail('%s: an item key is not a position' % unit)
    if write:
        rows = ['# Units whose exam key is not spread. Written by tests/exam_key_spread_test.py on 21 December 2026.',
                '# The list may only shrink: a unit here that now passes fails as stale.',
                '# The app shuffles at render, so these are not gameable in the app - they are wrong in the data,',
                '# which is what a static export, a printed paper or a shuffle turned off would read.',
                'unit\treason']
        rows += ['%s\t%s' % (u, offenders[u]) for u in sorted(offenders)]
        io.open(BACKLOG, 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
        print('backlog written: %d unit(s) -> %s' % (len(offenders), BACKLOG))
        return 0 if not failures else 1
    for unit, why in sorted(offenders.items()):
        if unit not in listed:
            fail('%s: the exam key is not spread (%s)' % (unit, why))
    for unit in sorted(listed):
        if unit not in offenders:
            fail('%s: on the exam-key backlog but its key is spread now - remove the row' % unit)
    if failures:
        for f in failures:
            print('FAIL ' + f)
        print('exam_key_spread_test: %d finding(s)' % len(failures))
        return 1
    print('exam_key_spread_test: %d unit(s) with exam items; %d on the shrinking backlog; every item has distinct options and a key that is a position'
          % (len(units), len(offenders)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
