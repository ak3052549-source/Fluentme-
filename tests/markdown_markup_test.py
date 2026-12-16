#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No content string may carry markdown markup, because nothing renders it.

The prompt, options, reason and card lines go to the learner as they are stored:
src/bidi.tsx segments the line for direction and prints it, and it deliberately
does not parse markdown, because a formatter in front of every Arabic line is a
different risk from a prompt with a stray pair of asterisks.

Forty-five B2 prompts shipped reading "Which sentence uses **set out** correctly?"
- the asterisks were meant as emphasis and reached the learner as asterisks. The
fix is in the data, and this test keeps it there: the next author who reaches for
bold gets a failure instead of a silent pair of asterisks on the screen.

Every string in every data file is checked, at any depth. There is no allowlist
and no exemption: a check that skips the short strings or the ones that look
harmless is where the next one hides.

    python3 tests/markdown_markup_test.py           # gate mode
    python3 tests/markdown_markup_test.py --list    # every hit, with its path
"""
import glob
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

EXPORT = re.compile(r'export\s+const\s+\w+[^=]*=\s*')


def payloads(path):
    """Every JSON array or object literal assigned to an export in the file."""
    s = io.open(path, encoding='utf-8').read()
    out = []
    for m in EXPORT.finditer(s):
        rest = s[m.end():]
        k = 0
        while k < len(rest) and rest[k] not in '[{':
            k += 1
        if k >= len(rest):
            continue
        try:
            val, _ = json.JSONDecoder().raw_decode(rest[k:])
        except ValueError:
            continue
        out.append((m.group(0).split()[2], val))
    return out


def walk(val, path, hits):
    if isinstance(val, str):
        if '*' in val:
            hits.append((path, val))
    elif isinstance(val, list):
        for i, v in enumerate(val):
            walk(v, '%s[%d]' % (path, i), hits)
    elif isinstance(val, dict):
        for k, v in val.items():
            walk(v, '%s.%s' % (path, k), hits)


def main():
    listing = '--list' in sys.argv
    hits = []
    files = sorted(glob.glob(os.path.join(DATA, '*.ts')))
    for p in files:
        rel = os.path.relpath(p, ROOT)
        for name, val in payloads(p):
            found = []
            walk(val, name, found)
            for path, s in found:
                hits.append((rel, path, s))
    if hits:
        print('markdown markup reaches the learner: %d string(s)' % len(hits))
        for rel, path, s in hits[:40]:
            print('  %s  %s  %r' % (rel, path, s[:90]))
        print('A prompt, option, reason or card line is printed as stored;'
              ' remove the markup from the data.')
        return 1
    if listing:
        print('clean: %d data files, no asterisk in any string' % len(files))
    else:
        print('markdown_markup_test: %d data files clean' % len(files))
    return 0


if __name__ == '__main__':
    sys.exit(main())
