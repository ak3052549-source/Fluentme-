#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Move an exam's correct option to a spread of positions, without touching the content.

The key of a multiple-choice item is a position, and a file whose every item has its key at
index 0 is gameable by anyone who reads the file rather than the app: a static export, a
printed paper version, or a build that renders without the shuffle. The app shuffles at
render (src/UnitExam.tsx, resolveStored), so this is not a rendering fault - it is a data
fault, and the fix is an order, not a rewrite.

The options of each item are rotated so that the correct one lands on a target position,
and the answer field is set to that position. No option text is edited, added or removed:
the set is the same before and after, and the test that follows compares the two sets.

Run:
  python3 scripts/spread_exam_keys.py --check src/data/c2u6exam.ts ...
  python3 scripts/spread_exam_keys.py --apply src/data/c2u6exam.ts ...
"""
import argparse
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from safe_write import write_checked  # noqa: E402

# The target order: every position used, never twice in a row, and no position carrying
# more than half of a thirteen-item exam.
PATTERN = [0, 2, 1, 3, 2, 0, 3, 1]


def load(path):
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'= (\[[\s\S]*?\]);', s)
    if not m:
        raise SystemExit('%s: no array found' % path)
    return s, m.start(1), m.end(1), json.loads(m.group(1))


def spread(items):
    out = []
    for i, it in enumerate(items):
        opts = list(it['options'])
        cur = it['answer']
        if not isinstance(cur, int) or not (0 <= cur < len(opts)):
            raise SystemExit('item %d: answer is not a position' % i)
        correct = opts[cur]
        rest = opts[:cur] + opts[cur + 1:]
        target = PATTERN[i % len(PATTERN)] % len(opts)
        new = rest[:target] + [correct] + rest[target:]
        # The verification main asked for, item by item: the set of option strings is
        # identical before and after, and the string the key pointed at is still the key.
        # Not "the index changed" - the answer's content is unchanged.
        assert sorted(new) == sorted(opts), 'option set changed at item %d' % i
        assert new[target] == opts[cur], 'the key no longer points at the same string at item %d' % i
        d = dict(it)
        d['options'] = new
        d['answer'] = target
        out.append(d)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('--apply', action='store_true')
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    for path in a.files:
        s, start, end, items = load(path)
        new = spread(items)
        dist = {}
        for it in new:
            dist[it['answer']] = dist.get(it['answer'], 0) + 1
        print('%s: %d items -> %s' % (os.path.basename(path), len(new), dict(sorted(dist.items()))))
        if a.apply:
            body = json.dumps(new, ensure_ascii=False, indent=4)
            write_checked(path, s[:start] + body + s[end:], markers=('"answer"',))
    if not a.apply and not a.check:
        print('nothing written: pass --apply')


if __name__ == '__main__':
    main()
