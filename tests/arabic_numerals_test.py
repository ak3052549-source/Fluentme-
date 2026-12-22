#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One numeral system in Arabic: Arabic-Indic digits everywhere.

The fifth read found the level showing both systems: u1 writes ١٢, ٢١ and ٨٦ in
Arabic-Indic digits, u28 and u31 write 1950, 1780, 1990, 1970 and 1985 in Western
ones. Both are readable and neither is wrong on its own; a level that uses both
teaches a learner that the choice is arbitrary, which is the one thing it is not
in a script. The level's decision is Arabic-Indic, years included.

Any Western digit inside a field that is Arabic fails. Digits inside an English
field are not this test's business.

    python3 tests/arabic_numerals_test.py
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
ARABIC_FIELDS = ('ar', 'ex_ar', 'title_ar', 'scene_ar', 'gloss_ar', 'ar_why')
DIGIT = re.compile(r'[0-9]')


def payload(path):
    """The exported array, found after the export's '=', not at the first bracket.

    'export const U1: any[] = [' has a bracket in its type annotation before the array,
    so a loader that takes the first bracket reads the annotation. Reading from the '='
    is what lets this check open a card file of any level.
    """
    s = io.open(path, encoding='utf-8').read()
    eq = s.find('=', s.find('export const'))
    i = s.find('[', eq)
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


BACKLOG = os.path.join(ROOT, 'docs', 'arabic-numerals-backlog.tsv')


def backlog():
    """The Western digits the tree already carries in an Arabic field, as unit/loc rows.

    A file that may only shrink: a row whose digit is gone fails, so the file is pruned
    rather than kept.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 2 and parts[0] != 'where':
            out.add((parts[0], parts[1]))
    return out


def walk(node, out, where):
    if isinstance(node, dict):
        for k, v in node.items():
            if k in ARABIC_FIELDS and isinstance(v, str) and DIGIT.search(v):
                out.append((where, k, v))
            else:
                walk(v, out, where)
    elif isinstance(node, list):
        for v in node:
            walk(v, out, where)

FILES = {}
for _kind in ('card', 'exam', 'dialogues'):
    for _key, _path in U.paths(_kind):
        FILES.setdefault(_key, []).append(_path)


def main():
    bad = []
    for key in sorted(FILES):
        unit = key.upper()
        for path in FILES[key]:
            for item in payload(path):
                walk(item, bad, '%s %s' % (unit, item.get('id') or item.get('kind')))
    known = backlog()
    new = [b for b in bad if (b[0], b[1]) not in known]
    stale = [k for k in known if k not in {(b[0], b[1]) for b in bad}]
    for where, field, text in new[:40]:
        print('FAIL %s (%s): %s' % (where, field, text[:70]))
    for unit, loc in stale[:20]:
        print('FAIL stale backlog row %s %s no longer has a Western digit; remove it'
              % (unit, loc))
    print('arabic_numerals_test: %d unit(s) read, %d Arabic field(s) with a Western digit '
          '(%d new, %d in the backlog), %d stale row(s)'
          % (len(FILES), len(bad), len(new), len(bad) - len(new), len(stale)))
    if new or stale:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
