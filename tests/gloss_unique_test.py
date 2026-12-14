# -*- coding: utf-8 -*-
"""No two headwords in the bank share an Arabic gloss unless the pair is approved.

Two tiles with the same gloss teach that two different English words mean one
thing, which is wrong for light and lamp and right for baggage and luggage. One
headword may hold two senses (its own note_ar), but two headwords may not share
one primary gloss, so the check reads headwords and their `ar`, never note_ar. The
test cannot tell the two cases apart, so every shared pair has to be listed in
docs/gloss-synonyms.md with its reason, and an unlisted pair fails the build.

Run: python3 tests/gloss_unique_test.py
"""
import glob
import json
import os
import re
import sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOC = os.path.join(ROOT, 'docs/gloss-synonyms.md')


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


def approved():
    pairs = set()
    for line in open(DOC, encoding='utf-8'):
        if not line.startswith('|'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) < 3 or cells[0] == 'English' or set(cells[0]) <= set('- '):
            continue
        pairs.add(frozenset((cells[0], cells[1])))
    return pairs


def main():
    words = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        name = os.path.basename(p)
        if name in ('index.ts', 'core.ts', 'drill.ts', 'topics.ts', 'returning.ts'):
            continue
        try:
            data = arr(p)
        except Exception:
            continue
        for w in data:
            if isinstance(w, dict) and w.get('en') and w.get('ar'):
                words.append(w)
    by = defaultdict(list)
    for w in words:
        by[w['ar'].strip()].append(w)
    ok = approved()
    shared = {k: v for k, v in by.items() if len(v) > 1}
    bad = []
    for gloss, group in sorted(shared.items()):
        for i, a in enumerate(group):
            for b in group[i + 1:]:
                pair = frozenset((a['en'], b['en']))
                if pair not in ok:
                    bad.append((gloss, a['en'], a['id'], b['en'], b['id']))
    print('words %d, shared glosses %d, approved pairs %d, unapproved %d'
          % (len(words), len(shared), len(ok), len(bad)))
    for gloss, e1, i1, e2, i2 in bad:
        print('  %s: %s (%s) and %s (%s) share one gloss' % (gloss, e1, i1, e2, i2))
    if bad:
        print('FAIL: %d pair(s) share a gloss without being listed in docs/gloss-synonyms.md' % len(bad))
        return 1
    print('PASS: every shared gloss is an approved synonym pair.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
