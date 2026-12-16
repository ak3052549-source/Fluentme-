#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One word for one thing inside a unit.

The Arabic fifth read's largest count, and its least serious: a card's gloss and its own
example, or its unit's dialogue, using different Arabic words for the same English term.
Each line is correct on its own, so no per-line check sees it; only a reader holding the
whole unit does.

docs/b2/terms.tsv records the decision: for each term, the Arabic the level uses and the
renderings it does not. A rejected rendering anywhere in a unit's Arabic fails.

    python3 tests/term_consistency_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')
LANG = os.path.join(DATA, 'lang', 'ar')
TERMS = os.path.join(ROOT, 'docs', 'b2', 'terms.tsv')


def rows():
    out = []
    for line in io.open(TERMS, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3:
            out.append((p[0], p[1], [r for r in p[2].split(';') if r.strip()]))
    return out


def main():
    bad = []
    for n in range(1, 41):
        fields = []
        for name in ('b2u%d.ts' % n, 'b2u%ddialogues.ts' % n, 'b2u%dexam.ts' % n):
            path = os.path.join(DATA, name)
            if os.path.exists(path):
                fields.append(io.open(path, encoding='utf-8').read())
        lang = os.path.join(LANG, 'b2u%d.ts' % n)
        if os.path.exists(lang):
            fields.append(io.open(lang, encoding='utf-8').read())
        blob = '\n'.join(fields)
        for term, approved, rejected in rows():
            for r in rejected:
                if r.strip() and re.search(r'(?<![\u0621-\u064A])' + re.escape(r.strip()) + r'(?![\u0621-\u064A])', blob):
                    bad.append(('B2U%d' % n, term, r.strip(), approved))
    if bad:
        print('term_consistency_test: %d rendering(s) a unit does not use' % len(bad))
        for unit, term, r, approved in bad[:40]:
            print('  %s %s: %r where the level says %r' % (unit, term, r, approved))
        return 1
    print('term_consistency_test: every unit uses one rendering for each term')
    return 0


if __name__ == '__main__':
    sys.exit(main())
