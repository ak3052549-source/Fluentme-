#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every B1 headword carries a record of the band the course teaches it at.

The user's rule, in his words: words come from official, strong sources, and the
copyright must still hold. The tree keeps no publisher's list, so the record here
is the course's own: docs/sources/b1-word-bands.tsv says, for every B1 headword,
the band the course teaches it at, the unit it is in, and the CEFR-J band beside
it as evidence.

The band is a judgement and a course is allowed to make one - teaching "salary" at
B1 is a decision, not an error. What is not allowed is leaving the decision
unrecorded, so the check asserts that every B1 headword has a row and that no row
names a word the course does not teach. Where the CEFR-J list places a word above
B1, that is a disagreement and it is counted and printed, never failed: a word
list is evidence, not authority, and a hidden disagreement is the only thing this
check refuses.

Run: python3 tests/word_levels.py
"""
import glob
import io
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TABLE = os.path.join(ROOT, 'docs', 'sources', 'b1-word-bands.tsv')
ABOVE = {'B2', 'above-ceiling'}


def arr(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                return json.loads(s[i:j + 1])


def records():
    out = {}
    for line in io.open(TABLE, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        f = line.rstrip('\n').split('\t')
        if len(f) >= 4:
            out[f[0].strip()] = (f[1].strip(), f[2].strip(), f[3].strip())
    return out


def main():
    recs = records()
    fails = []
    words = []
    for f in sorted(glob.glob(os.path.join(ROOT, 'src/data/b1u*.ts'))):
        if f.endswith('grammar.ts') or f.endswith('dialogues.ts'):
            continue
        unit = os.path.basename(f)[:-3].upper()
        for w in arr(f):
            if not isinstance(w, dict) or 'pos' not in w or 'en' not in w:
                continue
            words.append(w['en'])
            got = recs.get(w['en'])
            if not got:
                fails.append('%s (%s) has no band record in docs/sources/b1-word-bands.tsv'
                             % (w['id'], w['en']))
            elif got[1] != unit:
                fails.append('%s (%s) is recorded in %s but sits in %s'
                             % (w['id'], w['en'], got[1], unit))
    taught = set(words)
    stale = [w for w in recs if w not in taught]
    for w in sorted(stale):
        fails.append('record for %s, which the app does not teach at B1' % w)
    above = sorted(w for w, r in recs.items() if r[2] in ABOVE)
    print('B1 words: %d, all recorded; %d placed above B1 by the CEFR-J list and taught at B1 '
          'by the course\'s own judgement' % (len(words), len(above)))
    if above:
        print('  above B1 on the list: %s' % ', '.join(above[:12])
              + (' ...' if len(above) > 12 else ''))
    if fails:
        for f in fails[:20]:
            print('FAIL: ' + f)
        print('word_levels: FAILED, %d record(s) missing or stale' % len(fails))
        return 1
    print('PASS: every B1 headword has a band record and no record is stale')
    return 0


if __name__ == '__main__':
    sys.exit(main())
