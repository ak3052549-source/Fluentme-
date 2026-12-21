#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rewrite dialogue lines from a TSV: unit, dialogue, line number, new English, new Arabic.

Used by the dialogue-reuse pass: a line that reprinted its own unit's sentence is rewritten so
it still uses the headword and no longer says what the card already prints, and the Arabic moves
with it. Every changed line means its dialogue has to be re-recorded, which this script does not
do; the caller does that and reports it.

Run: python3 scripts/apply_dialogue_rewrites.py FILE.tsv
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from safe_write import write_checked  # noqa: E402

DATA = os.path.join(ROOT, 'src', 'data')


def load(path):
    s = io.open(path, encoding='utf-8').read()
    m = re.search(r'= (\[[\s\S]*?\]);', s)
    if not m:
        raise SystemExit('%s: no array' % path)
    return s, m.start(1), m.end(1), json.loads(m.group(1))


def main():
    rows = [l.split('\t') for l in io.open(sys.argv[1], encoding='utf-8').read().splitlines() if l.strip()]
    by_unit = {}
    for unit, did, n, en, ar in rows:
        by_unit.setdefault(unit, []).append((did, int(n), en, ar))
    for unit, changes in sorted(by_unit.items()):
        path = os.path.join(DATA, unit + 'dialogues.ts')
        s, start, end, data = load(path)
        done = 0
        for did, n, en, ar in changes:
            d = next((x for x in data if x['id'] == did), None)
            if d is None:
                raise SystemExit('%s: no dialogue %s' % (unit, did))
            line = d['lines'][n - 1]
            line['en'] = en
            line['ar'] = ar
            done += 1
        write_checked(path, s[:start] + json.dumps(data, ensure_ascii=False, indent=4) + s[end:],
                      markers=('"lines"',))
        print('%s: %d line(s) rewritten in %s' % (unit, done, ', '.join(sorted({c[0] for c in changes}))))


if __name__ == '__main__':
    main()
