# -*- coding: utf-8 -*-
"""Pairing test: the money in each dialogue line must agree across languages,
and the Arabic may not name a currency the English does not.

Run: python3 num_test.py      exit 1 when a strict check fails.
"""
import json, re, sys

ROOT = __import__("os").path.dirname(__import__("os").path.dirname(__import__("os").path.abspath(__file__)))

EN = {'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5, 'six': 6,
      'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10, 'eleven': 11, 'twelve': 12,
      'thirteen': 13, 'fourteen': 14, 'fifteen': 15, 'sixteen': 16,
      'seventeen': 17, 'eighteen': 18, 'nineteen': 19, 'twenty': 20,
      'thirty': 30, 'forty': 40, 'fifty': 50, 'sixty': 60, 'seventy': 70,
      'eighty': 80, 'ninety': 90}
EN_MULT = {'hundred': 100, 'thousand': 1000, 'million': 1000000}

AR = {'واحد': 1, 'واحدة': 1, 'اثنان': 2, 'اثنين': 2, 'اثنتان': 2, 'اثنتين': 2,
      'ثلاثة': 3, 'ثلاث': 3, 'أربعة': 4, 'أربع': 4, 'خمسة': 5, 'خمس': 5,
      'ستة': 6, 'ست': 6, 'سبعة': 7, 'سبع': 7, 'ثمانية': 8, 'ثماني': 8,
      'تسعة': 9, 'تسع': 9, 'عشرة': 10, 'عشر': 10,
      'عشرون': 20, 'عشرين': 20, 'ثلاثون': 30, 'ثلاثين': 30,
      'أربعون': 40, 'أربعين': 40, 'خمسون': 50, 'خمسين': 50, 'ستون': 60,
      'ستين': 60, 'سبعون': 70, 'سبعين': 70, 'ثمانون': 80, 'ثمانين': 80,
      'تسعون': 90, 'تسعين': 90,
      'مئة': 100, 'مائة': 100, 'مئتان': 200, 'مئتين': 200,
      'ستمئة': 600, 'ستمائة': 600,
      'ألف': 1000, 'ألفان': 2000, 'ألفين': 2000, 'آلاف': 1000,
      'مليون': 1000000, 'نصف': 0.5, 'اثنا': 2, 'اثني': 2, 'أحد': 1, 'إحدى': 1}
AR_MULT = {'مئة', 'مائة', 'مئتان', 'مئتين', 'ستمئة', 'ستمائة', 'ألف', 'ألفان',
           'ألفين', 'آلاف', 'مليون'}

CUR_EN = ['dollar', 'dollars', 'pound', 'pounds', 'euro', 'euros']
CUR_AR = ['دولار', 'دولارًا', 'دولارا', 'دولارات', 'دولاران', 'دولارين',
          'جنيه', 'جنيهًا', 'جنيهات', 'يورو']
USD_EN = {'dollar', 'dollars'}
EGP_EN = {'pound', 'pounds'}
EUR_EN = {'euro', 'euros'}
USD_AR = {'دولار', 'دولارًا', 'دولارا', 'دولارات', 'دولاران', 'دولارين'}
EGP_AR = {'جنيه', 'جنيهًا', 'جنيهات'}
EUR_AR = {'يورو'}

EN_TOK = re.compile(r"[a-z']+|\d[\d,.]*")
AR_TOK = re.compile(r'[\u0621-\u064A]+')
MONEY_EN = re.compile(r'(dollars?|pounds?|euros?)', re.I)
MONEY_AR = re.compile(r'(دولارًا|دولارات|دولاران|دولارين|دولار|جنيهًا|جنيهات|جنيه|يورو)')


def parse_en(tokens):
    cur, total = 0, 0
    for w in tokens:
        if w in EN:
            cur += EN[w]
        elif w in EN_MULT:
            mult = EN_MULT[w]
            cur = (cur or 1) * mult
            if mult >= 1000:
                total += cur
                cur = 0
        elif w == 'a':
            if cur == 0:
                cur = 1
        elif re.fullmatch(r'\d[\d,.]*', w):
            cur += float(w.replace(',', ''))
    return total + cur


TEENS = {'اثنا', 'اثني', 'أحد', 'إحدى', 'ثلاثة', 'أربعة', 'خمسة', 'ستة',
         'سبعة', 'ثمانية', 'تسعة'}
STOP_EN = {'is', 'are', 'was', 'were', 'cost', 'costs', 'for', 'of', 'at',
           'this', 'that', 'it', 'its', "it's"}


def parse_ar(tokens):
    cur, total = 0, 0
    prev = None
    for w in tokens:
        w2 = w
        if w2 not in AR and w2 not in AR_MULT and len(w2) > 2 and w2[0] in 'وبلكف':
            if w2[1:] in AR or w2[1:] in AR_MULT:
                w2 = w2[1:]
        if w2 == 'عشر' and prev in TEENS:
            cur += 10
            prev = w2
            continue
        prev = w2
        if w2 in AR_MULT:
            mult = AR[w2]
            cur = (cur or 1) * mult
            if mult >= 1000:
                total += cur
                cur = 0
        elif w2 in AR:
            cur += AR[w2]
    return total + cur


def money_en(text):
    out = []
    for m in MONEY_EN.finditer(text):
        toks = EN_TOK.findall(text[:m.start()].lower())[-5:]
        cut = 0
        for i, t in enumerate(toks[:-1]):
            if t in STOP_EN and t != 'a':
                cut = i + 1
        v = parse_en(toks[cut:])
        if v:
            out.append(float(v))
    return sorted(out)


def money_ar(text):
    out = []
    for m in MONEY_AR.finditer(text):
        word = m.group(0)
        toks = AR_TOK.findall(text[:m.start()])[-3:]
        v = parse_ar(toks)
        if not v and word in ('دولاران', 'دولارين'):
            v = 2
        if not v:
            after = AR_TOK.findall(text[m.end():])[:2]
            v = parse_ar(after)
        if v:
            out.append(float(v))
    return sorted(out)


def cur_en(text):
    out = set()
    words = set(re.findall(r"[a-z']+", text.lower()))
    if words & USD_EN or '$' in text:
        out.add('USD')
    if words & EGP_EN:
        out.add('EGP')
    if words & EUR_EN:
        out.add('EUR')
    return out


def cur_ar(text):
    out = set()
    words = set(AR_TOK.findall(text))
    if words & USD_AR:
        out.add('USD')
    if words & EGP_AR:
        out.add('EGP')
    if words & EUR_AR:
        out.add('EUR')
    return out


def main():
    # the dialogues live in the core file now that the words are split per unit
    s = open(ROOT + '/src/data/core.ts', encoding='utf-8').read()
    D, _ = json.JSONDecoder().raw_decode(s[s.index('{'):].strip())
    strict = 0
    lines = 0
    money_lines = 0
    for d in D['dialogues']:
        for i, l in enumerate(d['lines'], 1):
            lines += 1
            en, ar = l['en'], l['ar']
            ce, ca = cur_en(en), cur_ar(ar)
            if not (ce or ca):
                continue
            money_lines += 1
            tag = '%s line %d' % (d['id'], i)
            if ce != ca:
                strict += 1
                print('CURRENCY', tag, '|', en, '||', ar, '|', sorted(ce), '!=', sorted(ca))
                continue
            ve, va = money_en(en), money_ar(ar)
            if ve != va:
                strict += 1
                print('NUMBER  ', tag, '|', en, '||', ar, '|', ve, '!=', va)
    print('lines tested: %d   money lines: %d   strict failures: %d'
          % (lines, money_lines, strict))
    sys.exit(1 if strict else 0)


if __name__ == '__main__':
    main()
