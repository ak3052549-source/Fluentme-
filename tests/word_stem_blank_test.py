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
import io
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



BACKLOG = os.path.join(ROOT, 'docs', 'word-stem-backlog.tsv')


def backlog():
    """Word items whose stem carries no blank, found when this check was widened from C1
    to every exam file on 22 December 2026. A file that may only shrink."""
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'file':
            out.add((parts[0], parts[1]))
    return out


bad = []
files = sorted(glob.glob(os.path.join(DATA, '*exam.ts')))
if not files:
    print('word_stem_blank_test: no exam file matched, so this check has not run')
    sys.exit(1)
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
known = backlog()
new = [(n, i) for n, i, _ in bad if (n, str(i)) not in known]
stale = [k for k in known if k not in {(n, str(i)) for n, i, _ in bad}]
for n, i in stale[:20]:
    print('FAIL stale backlog row %s item %s now has a blank; remove it' % (n, i))
print('word_stem_blank_test: %d exam file(s), %d word item(s) checked, %d without a blank '
      '(%d new, %d in the backlog), %d stale row(s)'
      % (len(files), sum(1 for p in files for i in exam_items(p) if i.get('kind') == 'word'),
         len(bad), len(new), len(bad) - len(new), len(stale)))
if new or stale:
    sys.exit(1)
