#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The exam's sections run word, then grammar, then pattern, then listening.

The section check counts items; it never looks at where they sit. Unit 1 put its
third grammar item at position 13, after the listening items, and every check
passed, because a learner meeting the exam sees an order and no check was
reading it.

This check reads the kinds in file order and fails a file where a section starts
before the one before it has finished - a grammar item after a listening item, a
word item after a pattern item - or where one of the four sections is missing. It
says nothing about whether the items are good, and nothing about how many each
section has.

It asserted the exact C1 shape, 5/3/2/3, until 22 December 2026. Widened to every
exam file, that failed all 40 B2 files at once, because B2's exam is built with six
word items and two grammar items: 6/2/2/3, in all forty units, identically. Forty
files with one shape is a design, not forty accidents, and pinning C1's counts
would have made this check demand that B2's exams be rewritten. The order is the
thing a learner sees and the thing unit 1 got wrong, so the order is what it
asserts; the counts are printed for the record and nothing depends on them.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files

ORDER = ['word', 'grammar', 'pattern', 'listen']


def declares_points(path):
    """Whether the unit this exam belongs to teaches a grammar point at all.

    A unit the band plan empties has no point, so its exam has no grammar item and
    requiring one would demand the exam ask what the unit does not teach. Read from
    the unit's own grammar file; a file that is missing or will not load counts as
    teaching a point, so nothing is loosened by not knowing.
    """
    g = path[:-len('exam.ts')] + 'grammar.ts'
    if not os.path.exists(g):
        return True
    try:
        boxes = unit_files.load(g)
    except (ValueError, IndexError):
        return True
    return any(isinstance(b, dict) and b.get('title_en') for b in boxes)


def items(path):
    try:
        return unit_files.load(path)
    except (ValueError, IndexError):
        return []


bad = []
shapes = {}
files = [path for _, path in unit_files.paths('exam')]
if not files:
    print('exam_order_test: FAIL -- no exam file matched, so this check asserted nothing')
    sys.exit(1)
for path in files:
    name = os.path.basename(path)
    got = [i.get('kind') for i in items(path)]
    shapes.setdefault('/'.join(got), []).append(name)
    required = [k for k in ORDER if k != 'grammar' or declares_points(path)]
    missing = [k for k in required if k not in got]
    if missing:
        bad.append((name, 'no %s item' % ' or '.join(missing)))
        continue
    rank = [ORDER.index(k) if k in ORDER else -1 for k in got]
    if -1 in rank:
        bad.append((name, 'an item whose kind is not one of the four sections: %s'
                    % ', '.join(str(k) for k in got)))
    elif rank != sorted(rank):
        bad.append((name, ', '.join(str(k) for k in got)))

print('exam_order_test: %d exam file(s) checked for the order of their four sections' % len(files))
for shape, names in sorted(shapes.items(), key=lambda kv: -len(kv[1])):
    counts = {}
    for k in shape.split('/'):
        counts[k] = counts.get(k, 0) + 1
    print('  %2d file(s) read %s' % (len(names), ', '.join('%d %s' % (counts[k], k) for k in ORDER if k in counts)))
for name, why in bad:
    print('  %s: %s' % (name, why))
if bad:
    print('FAIL: %d exam file(s) do not run word, grammar, pattern, listening in that order' % len(bad))
    sys.exit(1)
