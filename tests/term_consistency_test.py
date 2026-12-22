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
sys.path.insert(0, HERE)
import unit_files as U  # noqa: E402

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


BACKLOG = os.path.join(ROOT, 'docs', 'term-consistency-backlog.tsv')


def backlog():
    """The term renderings the tree already carries, as unit/term rows.

    A file that may only shrink: a row whose rendering is gone fails, so the file is
    pruned rather than kept.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out.add((parts[0], parts[1]))
    return out


def main():
    bad = []
    siblings = {}
    for kind in ('card', 'dialogues', 'exam'):
        for key, path in U.paths(kind):
            siblings.setdefault(key, []).append(path)
    for unit_key in sorted(siblings):
        unit = unit_key.upper()
        fields = [io.open(p, encoding='utf-8').read() for p in siblings[unit_key]]
        lang = os.path.join(LANG, unit_key + '.ts')
        if os.path.exists(lang):
            fields.append(io.open(lang, encoding='utf-8').read())
        blob = '\n'.join(fields)
        for term, approved, rejected in rows():
            for r in rejected:
                if r.strip() and re.search(r'(?<![\u0621-\u064A])' + re.escape(r.strip()) + r'(?![\u0621-\u064A])', blob):
                    bad.append((unit, term, r.strip(), approved))
    known = backlog()
    new = [b for b in bad if (b[0], b[1]) not in known]
    stale = [k for k in known if k not in {(b[0], b[1]) for b in bad}]
    for unit, term, r, approved in new[:40]:
        print('FAIL %s %s: %r where the level says %r' % (unit, term, r, approved))
    for unit, term in stale[:20]:
        print('FAIL stale backlog row %s %s no longer renders differently; remove it'
              % (unit, term))
    print('term_consistency_test: %d unit(s) read, %d rendering(s) a unit does not use '
          '(%d new, %d in the backlog), %d stale row(s)'
          % (len(siblings), len(bad), len(new), len(bad) - len(new), len(stale)))
    if new or stale:
        return 1

    return 0


if __name__ == '__main__':
    sys.exit(main())
