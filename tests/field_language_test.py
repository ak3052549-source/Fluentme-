#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every field is written in the language its name says.

The fault this exists to stop: unit 17 was committed with eight cards whose
English example was written in Arabic, and the only thing that found six of them
was a person reading the file. A card is a pair of languages, and each half has
one script. Nothing else needs to be true for this check to be worth running.

  ex_en, en, sense   must contain no Arabic
  ex_ar, ar          must contain no Latin letters, unless the card teaches an
                     English term and says so with "english_in_ar": true

    python3 tests/field_language_test.py
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
ARABIC = re.compile(r'[\u0600-\u06ff]')
LATIN = re.compile(r'[A-Za-z]')
ENGLISH_FIELDS = ('en', 'ex_en', 'sense')
ARABIC_FIELDS = ('ar', 'ex_ar')


def array(path):
    raw = io.open(path, encoding='utf-8').read()
    if '= ' not in raw:
        return None
    try:
        arr = json.JSONDecoder().raw_decode(raw[raw.index('= ') + 2:])[0]
    except Exception:
        return None
    return arr if isinstance(arr, list) else None


def main():
    bad = []
    cards = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*.ts'))):
        arr = array(path)
        if not arr:
            continue
        for c in arr:
            if not isinstance(c, dict) or 'en' not in c or 'ex_en' not in c:
                continue
            cards += 1
            for f in ENGLISH_FIELDS:
                v = c.get(f)
                if isinstance(v, str) and ARABIC.search(v):
                    bad.append((os.path.basename(path), c.get('id', '?'), f, 'Arabic in an English field', v[:60]))
            if c.get('english_in_ar'):
                continue
            for f in ARABIC_FIELDS:
                v = c.get(f)
                if isinstance(v, str) and LATIN.search(v):
                    bad.append((os.path.basename(path), c.get('id', '?'), f, 'Latin letters in an Arabic field', v[:60]))
    # Dialogue lines are the same pair of languages and fail the same way: unit
    # 18 was written with an Arabic phrase inside an English line.
    lines = 0
    for path in sorted(glob.glob(os.path.join(DATA, '*dialogues.ts'))):
        raw = io.open(path, encoding='utf-8').read()
        m = re.search(r'export const ([A-Z0-9]+)_DIALOGUES = \[', raw)
        if not m:
            continue
        for d in json.JSONDecoder().raw_decode(raw[m.end() - 1:])[0]:
            for i, line in enumerate(d['lines'], 1):
                lines += 1
                if ARABIC.search(line.get('en', '')):
                    bad.append((os.path.basename(path), '%s:%d' % (d['id'], i), 'en', 'Arabic in an English line', line['en'][:60]))
                if LATIN.search(line.get('ar', '')):
                    bad.append((os.path.basename(path), '%s:%d' % (d['id'], i), 'ar', 'Latin letters in an Arabic line', line['ar'][:60]))
    print('field_language_test: %d card(s) and %d dialogue line(s) checked' % (cards, lines))
    for name, cid, f, what, v in bad:
        print('  %s %s .%s: %s: %s' % (name, cid, f, what, v))
    if bad:
        print('FAIL: %d field(s) written in the wrong script' % len(bad))
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
