#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Time and weekday expressions written the way Arabic writes them.

The sixth Arabic read found nine: في الجمعة, كل أحد, أول اثنين, في الثلاثاء, يبدأ الثامنة,
وتسافر السادسة, السابعة وأربعين with no دقيقة. Arabic takes the weekday without في, takes
يوم with كل and with the ordinal, and a clock time needs its minutes word.

Three rules, each narrow enough to be sure of:
  a weekday directly after في            -> the في is wrong
  كل or أول directly before a weekday    -> يوم is missing
  a clock time after a verb with no دقيقة -> the minutes word is missing

    python3 tests/arabic_time_expression_test.py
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

# The weekday may come with or without the article: كل أحد and كل الأحد are the same
# day, and the first version of this pattern listed only the article form, so every
# "كل أحد", "كل خميس" and "أول اثنين" in the level passed the rule that exists to
# catch them. The seventh Arabic read found five of them across three units.
DAYS = ('(?<![\u0621-\u064A])(?:ال)?(?:سبت|أحد|اثنين|ثلاثاء|أربعاء|خميس|جمعة)'
        '(?![\u0621-\u064A])')  # سبتمبر is not سبت
BAD_FI = re.compile(r'في\s+(?:' + DAYS + r')')
BAD_KULL = re.compile(r'(?:كل|أول)\s+(?:' + DAYS + r')')
HOUR = re.compile(r'(?:يبدأ|تبدأ|تسافر|يسافر|يصل|تصل|يفتح|تفتح|يغلق|تغلق)\s+(?:ال)?(?:[一二三四五六七八九十]|الحادية|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الحادية عشرة|الثانية عشرة)\b(?!\s*(?:دقيقة|صباحًا|صباحا|مساءً|مساء|ظهرًا|ظهرا))')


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


def arabic_strings(node, out):
    if isinstance(node, dict):
        for k, v in node.items():
            if isinstance(v, str) and re.search(r'[\u0621-\u064A]', v):
                out.append((k, v))
            else:
                arabic_strings(v, out)
    elif isinstance(node, list):
        for v in node:
            arabic_strings(v, out)

FILES = {}
for _kind in ('card', 'exam', 'dialogues'):
    for _key, _path in U.paths(_kind):
        FILES.setdefault(_key, []).append(_path)


BACKLOG = os.path.join(ROOT, 'docs', 'arabic-time-backlog.tsv')


def backlog():
    """The time expressions the tree already carries, as unit/ident/rule rows.

    A file that may only shrink: a row whose expression is gone fails, so the file is
    pruned rather than kept.
    """
    out = set()
    if not os.path.exists(BACKLOG):
        return out
    for line in io.open(BACKLOG, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        parts = line.rstrip('\n').split('\t')
        if len(parts) >= 3 and parts[0] != 'unit':
            out.add((parts[0], parts[1], parts[2]))
    return out


def main():
    bad = []
    for key in sorted(FILES):
        unit = key.upper()
        for path in FILES[key]:
            if path.endswith('exam.ts'):
                continue
            for item in payload(path):
                out = []
                arabic_strings(item, out)
                for field, text in out:
                    for rule, rx in (('في before a weekday', BAD_FI),
                                     ('يوم missing after كل or أول', BAD_KULL),
                                     ('minutes word missing', HOUR)):
                        if rx.search(text):
                            bad.append((unit, item.get('id') or item.get('kind'), field, rule, text[:60]))
    known = backlog()
    new = [b for b in bad if (b[0], b[1], b[3]) not in known]
    stale = [k for k in known if k not in {(b[0], b[1], b[3]) for b in bad}]
    for unit, ident, field, rule, text in new[:30]:
        print('FAIL %s %s (%s): %s | %s' % (unit, ident, field, rule, text))
    for unit, ident, rule in stale[:20]:
        print('FAIL stale backlog row %s %s %s; remove it' % (unit, ident, rule))
    print('arabic_time_expression_test: %d unit(s) read, %d expression(s) to correct '
          '(%d new, %d in the backlog), %d stale row(s)'
          % (len(FILES), len(bad), len(new), len(bad) - len(new), len(stale)))
    if new or stale:
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
