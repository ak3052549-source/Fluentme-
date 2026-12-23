#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No file may write an English word's pronunciation in Arabic letters.

Ahmed rejected transliteration outright on 21 Dec 2026: «ما فيش حاجة اسمها كده».
The app carried src/readings.ts for months - every card's reading, and its example
sentence's, in Arabic script - generated from CMUdict. The card had stopped
showing it, so it was dead, but it still shipped in the bundle.

What this looks at: every .ts and .tsx under src/, except src/data/lang/ (the
Arabic meanings layer, which is translations keyed by card id and is not a
pronunciation), and reports any entry whose key is a bank headword or a card id
and whose value contains Arabic letters. That is the shape a reading has.

Run: python3 tests/pron_arabic_test.py
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
ARABIC = re.compile(r'[\u0600-\u06ff]')
PAIR = re.compile(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"')
ID = re.compile(r'^[A-Z]\d?U\d+-\d+$|^U\d+-\d+$')
# Field names a card or an item uses for its own text. A card whose headword is
# "prompt" exists, so the key alone is not enough: a field name is never a word
# whose reading is being written down.
FIELD = {'prompt', 'prompt_ar', 'why', 'en', 'ar', 'ex_en', 'ex_ar', 'options', 'answer', 'group',
         'section', 'pos', 'src', 'text', 'id', 'unit', 'kind', 'title', 'title_ar', 'scene',
         'scene_ar', 'note', 'note_ar', 'q', 'a', 'word', 'sentence', 'line', 'label', 'hint',
         'name', 'body', 't', 'w', 's', 'frame'}


def bank_words():
    words = set()
    for name in os.listdir(os.path.join(SRC, 'data')):
        if not re.fullmatch(r'[a-z0-9]+\.ts', name):
            continue
        s = io.open(os.path.join(SRC, 'data', name), encoding='utf-8').read()
        words.update(re.findall(r'"en"\s*:\s*"([^"]+)"', s))
    return words


def files():
    for base, dirs, names in os.walk(SRC):
        if os.sep + 'lang' in base + os.sep:
            continue
        for n in names:
            if n.endswith('.ts') or n.endswith('.tsx'):
                yield os.path.join(base, n)


def main():
    words = bank_words()
    bad = []
    read = 0
    for path in sorted(files()):
        read += 1
        s = io.open(path, encoding='utf-8').read()
        for m in PAIR.finditer(s):
            key, val = m.group(1), m.group(2)
            if not ARABIC.search(val):
                continue
            if key in FIELD:
                continue
            if key in words or ID.match(key):
                bad.append('%s: "%s" carries an Arabic-letter reading' % (os.path.relpath(path, ROOT), key))
    for b in bad:
        print('FAIL ' + b)
    print('pron_arabic_test: %d file(s) read, %d mapping(s)' % (read, len(bad)))
    if bad:
        return 1
    print('PASS: no English word carries a pronunciation written in Arabic letters')
    return 0


if __name__ == '__main__':
    sys.exit(main())
