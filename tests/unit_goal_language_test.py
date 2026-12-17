#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""A unit's theme exists in both languages, or the gate fails.

The fault this exists for: every B2 unit carried `goal_ar` and no unit carried
`goal_en`, so the one line that tells the learner what the unit will let them do
existed in Arabic only. Nobody noticed for the whole review, because nothing
compared the two languages: the packet printed `goal_ar` and had nothing to print
beside it, and a unit could have carried an English theme that said something the
Arabic did not without a single check failing.

Three rules:

  pair    a unit may not carry `goal_en` without `goal_ar`; a theme in English
          with no Arabic beside it is the same drift from the other side
  level   a level may not be half-wired: if one unit in a level has `goal_en`,
          every unit in that level must have it, so adding the second language
          is all-or-nothing per level rather than per unit
  b2      all forty B2 units carry both, which is the state this was written to
          protect

A2 and B1 carry `goal_ar` and no `goal_en` today. They pass because they are
uniformly Arabic-only, which the `level` rule allows on purpose: this check is
for drift inside a level, not for deciding that a level should have English. If
either level is given English themes, the rule makes the whole level land at once.

    python3 tests/unit_goal_language_test.py
"""
import glob
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')


def field(block, key):
    m = re.search(r'"%s":\s*"((?:[^"\\]|\\.)*)"' % key, block)
    return m.group(1) if m else None


def units():
    out = []
    for path in sorted(glob.glob(os.path.join(DATA, '*u*.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        if '_UNIT = {' not in raw:
            continue
        block = raw[raw.index('_UNIT = {'):]
        name = os.path.basename(path)[:-3]
        level = re.match(r'([a-z]\d)', name)
        if not level:
            continue
        out.append((name.upper(), level.group(1).upper(), field(block, 'goal_ar'),
                    field(block, 'goal_en')))
    return out


def main():
    bad = []
    seen = units()
    by_level = {}
    for unit, level, ar, en in seen:
        by_level.setdefault(level, []).append((unit, ar, en))
        if en and not ar:
            bad.append('%s carries goal_en and no goal_ar' % unit)
        if ar is not None and not ar.strip():
            bad.append('%s carries an empty goal_ar' % unit)
        if en is not None and not en.strip():
            bad.append('%s carries an empty goal_en' % unit)

    for level, rows in sorted(by_level.items()):
        with_en = [u for u, ar, en in rows if en]
        if with_en and len(with_en) != len(rows):
            missing = [u for u, ar, en in rows if not en]
            bad.append('%s is half-wired: %d of %d units have goal_en, missing %s'
                       % (level, len(with_en), len(rows), ', '.join(missing)))

    b2 = [r for r in seen if r[1] == 'B2']
    if len(b2) != 40:
        bad.append('expected 40 B2 units, found %d' % len(b2))
    for unit, level, ar, en in b2:
        if not ar or not en:
            bad.append('%s is missing a theme language (ar=%s en=%s)'
                       % (unit, bool(ar), bool(en)))
        if en and re.search(r'[\u0600-\u06FF]', en):
            bad.append('%s goal_en contains Arabic script' % unit)
        if ar and re.search(r'[A-Za-z]{4,}', ar):
            bad.append('%s goal_ar contains Latin words' % unit)

    if bad:
        for line in bad:
            print('FAIL %s' % line)
        return 1
    print('unit_goal_language: %d units, %d levels, both languages where a level has them'
          % (len(seen), len(by_level)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
