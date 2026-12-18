#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every word item's stem carries a blank.

A word item asks the learner to supply a word, so the stem has to leave a
gap: three units in a row shipped word items whose stem was a statement and
whose question was "which word names that", which is a weaker and different
item. This check reads every exam file in the tree and fails any word item
whose stem has no blank.

It does not judge whether the blank is well placed, or whether the answer is
the only word that fits; a reader does that.
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BLANK = re.compile(r'(_{2,}|…|\.\.\.)')


def exam_items(path):
    raw = open(path, encoding='utf-8').read()
    i = raw.find('= [')
    if i < 0:
        return []
    return json.JSONDecoder().raw_decode(raw[i + 2:])[0]


bad = []
files = sorted(glob.glob(os.path.join(DATA, 'c1u*exam.ts')))
for path in files:
    name = os.path.basename(path)
    try:
        items = exam_items(path)
    except Exception as e:
        bad.append((name, 0, 'unreadable: %s' % e))
        continue
    for n, item in enumerate(items, 1):
        if item.get('kind') != 'word':
            continue
        stem = item.get('prompt') or item.get('q') or ''
        if not BLANK.search(stem):
            bad.append((name, n, stem[:70]))

print('word_stem_blank_test: %d exam file(s), %d word item(s) checked'
      % (len(files), sum(1 for p in files for i in exam_items(p) if i.get('kind') == 'word')))
for name, n, stem in bad:
    print('  %s item %d: no blank in the stem: %s' % (name, n, stem))
if bad:
    print('FAIL: %d word item(s) with no blank in the stem' % len(bad))
    sys.exit(1)
