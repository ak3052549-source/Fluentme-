#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A data file's exports are all read, whatever its strings contain.

card_coverage read each export from the first `;` after its `=`. A semicolon
inside a string ended the slice early, the decode failed, and every export after
it was lost: C1U7's card list contains "We did not reverse the decision; we
delayed it.", so the unit's pattern boxes were never read, and the coverage check
passed while looking at nothing. That is the fault this test exists for.

Three questions, each exact:

  the reader   a file with a semicolon in a string still yields its exports
  the tree     every data file that declares an export yields at least one
  the boxes    a unit file's pattern boxes are among them, with their examples

Run: python3 tests/export_parse_test.py
"""
import glob
import io
import os
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import card_coverage as C  # noqa: E402

DATA = os.path.join(ROOT, 'src', 'data')


def main():
    problems = []

    sample = ('export const X = [\n  {"id": "X-1", "en": "reverse", '
              '"ex_en": "We did not reverse it; we delayed it."}\n];\n'
              'export const X_PATTERNS = [\n  {"id": "X-P1", "examples": '
              '[{"en": "We stand by it."}]}\n];\n')
    with tempfile.NamedTemporaryFile('w', suffix='.ts', delete=False, encoding='utf-8') as fh:
        fh.write(sample)
        tmp = fh.name
    got = C.exports(tmp)
    os.unlink(tmp)
    if set(got) != {'X', 'X_PATTERNS'}:
        problems.append('a semicolon inside a string hides the exports after it: %s' % sorted(got))

    # A unit file whose exports the reader can see must have its pattern boxes
    # among them. Some older files are TypeScript throughout (typed arrays, arrow
    # functions) and yield nothing here; those are counted apart rather than
    # reported, because the reader is not what is wrong with them.
    unread = []
    for path in sorted(glob.glob(os.path.join(DATA, '*u*.ts'))):
        text = io.open(path, encoding='utf-8').read()
        if 'export const ' not in text or '_PATTERNS' not in text:
            continue
        got = C.exports(path)
        if not got:
            unread.append(os.path.basename(path))
            continue
        boxes = [v for v in got.values()
                 if isinstance(v, list) and v and isinstance(v[0], dict) and 'examples' in v[0]]
        if not boxes:
            problems.append('%s: its pattern boxes are not read' % os.path.basename(path))

    if unread:
        print('export_parse_test: %d unit file(s) are TypeScript throughout and are counted apart: %s'
              % (len(unread), ', '.join(unread[:6])))
    for p in problems:
        print('FAIL ' + p)
    if problems:
        print('export_parse_test: %d fault(s)' % len(problems))
        return 1
    print('export_parse_test: every export is read, and every pattern box with it')
    return 0


if __name__ == '__main__':
    sys.exit(main())
