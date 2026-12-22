#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A grammar exercise may not reprint its own box.

The fault this exists to stop: unit 15 shipped exercise 2 as form 2 with one
word changed ("both teams appear to be waiting") and exercise 3 as form 3 word
for word. The exam reuse check reported the unit clean, because it compares exam
items with the practice and never compares the practice with itself. The pass
that cleaned units 1 to 12 was a pass, so the first new unit wrote the fault
again.

An exercise that is its own box's form line tests the sentence the learner has
just read, not the rule. This test compares every exercise option with the form
examples and the box's own examples: an exact match fails, and so does a correct
answer that differs from a form line by a single word.

It walked c1u*grammar.ts until 22 December 2026, so a grammar exercise reprinting
its own box had only ever been looked for in C1. It now reads every grammar file
the tree has, and findings are recorded in docs/exercise-reuse-backlog.tsv, which
may only shrink.
"""
import io
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unit_files  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BACKLOG = os.path.join(ROOT, 'docs', 'exercise-reuse-backlog.tsv')


def canon(s):
    s = (s or '').lower().replace('\u2019', "'")
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def one_word_apart(a, b):
    ta, tb = a.split(), b.split()
    if abs(len(ta) - len(tb)) > 1 or not ta or not tb:
        return False
    if len(ta) == len(tb):
        return sum(x != y for x, y in zip(ta, tb)) == 1
    short, long_ = (ta, tb) if len(ta) < len(tb) else (tb, ta)
    for i in range(len(long_)):
        if long_[:i] + long_[i + 1:] == short:
            return True
    return False


def backlog():
    out = {}
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'unit':
            out[parts[0]] = int(parts[1])
    return out


def main():
    files = unit_files.paths('grammar')
    if not files:
        print('exercise_reuse_test: FAIL -- no grammar file matched, so this check asserted nothing')
        return 1
    known = backlog()
    found = {}
    bad = []
    boxes = 0
    unreadable = []
    for key, path in files:
        try:
            g = unit_files.load(path)
        except (ValueError, IndexError):
            unreadable.append(os.path.basename(path))
            continue
        for box in g:
            boxes += 1
            forms = [canon(f.get('example')) for f in box.get('forms', [])]
            forms += [canon(e) for e in box.get('examples', [])]
            forms = [f for f in forms if f]
            for i, ex in enumerate(box.get('exercises', []), 1):
                opts = ex.get('options') or []
                ans = ex.get('answer', 0)
                for j, o in enumerate(opts):
                    c = canon(o)
                    if not c:
                        continue
                    why = None
                    if c in forms:
                        why = 'option %d reprints a form line' % (j + 1)
                    elif j == ans and any(one_word_apart(c, f) for f in forms):
                        why = 'option %d is a form line with one word changed' % (j + 1)
                    if why:
                        k = key.upper()
                        found[k] = found.get(k, 0) + 1
                        if found[k] > known.get(k, 0):
                            bad.append((k, box.get('id', '?'), i, why, o[:70]))
                        break
    for k in sorted(known):
        if found.get(k, 0) < known[k]:
            print('FAIL stale row %s: %d finding(s) where the backlog records %d' % (k, found.get(k, 0), known[k]))
            bad.append((k, '', 0, 'stale backlog row', ''))
    print('exercise_reuse_test: %d grammar file(s), %d box(es), %d exercise(s) reprint their own box (%d unit(s))'
          % (len(files) - len(unreadable), boxes, sum(found.values()), len(found)))
    if unreadable:
        print('FAIL: %d of %d grammar file(s) could not be read: %s'
              % (len(unreadable), len(files), ', '.join(unreadable)))
    for k, bid, i, what, txt in bad:
        print('  %s %s exercise %d: %s: %s' % (k, bid, i, what, txt))
    if bad:
        print('FAIL: %d exercise(s) reprint their own box, or the backlog is stale' % len([b for b in bad if b[3] != 'stale backlog row']))
        return 1
    return int(bool(unreadable))


if __name__ == '__main__':
    sys.exit(main())
