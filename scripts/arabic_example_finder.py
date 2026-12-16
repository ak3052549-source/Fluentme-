#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Flag cards whose Arabic example probably does not translate the English one.

A finder, not a gate: it cannot read Arabic, so it looks for the marks a wrong
example leaves behind, and it says why it flagged a card rather than deciding.

Signals, each cheap and each one seen in B2U2's real defect:
- question marks disagree: one side asks a question and the other does not.
- negation disagrees: the English says not/no/never/nothing and the Arabic has no
  negation word, or the Arabic has one and the English does not.
- a number on one side and not the other.
- the Arabic is far shorter or far longer than the English it should translate.

Run: python3 scripts/arabic_example_finder.py [unit ...]
"""
import glob
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NEG_EN = re.compile(r"\b(not|no|never|nothing|nobody|none|neither|cannot|can't|don't|doesn't|didn't|isn't|aren't|wasn't|won't|wouldn't|shouldn't|couldn't)\b", re.I)
NEG_AR_WORDS = {"لا", "لم", "لن", "ليس", "ليست", "غير", "بلا", "أبدا", "أبدًا", "لمْ"}
AR_TOKENS = re.compile(r"[\u0600-\u06FF]+")
ARABIC = re.compile(r"[\u0600-\u06FF]")


def load(unit):
    p = os.path.join(ROOT, 'src/data/%s.ts' % unit)
    s = io.open(p, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.find('['):])[0]


def glosses(unit):
    p = os.path.join(ROOT, 'src/data/lang/ar/%s.ts' % unit)
    if not os.path.exists(p):
        return {}
    s = io.open(p, encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.find('{'):])[0]


def signals(en, ar):
    out = []
    if ('?' in en) != ('?' in ar) and ('؟' in ar) != ('?' in en):
        if ('?' in en) != ('؟' in ar):
            out.append('question')
    ar_neg = any(t.strip('ًٌٍَُِّْـ') in NEG_AR_WORDS for t in AR_TOKENS.findall(ar))
    if bool(NEG_EN.search(en)) != ar_neg:
        out.append('negation')
    if bool(re.search(r'\d', en)) != bool(re.search(r'[\d٠-٩]', ar)):
        out.append('number')
    if ar and len(ar) > 0:
        ratio = len(ar) / max(1, len(en))
        if ratio < 0.45 or ratio > 1.7:
            out.append('length %.2f' % ratio)
    return out


def main():
    units = sys.argv[1:] or sorted({os.path.basename(p)[:-3] for p in glob.glob(os.path.join(ROOT, 'src/data/b2u*.ts'))
                                    if re.match(r'b2u\d+$', os.path.basename(p)[:-3])},
                                   key=lambda u: int(u[3:]))
    total = flagged = 0
    rows = []
    for u in units:
        cards = load(u)
        if not isinstance(cards, list):
            continue
        for c in cards:
            if not isinstance(c, dict) or 'ex_en' not in c:
                continue
            total += 1
            ar = (c.get('ex_ar') or '').strip()
            if not ARABIC.search(ar):
                rows.append((u, c['id'], 'no arabic', c['ex_en'][:50], ar[:50]))
                flagged += 1
                continue
            sig = signals(c['ex_en'], ar)
            if sig:
                rows.append((u, c['id'], ','.join(sig), c['ex_en'][:50], ar[:50]))
                flagged += 1
    for r in rows:
        print('%s\t%s\t%s\t%s\t%s' % r)
    print('arabic_example_finder: %d cards, %d flagged (%.1f%%)' % (total, flagged, 100.0 * flagged / max(1, total)))


if __name__ == '__main__':
    main()
