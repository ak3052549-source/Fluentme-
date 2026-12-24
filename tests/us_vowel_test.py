#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every "ah" a note writes must be the American vowel, not the British one.

Ahmed, 24 Dec 2026: British forms were getting into an American course - clerk,
grasp, behalf, nasty, halfway, stratum, craftsmanship, assault - and each one is
a word where British and American disagree. The respelling is where it shows:
"ah" is /ɑ/, and American often has the short a /æ/ where British has the long
one.

The reference is CMUdict, the American pronouncing dictionary, first entry per
word, stress stripped: docs/us-pron-ref.tsv, generated from /downloads/cmudict.dict
and committed so the check does not depend on a file outside the repo. British
spellings are looked up through their American form when the snapshot was built.

  python3 tests/us_vowel_test.py
"""
import glob
import io
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = os.path.join(ROOT, 'docs', 'us-pron-ref.tsv')
NOTES = os.path.join(ROOT, 'docs', '*-letter-notes.tsv')


def reference():
    out = {}
    for line in io.open(REF, encoding='utf-8').read().splitlines():
        if not line or line.startswith('#'):
            continue
        cells = line.split('\t')
        if len(cells) >= 2:
            out[cells[0]] = None if cells[1] == 'MISSING' else cells[1].split()
    return out


def notes():
    rows = []
    for path in sorted(glob.glob(NOTES)):
        for line in io.open(path, encoding='utf-8').read().splitlines():
            if not line.strip() or line.startswith('#'):
                continue
            cells = line.split('\t')
            if len(cells) >= 3:
                rows.append((cells[0], cells[1], cells[2]))
    return rows


def main():
    ref = reference()
    rows = notes()
    bad = []
    unchecked = []
    claims = 0
    for unit, word, note in rows:
        if ':' not in note:
            continue
        respell = note.rsplit(':', 1)[1].upper()
        if 'AH' not in respell:
            continue
        claims += 1
        phones = ref.get(word)
        if phones is None:
            if word in ref:
                bad.append('%s (%s): writes AH but has no American reference entry' % (word, unit))
            else:
                bad.append('%s (%s): writes AH but is not in the reference at all' % (word, unit))
            continue
        if 'AA' not in phones:
            bad.append('%s (%s): writes AH (%s) where American is %s' % (word, unit, respell, ' '.join(phones)))
    for word, phones in ref.items():
        if phones is None:
            unchecked.append(word)
    for b in bad:
        print('FAIL ' + b)
    print('us_vowel_test: %d AH claim(s) checked against %d American entries, %d problem(s)'
          % (claims, len([v for v in ref.values() if v]), len(bad)))
    if unchecked:
        print('not in the reference (no vowel claim was made on them): ' + ', '.join(sorted(unchecked)))
    if bad:
        return 1
    print('PASS: every AH a note writes is a vowel American actually has')
    return 0


if __name__ == '__main__':
    sys.exit(main())
