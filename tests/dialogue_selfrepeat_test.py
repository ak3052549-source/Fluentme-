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

It walked c1u*dialogues.ts until 22 December 2026, so the rule had never been
asked of B2's or C2's dialogues - and most of the tree's dialogues are not C1's.
It now reads every dialogue file the tree has. Pairs found are recorded in
docs/dialogue-selfrepeat-backlog.tsv, which may only shrink: a pair that is no
longer there fails the check as a stale row, and a pair that is not in the file
fails as new.
"""
import io
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs', 'dialogue-selfrepeat-backlog.tsv')
RUN = 6


PRONOUNS = {'i': 'p', 'you': 'p', 'we': 'p', 'they': 'p', 'me': 'p', 'us': 'p',
            'them': 'p', 'my': 'p', 'your': 'p', 'our': 'p', 'their': 'p'}


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return ' '.join(PRONOUNS.get(w, w) for w in s.split())


def backlog():
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3 and parts[0] != 'dialogue':
            out.add((parts[0], parts[1], parts[2]))
    return out


def main():
    files = unit_files.paths('dialogues')
    if not files:
        print('dialogue_selfrepeat_test: FAIL -- no dialogue file matched, so this check asserted nothing')
        return 1
    known = backlog()
    found = set()
    scenes = 0
    for key, path in files:
        try:
            dlg = unit_files.load(path)
        except (ValueError, IndexError):
            print('  %s: could not be read' % os.path.basename(path))
            continue
        for d in dlg:
            scenes += 1
            lines = [(i, canon(l.get('en')), l.get('en', ''))
                     for i, l in enumerate(d.get('lines') or [], 1)]
            for a in range(len(lines)):
                for b in range(a + 1, len(lines)):
                    ia, ca, ta = lines[a]
                    ib, cb, tb = lines[b]
                    if not ca or not cb:
                        continue
                    if unit_files.longest_shared_run(ca, cb) >= RUN:
                        found.add((d['id'], str(ia), str(ib)))
                        if (d['id'], str(ia), str(ib)) not in known:
                            print('FAIL %s:%d and %s:%d share six words: %s | %s'
                                  % (d['id'], ia, d['id'], ib, ta[:70], tb[:70]))
    new = found - known
    stale = known - found
    for did, ia, ib in sorted(stale):
        print('FAIL stale row %s:%s and %s:%s -- no longer repeats, remove it from the backlog'
              % (did, ia, did, ib))
    print('dialogue_selfrepeat_test: %d dialogue file(s), %d scene(s), %d pair(s) of lines share six words (%d new, %d in the backlog, %d stale)'
          % (len(files), scenes, len(found), len(new), len(known & found), len(stale)))
    if new or stale:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
