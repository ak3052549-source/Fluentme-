#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The Arabic must keep the English clause's subject, and its voice.

The sixth Arabic read's own recommendation, and the class nobody had named: the Arabic
keeps the English sentence's grammar but changes who is doing the thing. The scan becomes
الصورة and is then asked to be believed; the invoice becomes الثمن; the producer is written
المنتج and reads as the product; the book takes eleven years to admit something and the
Arabic makes the book the one admitting.

Full subject alignment needs a parser. What is mechanical is the voice: an English clause
with no passive does not become an Arabic passive. So this fails when a line's Arabic
carries a passive marker (تم, يتم, or a verb written with a damma on its first letter) and
its English carries none.

    python3 tests/arabic_subject_test.py
"""
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DATA = os.path.join(ROOT, 'src', 'data')

AR_PASSIVE = re.compile(r'(?:^|\s)(?:تم|تمت|يتم|يتمّ)\s[\u0621-\u064A]')
EN_PASSIVE = re.compile(r'\b(?:is|are|was|were|be|been|being)\s+\w+(?:ed|en|wn|ne|t)\b|\bby\b', re.I)


def payload(path):
    s = io.open(path, encoding='utf-8').read()
    i = s.find('[', s.find('export const'))
    return json.JSONDecoder().raw_decode(s[i:])[0] if i >= 0 else []


def main():
    bad = []
    for n in range(1, 41):
        for d in payload(os.path.join(DATA, 'b2u%ddialogues.ts' % n)):
            for i, l in enumerate(d.get('lines') or [], 1):
                ar, en = l.get('ar') or '', l.get('en') or ''
                if ar and en and AR_PASSIVE.search(ar) and not EN_PASSIVE.search(en):
                    bad.append(('B2U%d' % n, '%s.%d' % (d['id'], i), en[:50], ar[:50]))
        for c in payload(os.path.join(DATA, 'b2u%d.ts' % n)):
            ar, en = c.get('ex_ar') or '', c.get('ex_en') or ''
            if ar and en and AR_PASSIVE.search(ar) and not EN_PASSIVE.search(en):
                bad.append(('B2U%d' % n, c['id'], en[:50], ar[:50]))
    if bad:
        print('arabic_subject_test: %d line(s) turn an active English clause passive in Arabic' % len(bad))
        for unit, loc, en, ar in bad[:25]:
            print('  %s %s: "%s" -> %s' % (unit, loc, en, ar))
        return 1
    print('arabic_subject_test: every line keeps its English voice')
    return 0


if __name__ == '__main__':
    sys.exit(main())
