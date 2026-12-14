# -*- coding: utf-8 -*-
"""No two headwords in the bank share an Arabic gloss, and none looks like another.

Two tiles with the same gloss teach that two different English words mean one
thing, which is wrong for light and lamp and right for baggage and luggage. One
headword may hold two senses (its own note_ar), but two headwords may not share
one primary gloss, so the check reads headwords and their `ar`, never note_ar. The
test cannot tell the two cases apart, so every shared pair has to be listed in
docs/gloss-synonyms.md with its reason, and an unlisted pair fails the build.

Two passes sit on top of the synonym check, both after stripping diacritics,
because عادة and عادةً are different strings to a program and one word to a
learner:

  equal once stripped   the pair fails unless it is a listed synonym pair.
  one edit apart        the pair fails when both words are in the same unit at
                        the same part of speech, unless it is a listed synonym
                        pair or it is on docs/gloss-lookalikes.md with a reason.
                        Everywhere else the count is noise (229 pairs share root
                        letters across the bank), so the check stays in the unit,
                        where the learner sees the two tiles side by side.

Run: python3 tests/gloss_unique_test.py
"""
import glob
import json
import os
import re
import sys
import unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOC = os.path.join(ROOT, 'docs/gloss-synonyms.md')
LOOK = os.path.join(ROOT, 'docs/gloss-lookalikes.md')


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


def listed(path):
    pairs = set()
    for line in open(path, encoding='utf-8'):
        if not line.startswith('|'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) < 3 or cells[0] == 'English' or set(cells[0]) <= set('- '):
            continue
        pairs.add(frozenset((cells[0], cells[1])))
    return pairs


def approved():
    return listed(DOC)


def lookalikes():
    return listed(LOOK)


def strip_marks(s):
    """The gloss as a learner sees it at 14px, without the marks that vanish."""
    s = unicodedata.normalize('NFC', s)
    return ''.join(c for c in s if not (0x064B <= ord(c) <= 0x0652 or ord(c) in (0x0670, 0x0640))).strip()


def one_edit(a, b):
    """0 when equal, 1 when a single insertion, deletion or substitution away, 2 otherwise."""
    if a == b:
        return 0
    if abs(len(a) - len(b)) > 1:
        return 2
    if len(a) == len(b):
        return sum(1 for x, y in zip(a, b) if x != y)
    if len(a) > len(b):
        a, b = b, a
    i = j = 0
    seen = 0
    while i < len(a) and j < len(b):
        if a[i] != b[j]:
            seen += 1
            if seen > 1:
                return 2
            j += 1
        else:
            i += 1
            j += 1
    return seen + (len(b) - j)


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
    # pass two: glosses that look the same once the diacritics are gone
    same = []
    near = []
    ok = approved()
    look = lookalikes()
    for i, a in enumerate(words):
        for b in words[i + 1:]:
            if a['en'] == b['en']:
                continue
            pair = frozenset((a['en'], b['en']))
            d = one_edit(strip_marks(a['ar']), strip_marks(b['ar']))
            if d == 0 and pair not in ok:
                same.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
            elif d == 1 and pair not in ok and pair not in look \
                    and a.get('unit') == b.get('unit') and a.get('pos') == b.get('pos'):
                near.append((a['ar'], b['ar'], a['en'], a['id'], b['en'], b['id']))
    print('look-alike pass: %d equal once stripped, %d one edit apart in one unit, %d pairs reviewed'
          % (len(same), len(near), len(look)))
    for ga, gb, e1, i1, e2, i2 in same:
        print('  %s and %s read the same: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))
    for ga, gb, e1, i1, e2, i2 in near:
        print('  %s and %s are one letter apart in one unit: %s (%s) and %s (%s)' % (ga, gb, e1, i1, e2, i2))

    if bad:
        print('FAIL: %d pair(s) share a gloss without being listed in docs/gloss-synonyms.md' % len(bad))
    if same:
        print('FAIL: %d pair(s) read as one gloss once the diacritics are stripped' % len(same))
    if near:
        print('FAIL: %d pair(s) are one edit apart in the same unit and are not on docs/gloss-lookalikes.md' % len(near))
    if bad or same or near:
        return 1
    print('PASS: every shared gloss is an approved synonym pair, no two glosses read the same once stripped, '
          'and every close pair inside a unit is on the reviewed list.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
