#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply exact-string edits and refuse to skip one.

Written because a hand-rolled loop did this: it wrote a replacement only when the
old string appeared exactly once, and skipped the rest in silence while the commit
message said all four had been applied. A skip that says nothing is the same fault
as a check that passes without looking.

This refuses the whole run on the first string that does not appear exactly once, and
prints the count it found, so the failure is loud and the message cannot be written
before the numbers are.

    python3 scripts/apply_edits.py edits.tsv        # file<TAB>old<TAB>new per line
"""
import io
import sys


def main():
    if len(sys.argv) != 2:
        print('usage: apply_edits.py edits.tsv')
        return 2
    rows = []
    for line in io.open(sys.argv[1], encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) != 3:
            print('FAIL: a row must be file, old, new: %r' % line[:60])
            return 1
        rows.append(tuple(parts))
    texts = {}
    for path, old, new in rows:
        if path not in texts:
            texts[path] = io.open(path, encoding='utf-8').read()
        n = texts[path].count(old)
        if n != 1:
            print('FAIL: %s: the old string appears %d times, not once: %r'
                  % (path, n, old[:60]))
            return 1
        texts[path] = texts[path].replace(old, new)
    for path, text in texts.items():
        io.open(path, 'w', encoding='utf-8').write(text)
    print('applied %d edit(s) across %d file(s)' % (len(rows), len(texts)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
