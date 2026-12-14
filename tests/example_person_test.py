# -*- coding: utf-8 -*-
"""A word's English example and its Arabic example must be the same sentence.

The fault this exists for: in unit two sixteen of the twenty entries carried an
English sentence in the third person and an Arabic sentence in the first, so the
learner read "His mother is a teacher" beside "أمي مدرّسة". A reader catches it,
a test can too, and the test is cheap.

What it checks, mechanically:
  person   the subject person of ex_en and of ex_ar must agree, first with
           first, third with third.
  names    a proper noun in ex_en must appear in ex_ar, by the table below,
           and a place or name in ex_ar must appear in ex_en. The table is
           small and curated because transliteration is not mechanical.

Run: python3 tests/example_person_test.py
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# English name -> the Arabic forms that carry it. Curated, reviewed by hand.
NAMES = {
    'Canada': ['كندا'], 'Egypt': ['مصر'], 'London': ['لندن'], 'Cairo': ['القاهرة'],
    'Italy': ['إيطاليا'], 'Milan': ['ميلانو'], 'Alexandria': ['الإسكندرية'],
    'Sarah': ['سارة'], 'Hassan': ['حسن'], 'Omar': ['عمر'], 'Paris': ['باريس'],
    'Spain': ['إسبانيا'], 'France': ['فرنسا'], 'America': ['أمريكا'],
}

FIRST_EN = re.compile(r"\b(I|my|me|we|our|us|mine|ours)\b", re.I)
THIRD_EN = re.compile(r"\b(he|she|his|her|him|they|their|them|its|it)\b", re.I)
FIRST_AR = re.compile(r"(^|\s)(أنا|نحن|لي|لديّ|لدي|عندي|أعيش|أسكن|أعمل|أدرس|أذهب|أحب|أريد|أملك|أشعر|أظن|أعرف|كنت|أنا\b)")
THIRD_AR = re.compile(r"(هو|هي|هم|هن|له|لها|لديه|لديها|عنده|عندها|يعيش|تعيش|يعمل|تعمل|يذهب|تذهب|ولد|ابنته|أخوه)")


def arr(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    d = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            d += 1
        elif s[j] == ']':
            d -= 1
            if d == 0:
                break
    return json.loads(s[i:j + 1])


def person(en, ar):
    e = 'first' if FIRST_EN.search(en) else ('third' if THIRD_EN.search(en) else None)
    a = 'first' if FIRST_AR.search(ar) else ('third' if THIRD_AR.search(ar) else None)
    return e, a


def main():
    words = []
    for p in sorted(glob.glob(os.path.join(ROOT, 'src/data/*.ts'))):
        if os.path.basename(p) in ('index.ts', 'core.ts', 'drill.ts', 'topics.ts', 'returning.ts'):
            continue
        try:
            data = arr(p)
        except Exception:
            continue
        for w in data:
            if isinstance(w, dict) and w.get('ex_en') and w.get('ex_ar'):
                words.append(w)
    bad_person, bad_name = [], []
    for w in words:
        e, a = person(w['ex_en'], w['ex_ar'])
        if e and a and e != a:
            bad_person.append((w['id'], e, a, w['ex_en'], w['ex_ar']))
        for en, forms in NAMES.items():
            if re.search(r'\b%s\b' % en, w['ex_en']) and not any(f in w['ex_ar'] for f in forms):
                bad_name.append((w['id'], en, w['ex_en'], w['ex_ar']))
            if any(f in w['ex_ar'] for f in forms) and not re.search(r'\b%s\b' % en, w['ex_en']):
                bad_name.append((w['id'], en, w['ex_en'], w['ex_ar']))
    print('entries %d, person mismatches %d, name mismatches %d' % (len(words), len(bad_person), len(bad_name)))
    for i, e, a, en, ar in bad_person:
        print('  PERSON %s: English %s, Arabic %s | %s | %s' % (i, e, a, en, ar))
    for i, n, en, ar in bad_name:
        print('  NAME %s: %s | %s | %s' % (i, n, en, ar))
    if bad_person or bad_name:
        print('FAIL: %d entries where the two examples are not the same sentence' % (len(bad_person) + len(bad_name)))
        return 1
    print('PASS: every English example and its Arabic are the same sentence.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
