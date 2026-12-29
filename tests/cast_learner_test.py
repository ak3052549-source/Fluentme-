#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Who is the learner in this dialogue, and does the cast say so once?

The learner's part is the one row the audio work turns on: if it carries a woman's
voice, every line the learner hears himself say is wrong. Until 29 December the cast
carried that fact in prose - "the learner's part", "the learner own part (anta)" - and
a program had to guess at it. It guessed wrong twice in one night: 139 dialogues had
more than one row whose reason mentioned the learner, and 84 had none, while the number
of learner rows that were "still a woman's voice" came out as 242 and was really a
reading of prose.

So the fact is a field now: a fifth column on each cast row, `learner`, set from the one
label that means the learner - أنت. This test holds it to that:

  * no dialogue has two learner rows;
  * a row marked learner is the row whose on-screen label is أنت, and vice versa;
  * every dialogue with no learner row is counted and named by level, because a level
    that labels its speakers by name has no learner row and the count must say so
    rather than report zero as if it were clean.

Run: python3 tests/cast_learner_test.py
"""
import collections
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAST = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')


def labels():
    t = open(os.path.join(ROOT, 'src', 'listening.ts'), encoding='utf-8').read()
    i = t.index('export const LISTEN_ROLES')
    body = t[i:i + 60000]
    out = {}
    for m in re.finditer(r"(D\d+):\s*\{([^}]*)\}", body):
        out[m.group(1)] = {k.upper(): v for k, v in re.findall(r"(\w+):\s*'([^']*)'", m.group(2))}
    return out


def level(did):
    n = int(did[1:])
    return 'A1' if n <= 44 else 'A2' if n <= 68 else 'B1' if n <= 95 else 'B2' if n <= 164 else 'C1' if n <= 279 else 'C2'


def main():
    lab = labels()
    rows = collections.defaultdict(list)
    for line in open(CAST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) < 5 or p[0] == 'Dialogue':
            continue
        rows[p[0]].append(p)
    bad = []
    none = collections.Counter()
    for did, rs in rows.items():
        marked = [r for r in rs if len(r) > 4 and r[4] == 'learner']
        if len(marked) > 1:
            bad.append('%s has %d learner rows' % (did, len(marked)))
        for r in rs:
            is_learner = len(r) > 4 and r[4] == 'learner'
            lab_is = lab.get(did, {}).get(r[1], '') == 'أنت'
            if is_learner != lab_is:
                bad.append('%s %s is marked %s but its label is %r'
                           % (did, r[1], 'learner' if is_learner else 'not the learner',
                              lab.get(did, {}).get(r[1], '')))
        if not marked:
            none[level(did)] += 1
    for b in bad[:10]:
        print('FAIL ' + b)
    if bad:
        return 1
    print('ok: %d dialogue(s), one learner row where the label says أنت and none elsewhere'
          % len(rows))
    print('no learner row: ' + ', '.join('%s %d' % (k, none[k]) for k in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')))
    return 0


if __name__ == '__main__':
    sys.exit(main())
