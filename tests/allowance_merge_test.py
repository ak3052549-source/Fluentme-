#!/usr/bin/env python3
"""A rebuild of one dialogue must not erase the allowances of another.

The allowances file is the reviewable record of every tolerance a build takes.
`write_allowances` in scripts/generate_dialogue_audio.py used to keep only the
`word` rows and the rows it was writing in that run, so re-recording one dialogue
in a unit silently deleted the dialogue allowances recorded for the rest of it -
B2U3's D104-02-B row disappeared when D102 was rebuilt on 29 December.

This runs the writer twice, in the same unit, with a different clip each time, and
requires both rows to be in the file at the end. It also requires a second write
of the same clip to replace that row rather than duplicate it.

Run: python3 tests/allowance_merge_test.py
"""
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, os.path.join(ROOT, 'tests'))

import generate_dialogue_audio as G  # noqa: E402

UNIT = 'zzallow'


def main():
    d = os.path.join(ROOT, 'audio', UNIT.lower())
    shutil.rmtree(d, ignore_errors=True)
    try:
        G.write_allowances([('D1-01-A.mp3', 'one', 'one | x', UNIT)])
        first = open(os.path.join(d, 'asr-allowances.tsv'), encoding='utf-8').read()
        G.write_allowances([('D2-01-A.mp3', 'two', 'two | y', UNIT)])
        second = open(os.path.join(d, 'asr-allowances.tsv'), encoding='utf-8').read()
        G.write_allowances([('D2-01-A.mp3', 'two', 'two | y', UNIT)])
        third = open(os.path.join(d, 'asr-allowances.tsv'), encoding='utf-8').read()
    finally:
        shutil.rmtree(d, ignore_errors=True)

    rows = [r for r in second.splitlines() if r.strip() and not r.startswith('unit\t')]
    print('after the first write: %d row(s)' % (len([r for r in first.splitlines() if r.strip()]) - 1))
    print('after the second write: %d row(s)' % len(rows))
    print('after writing the same clip again: %d row(s)' % len([r for r in third.splitlines() if r.strip() and not r.startswith('unit\t')]))
    if len(rows) != 2:
        print('FAIL: the second write left %d row(s); the first clip\'s allowance was erased' % len(rows))
        return 1
    if len([r for r in third.splitlines() if r.strip() and not r.startswith('unit\t')]) != 2:
        print('FAIL: writing the same clip twice duplicated its row')
        return 1
    print('ok: a rebuild keeps the other rows, and re-writing one clip replaces its own row')
    return 0


if __name__ == '__main__':
    sys.exit(main())
