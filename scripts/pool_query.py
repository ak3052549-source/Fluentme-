#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""What the word pool is, measured the way bank_test measures it.

Three times in one day a script read the tree and skipped what it could not parse,
and each time the number it produced was wrong in the direction of less work to do:
bank_test skipped unparseable unit files, the pilot test could not see inflections,
and a hand-written pool query JSON-parsed the first array of each file and silently
dropped every file that was not pure JSON. It reported 497 free C1 headwords where
the tree leaves 268.

So this is the rule, in one place, for ad-hoc queries as well as checks:

  * a card file that cannot be read is a failure, not a skip;
  * the denominator is printed next to the answer, so a wrong one is visible;
  * the headword set is the one bank_test uses - every file in src/data, the first
    array it declares, rows carrying en, id and pos - and nothing else.

Run:
  python3 scripts/pool_query.py                  # the pool, by band
  python3 scripts/pool_query.py --check a b c    # are these headwords free?
  python3 scripts/pool_query.py --free C1        # the free headwords, one per line
"""
import argparse
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
BANDS = os.path.join(ROOT, 'docs', 'sources', 'cefrj-bands.tsv')


def card_files():
    """Every file in src/data that declares cards, and every one that will not parse."""
    files, unreadable, skipped = [], [], []
    for name in sorted(os.listdir(DATA)):
        if not name.endswith('.ts'):
            continue
        path = os.path.join(DATA, name)
        s = open(path, encoding='utf-8').read()
        rows, found = [], 0
        for m in re.finditer(r'= \[', s):
            start = m.end() - 1
            depth, end = 0, None
            for k in range(start, len(s)):
                if s[k] == '[':
                    depth += 1
                elif s[k] == ']':
                    depth -= 1
                    if depth == 0:
                        end = k
                        break
            if end is None:
                continue
            try:
                data = json.loads(s[start:end + 1])
            except Exception:
                if '"pos":' in s[start:end + 1]:
                    unreadable.append((name, 'an array with cards will not parse'))
                continue
            found += 1
            rows.extend(w for w in data
                        if isinstance(w, dict) and w.get('en') and w.get('id') and w.get('pos'))
        if not found:
            skipped.append(name)
            continue
        if rows:
            files.append((name, rows))
    return files, unreadable, skipped


def taken():
    files, unreadable, skipped = card_files()
    if unreadable:
        for name, why in unreadable:
            print('FAIL %s declares cards and will not parse: %s' % (name, why), file=sys.stderr)
        raise SystemExit(1)
    seen = {}
    for name, rows in files:
        for w in rows:
            seen.setdefault(w['en'].strip().lower(), (name, w['id']))
    return seen, len(files), len(skipped)


def bands():
    out = {}
    for line in open(BANDS, encoding='utf-8'):
        if line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0].strip():
            out.setdefault(parts[1].strip(), []).append(parts[0].strip().lower())
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--check', nargs='*', default=None)
    ap.add_argument('--free', default=None)
    a = ap.parse_args()
    seen, nfiles, nskipped = taken()
    by = bands()
    free = {b: sorted(w for w in ws if w not in seen) for b, ws in by.items()}
    print('pool_query: %d card(s) read from %d card file(s); %d file(s) declare no cards'
          % (len(seen), nfiles, nskipped))
    for b in sorted(by):
        print('  %-4s band: %d headword(s) in the list, %d free' % (b, len(by[b]), len(free[b])))
    if a.free:
        for w in free.get(a.free, []):
            print(w)
    if a.check is not None:
        bad = [(w, seen[w]) for w in a.check if w.lower() in seen]
        for w, where in bad:
            print('  TAKEN %-24s %s %s' % (w, where[0], where[1]))
        print('checked %d headword(s) against %d card(s): %d free, %d taken'
              % (len(a.check), len(seen), len(a.check) - len(bad), len(bad)))
        if bad:
            raise SystemExit(1)


if __name__ == '__main__':
    main()
