#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every B1 word we teach must be at B1 or below on both published lists.

The user's rule, in his words: words come from official, strong sources, and the
copyright must still hold. So a word is taught here only if the Cambridge B1
Preliminary list carries it (which is how every B1 word is chosen) AND the
Oxford 3000/5000 puts it at B1 or below. Where the two disagree, the word may
still be taught, but only as a named exception in docs/sources/word-levels.json
with the reason beside it: a disagreement between two published level judgements
is a fact worth recording, not something to average away.

The Oxford levels are stored as facts about our own 72 words, not as a copy of
the lists.

Run: python3 tests/word_levels.py
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OK = {'A1', 'A2', 'B1'}


def arr(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def main():
    doc = json.load(open(os.path.join(ROOT, 'docs/sources/word-levels.json'), encoding='utf-8'))
    levels = doc['oxford_levels']
    accepted = doc.get('accepted_above_b1') or {}
    fails = []
    words = 0
    for f in sorted(glob.glob(os.path.join(ROOT, 'src/data/b1u*.ts'))):
        if f.endswith('grammar.ts') or f.endswith('dialogues.ts'):
            continue
        for w in arr(f):
            if not isinstance(w, dict) or 'pos' not in w or 'en' not in w:
                continue
            en = w['en']
            words += 1
            if en not in levels:
                fails.append('%s (%s) has no recorded level: run the check that fills docs/sources/word-levels.json' % (w['id'], en))
                continue
            lv = levels[en]
            if lv not in OK and en not in accepted:
                fails.append('%s (%s) is %s on the Oxford list, above B1 and not recorded as an exception' % (w['id'], en, lv))
            if lv in OK and en in accepted:
                fails.append('%s (%s) is %s now but still listed as an exception: drop the exception' % (w['id'], en, lv))
    stale = [k for k in accepted if k not in levels]
    for k in stale:
        fails.append('exception recorded for %s, which the app does not teach' % k)
    above = sum(1 for k, v in levels.items() if v not in OK)
    print('B1 words: %d, of them %d above B1 on the Oxford list and %d recorded as exceptions'
          % (words, above, len(accepted)))
    if fails:
        for f in fails:
            print('FAIL: ' + f)
        return 1
    print('PASS: every B1 word is B1 or below on the Oxford list, or a named exception with its reason.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
