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
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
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


def main():
    bad = []
    for n in range(1, 41):
        for name in ('b2u%d.ts' % n, 'b2u%ddialogues.ts' % n):
            path = os.path.join(DATA, name)
            if not os.path.exists(path):
                continue
            for item in payload(path):
                out = []
                arabic_strings(item, out)
                for field, text in out:
                    for rule, rx in (('في before a weekday', BAD_FI),
                                     ('يوم missing after كل or أول', BAD_KULL),
                                     ('minutes word missing', HOUR)):
                        if rx.search(text):
                            bad.append(('B2U%d' % n, item.get('id') or item.get('kind'), field, rule, text[:60]))
    if bad:
        print('arabic_time_expression_test: %d expression(s) to correct' % len(bad))
        for unit, ident, field, rule, text in bad[:30]:
            print('  %s %s (%s): %s | %s' % (unit, ident, field, rule, text))
        return 1
    print('arabic_time_expression_test: time and weekday expressions are written the Arabic way')
    return 0


if __name__ == '__main__':
    sys.exit(main())
