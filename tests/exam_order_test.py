#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The exam reads 5 word, 3 grammar, 2 pattern, 3 listening, in that order.

The section check counts items; it never looks at where they sit. Unit 1 put its
third grammar item at position 13, after the listening items, and every check
passed, because a learner meeting the exam sees an order and no check was
reading it.

This check reads the kinds in file order and fails any unit whose sequence is not
the shape. It says nothing about whether the items are good.
"""
import glob
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
SHAPE = ['word'] * 5 + ['grammar'] * 3 + ['pattern'] * 2 + ['listen'] * 3


def items(path):
    raw = io.open(path, encoding='utf-8').read()
    i = raw.find('= [')
    if i < 0:
        return []
    return json.JSONDecoder().raw_decode(raw[i + 2:])[0]


bad = []
files = sorted(glob.glob(os.path.join(DATA, 'c1u*exam.ts')))
for path in files:
    got = [i.get('kind') for i in items(path)]
    if got != SHAPE:
        bad.append((os.path.basename(path), got))

print('exam_order_test: %d exam file(s) checked against the 5/3/2/3 order' % len(files))
for name, got in bad:
    print('  %s: %s' % (name, ', '.join(str(k) for k in got)))
if bad:
    print('FAIL: %d unit(s) do not read 5 word, 3 grammar, 2 pattern, 3 listening' % len(bad))
    sys.exit(1)
