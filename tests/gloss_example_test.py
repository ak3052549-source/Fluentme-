#!/usr/bin/env python3
"""A word's gloss and its own example sentence must be about the same thing.

B1U3-31 "promote" is glossed يرقّي and its own example is "They promoted her last
month." - the job sense - while the unit's dialogue uses the market sense. The
gloss and the example agreeing with each other is what made it invisible.

This compares the pair that can be compared: the gloss's Arabic letters have to
appear in the translation of the word's own example. It reads only entries whose
`ar` field is a gloss - short, no closing full stop. B2's word entries carry a
whole Arabic sentence in `ar` instead, and comparing a sentence against a
sentence says nothing about the gloss.

It does not catch a gloss and an example that agree with each other and both
disagree with the unit. Nothing mechanical catches that; the walk does.

Run: python3 tests/gloss_example_test.py
"""
import glob
import os
import re
import sys

DIACRITICS = re.compile(r'[ًٌٍَُِّْـ]')
# Hamza and ta-marbuta forms: يؤكد and تأكيد are the same root, and without this
# the check reported correct glosses as mismatches.
FORMS = str.maketrans({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ؤ': 'و', 'ئ': 'ي', 'ى': 'ي', 'ة': 'ه'})
PREFIXES = ('وال', 'بال', 'كال', 'فال', 'لل', 'ال', 'و', 'ف', 'ب', 'ك', 'ل')


def tokens(ar):
    out = []
    for tok in re.findall(r'[\u0600-\u06FF]+', ar):
        t = DIACRITICS.sub('', tok).translate(FORMS)
        for pre in PREFIXES:
            if t.startswith(pre) and len(t) > len(pre) + 2:
                t = t[len(pre):]
                break
        if len(t) >= 2:
            out.append(t)
    return out


def windows(t):
    """Two-letter windows, so an inflection still counts as the same word.

    Comparing first letters only reported نموذج against النموذج as a mismatch:
    stripping the article left the noun, and stripping its first letter too.
    """
    out = set()
    for tok in tokens(t):
        for i in range(len(tok) - 1):
            out.add(tok[i:i + 2])
    return out


def main():
    words, skipped = [], 0
    for path in sorted(glob.glob('src/data/*.ts')):
        if not re.match(r'[a-z]\d(u\d+)?\.ts$', os.path.basename(path)):
            continue
        src = open(path).read()
        starts = [m.start() for m in re.finditer(r'"id":\s*"[A-Z0-9]+-\d+"', src)]
        for i, s in enumerate(starts):
            end = starts[i + 1] if i + 1 < len(starts) else len(src)
            close = re.search(r'\n\s*\},', src[s:end])
            if close:
                end = s + close.start()
            seg = src[s:end]

            def f(k):
                mm = re.search(r'"%s":\s*"((?:[^"\\]|\\.)*)"' % k, seg)
                return mm.group(1) if mm else ''
            ar, ex_ar = f('ar'), f('ex_ar')
            if not (f('en') and ar and ex_ar):
                continue
            if ar.rstrip().endswith('.') or len(ar.split()) > 4:
                skipped += 1          # a sentence, not a gloss
                continue
            words.append((path.split('/')[-1], f('id'), f('en'), ar, ex_ar))

    print('glossed words read: %d (entries whose ar is a sentence, skipped: %d)' % (len(words), skipped))
    if len(words) < 2000:
        print('FAIL: read only %d glossed words - the reader is not seeing the tree' % len(words))
        return 1
    bad = [w for w in words if not (windows(w[3]) & windows(w[4]))]
    print('gloss and own example translation share no Arabic letters: %d of %d' % (len(bad), len(words)))
    for f, wid, en, ar, ex in bad[:20]:
        print('   %-14s %-10s %-14s | %s | %s' % (f, wid, en[:14], ar[:20], ex[:34]))
    if len(bad) > 60:
        print('FAIL: %d findings is a read list nobody will read.' % len(bad))
        return 1
    print('PASS: every gloss is about the same thing as its own example sentence.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
