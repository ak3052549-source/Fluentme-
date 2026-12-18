#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No two lines of one dialogue may share a run of six or more words.

Why this is not the reuse check: dialogue_reuse_test compares a line against the
sentences the unit prints outside its dialogues, so it looks outward at the cards,
the grammar box and the exercises. A dialogue that repeats itself never touches
any of those, and it passed every check we had. Unit 33 had lines 12 and 14
identical, and unit 14 had two pairs, D256:15 and D256:16 and D257:5 and D257:6.

The rule is the same six-word run, applied inside the dialogue: two lines that
share six words in order are one line written twice, whatever else surrounds it.

Units are derived from the files on disk, never typed. Naming units on the
command line enforces the rule for those units only; with no arguments every unit
is checked and the count of units that fail is printed, so the size of the backlog
is visible.
"""
import glob
import io
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
RUN = 6


def arr(path, name):
    if not os.path.exists(path):
        return None
    raw = io.open(path, encoding='utf-8').read()
    if name not in raw:
        return None
    i = raw.index(name)
    return json.JSONDecoder().raw_decode(raw[i:][raw[i:].index('= ') + 2:])[0]


PRONOUNS = {'i': 'p', 'you': 'p', 'we': 'p', 'they': 'p', 'me': 'p', 'us': 'p',
            'them': 'p', 'my': 'p', 'your': 'p', 'our': 'p', 'their': 'p'}


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return ' '.join(PRONOUNS.get(w, w) for w in s.split())


def main():
    named = set(int(a) for a in sys.argv[1:] if a.isdigit())
    strict = named if named else None
    total = 0
    strict_total = 0
    failing_units = 0
    units = sorted(int(re.search(r'c1u(\d+)dialogues\.ts$', os.path.basename(p)).group(1))
                   for p in glob.glob(os.path.join(DATA, 'c1u*dialogues.ts')))
    for n in units:
        dlg = arr(os.path.join(DATA, 'c1u%ddialogues.ts' % n), 'export const C1U%d_DIALOGUES = ' % n) or []
        hits = []
        for d in dlg:
            lines = [(i, canon(l.get('en')), l.get('en', ''))
                     for i, l in enumerate(d['lines'], 1)]
            for a in range(len(lines)):
                for b in range(a + 1, len(lines)):
                    ia, ca, ta = lines[a]
                    ib, cb, tb = lines[b]
                    if not ca or not cb:
                        continue
                    if unit_files.longest_shared_run(ca, cb) >= RUN:
                        hits.append((d['id'], ia, ib, ta[:70], tb[:70]))
        if hits:
            total += len(hits)
            failing_units += 1
            enforced = (strict is None) or bool(strict and n in strict)
            if enforced:
                strict_total += len(hits)
            print('%s c1u%d: %d pair(s) of lines in one dialogue share six words' % (
                'FAIL' if enforced else 'known', n, len(hits)))
            if enforced:
                for did, ia, ib, ta, tb in hits:
                    print('  %s:%d and %s:%d: %s | %s' % (did, ia, did, ib, ta, tb))
    if strict_total:
        print('FAIL: %d pair(s) of lines in the units named on the command line repeat each other'
              % strict_total)
        return 1
    print('dialogue_selfrepeat_test: checked %d units, %d unit(s) with a repeated pair, %d pair(s)'
          % (len(units), failing_units, total))
    return 0


if __name__ == '__main__':
    sys.exit(main())
