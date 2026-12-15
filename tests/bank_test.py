#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The word bank is one place, one id per word.

Ahmed asked for a dictionary screen, English to Arabic and Arabic to English, to be
built once the units are finished. The screen is cheap; a bank that keeps the same
word in two unit files is not. So this holds the shape the dictionary will read:

  one entry per headword   the merged bank (VOCAB) carries each headword once
  one id per word          ids are unique, and a row dropped as a repeat is pointed
                           at the survivor by ALIAS, so nothing is orphaned
  a complete entry         every entry carries the six fields a dictionary needs:
                           id, en, ar, pos, ex_en, ex_ar
  every row accounted for  each row in each unit file resolves to a live entry

It also reports, without failing, the headwords that appear in more than one unit
file with different Arabic glosses. Those are the places where the dictionary will
have to choose one, and they should be choices rather than accidents.

Run: python3 tests/bank_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/bank_build'

NODE = r'''
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/index.js') ? process.argv[1] + '/data' : process.argv[1];
const m = require(base + '/index.js');
const D = m.D;
console.log(JSON.stringify({
  vocab: (m.VOCAB || []).map((w) => ({ id: w.id, en: w.en, ar: w.ar, pos: w.pos, ex_en: w.ex_en, ex_ar: w.ex_ar })),
  alias: m.ALIAS || {},
  units: (D.units || []).map((u) => u.id),
}));
'''

FIELDS = ['id', 'en', 'ar', 'pos', 'ex_en', 'ex_ar']


def unit_rows():
    """Every word row in every unit file, with the file it came from."""
    rows = []
    for name in sorted(os.listdir(os.path.join(ROOT, 'src/data'))):
        if not name.endswith('.ts'):
            continue
        path = os.path.join(ROOT, 'src/data', name)
        s = open(path, encoding='utf-8').read()
        i = s.find('= [')
        if i < 0:
            continue
        i += 2
        d = 0
        for j in range(i, len(s)):
            if s[j] == '[':
                d += 1
            elif s[j] == ']':
                d -= 1
                if d == 0:
                    break
        try:
            data = json.loads(s[i:j + 1])
        except Exception:
            continue
        for w in data:
            if isinstance(w, dict) and w.get('en') and w.get('id'):
                rows.append((name, w))
    return rows



# ---- how the bank is spelled, in both languages ------------------------------
#
# The faults below all look right on a screen and teach the learner something
# wrong, which is the class Ahmed asked to be held by a test rather than by
# someone noticing. T29-28 was one: the word was I, its English example was
# about "they", and its Arabic example was about Cairo.
#
#   spelling   a headword that is a proper noun or the pronoun I carries its
#              capital. The proper nouns are not a list typed here: they are the
#              words the app's own English capitalises away from the start of a
#              sentence, so a new name or a new month is covered the day it
#              appears, and "tv" was caught this way after the hand sweep missed it.
#   the word   each example actually shows the word it illustrates, in its own
#              language. This is what the matcher can settle; whether the rest of
#              the two sentences say the same thing is still a reader's job, and
#              the limit is stated rather than hidden.
#   language   the gloss is Arabic, the English fields are English, and neither
#              has leaked into the other.

AR_CH = re.compile(r'[\u0600-\u06ff]')
LAT_CH = re.compile(r'[A-Za-z]')
DIACRITIC = re.compile(r'[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]')
WEAK = set('اويىةهءأإآؤئ')
AR_PRE = ['', 'وال', 'بال', 'كال', 'فال', 'لل', 'ال', 'و', 'ف', 'ب', 'ك', 'ل', 'س', 'م', 'ت', 'ي', 'ن']
AR_SUF = ['', 'هما', 'ها', 'هم', 'نا', 'كم', 'ين', 'ون', 'ات', 'ان', 'تا', 'ه', 'ك', 'ي', 'ا']
AR_STOP = set('في من على الى عن مع كل هذا هذه ذلك التي الذي أن لا ما هو هي كان قد ثم او و'.split())

# A gloss Arabic writes as a particle, a construct or an ordinal, where the
# sentence cannot contain the gloss as a separate word. Each one says why.
AR_EXEMPT = {
    'T28-64': 'مئة takes its construct form مئتا before a counted noun',
}

# A gloss that names a grammatical function rather than a word: the sentence
# shows it as a clitic or a construction, so containment cannot judge it.
AR_LABEL = re.compile('(أداة|ضمير|حرف|اسم موصول|ـ)')

# Arabic hollow and defective verbs lose their middle letter in the past, so a
# sentence about yesterday shares almost nothing with the present form the gloss
# teaches. The pairs are named rather than guessed.
EN_IRREG = {
    # English past forms the app's headwords take that no suffix rule produces.
    'misunderstand': ['misunderstood'],
}


AR_IRREG = {
    'يرى': ['رأى', 'رأيت', 'رأينا', 'رأوا'],
    'يقول': ['قال', 'قلت'],
    'ينام': ['نام', 'نمت'],
    'يموت': ['مات', 'ماتت'],
    'يأتي': ['أتى', 'أتيت', 'تأتي', 'تعال'],
    'يطير': ['طار'],
    'يزور': ['زار'],
    'يعيش': ['عاش'],
    'يبيع': ['باع'],
    'يجيب': ['أجاب'],
    'يسير': ['سار'],
    'يشتري': ['اشترى', 'شراء', 'اشتريت'],
    'يبكي': ['بكى', 'بكيت'],
    'يعطي': ['أعطى', 'أعطيت'],
    'يطوي': ['طوى', 'اطوِ', 'أطوي'],
}
AR_PARTICLE = set('و أو لا أم ثم كـ لـ بـ ال'.split())


def ar_is_label(gloss):
    g = (gloss or '').strip()
    return bool(AR_LABEL.search(g)) or g in AR_PARTICLE

IRREG = {
    'be': ['am', 'is', 'are', 'was', 'were', 'been', 'being'],
    'have': ['has', 'had', 'having'], 'do': ['does', 'did', 'done', 'doing'],
    'go': ['went', 'gone'], 'say': ['said'], 'see': ['saw', 'seen'], 'come': ['came'],
    'get': ['got'], 'make': ['made'], 'take': ['took', 'taken'], 'know': ['knew', 'known'],
    'think': ['thought'], 'give': ['gave', 'given'], 'find': ['found'], 'tell': ['told'],
    'leave': ['left'], 'feel': ['felt'], 'put': ['put'], 'bring': ['brought'],
    'mislead': ['misled'], 'seek': ['sought'], 'build': ['built'], 'catch': ['caught'],
    'begin': ['began', 'begun'], 'keep': ['kept'], 'hold': ['held'], 'write': ['wrote', 'written'],
    'stand': ['stood'], 'hear': ['heard'], 'let': ['let'], 'mean': ['meant'], 'set': ['set'],
    'meet': ['met'], 'run': ['ran'], 'pay': ['paid'], 'sit': ['sat'], 'speak': ['spoke', 'spoken'],
    'lie': ['lay', 'lain'], 'lead': ['led'], 'grow': ['grew', 'grown'], 'lose': ['lost'],
    'fall': ['fell', 'fallen'], 'send': ['sent'], 'build': ['built'], 'understand': ['understood'],
    'draw': ['drew', 'drawn'], 'break': ['broke', 'broken'], 'spend': ['spent'], 'cut': ['cut'],
    'rise': ['rose', 'risen'], 'drive': ['drove', 'driven'], 'buy': ['bought'], 'wear': ['wore', 'worn'],
    'choose': ['chose', 'chosen'], 'eat': ['ate', 'eaten'], 'drink': ['drank', 'drunk'],
    'swim': ['swam'], 'sleep': ['slept'], 'wake': ['woke', 'woken'], 'ring': ['rang', 'rung'],
    'sing': ['sang', 'sung'], 'catch': ['caught'], 'teach': ['taught'], 'fly': ['flew', 'flown'],
    'forget': ['forgot', 'forgotten'], 'burn': ['burnt', 'burned'], 'spill': ['spilt', 'spilled'],
    'dream': ['dreamt', 'dreamed'], 'cost': ['cost'], 'hit': ['hit'], 'hurt': ['hurt'],
    'shut': ['shut'], 'become': ['became'], 'win': ['won'], 'throw': ['threw', 'thrown'],
    'ride': ['rode', 'ridden'], 'sell': ['sold'], 'fight': ['fought'], 'strike': ['struck'],
}


def en_forms(word):
    """The forms of an English word that a sentence may use for it."""
    w = word.strip().lower()
    out = {w}
    if ' ' in w:
        return out
    out |= {w + 's', w + 'es', w + 'ed', w + 'd', w + 'ing', w + 'er', w + 'est', w + 'ly'}
    if w.endswith('e'):
        out |= {w[:-1] + 'ing', w[:-1] + 'ed', w[:-1] + 'er', w[:-1] + 'est'}
    if w.endswith('y'):
        out |= {w[:-1] + 'ies', w[:-1] + 'ied', w[:-1] + 'ier', w[:-1] + 'iest'}
    if len(w) > 2 and w[-1] not in 'aeiou' and w[-2] in 'aeiou' and w[-3] not in 'aeiou':
        out |= {w + w[-1] + 'ing', w + w[-1] + 'ed', w + w[-1] + 'er'}
    out |= set(EN_IRREG.get(w, []))
    out |= set(IRREG.get(w, []))
    return out


# An irregular past is the same word in another form. The rule is that the
# example shows the card's word; "ran up" shows run up, and rewriting the card to
# suit this test would be the tail wagging the dog.
IRREGULAR = {'run': ['ran'], 'run up': ['ran up'], 'set aside': ['set aside'],
             'owe': ['owed'], 'repay': ['repaid'], 'pay': ['paid'],
             'go': ['went'], 'sell': ['sold'], 'find': ['found'],
             'build': ['built'], 'catch': ['caught'], 'seek': ['sought'],
             'bring': ['brought'], 'hold': ['held'], 'keep': ['kept'],
             'come': ['came'], 'mislead': ['misled'], 'rise': ['rose'],
             'write': ['wrote'], 'give': ['gave'], 'take': ['took']}


def shows_en(sentence, word):
    text = (sentence or '').lower()
    if any(re.search(r'\b' + re.escape(f) + r'\b', text) for f in en_forms(word)):
        return True
    # a phrasal verb may be split by its object: "try on" -> "try it on"
    tokens = [t for t in re.split(r'\s+', word.strip().lower()) if t]
    if len(tokens) > 1:
        pos = -1
        for t in tokens:
            if pos < 0 and t in IRREGULAR:
                m = re.compile(r'\b(?:' + '|'.join(re.escape(f) for f in [t] + IRREGULAR[t]) + r')\b').search(text)
                if m:
                    pos = m.start()
                    continue
            # A verb ending in -y writes its past as -ied: "carry out" is used as
            # "carried out", and the word is the same word.
            stem = t[:-1] if t.endswith('y') else t
            m = re.compile(r'\b(?:' + '|'.join(re.escape(f) for f in
                           [t] + ([stem + 'ied', stem + 'ies'] if t.endswith('y') else [])) + r')\w*\b').search(text, pos + 1)
            if not m:
                return False
            pos = m.start()
        return True
    return False


AR_PUNCT = re.compile('[\u060c\u061b\u061f\u066b\u066c\u06d4]')


def ar_normal(text):
    t = AR_PUNCT.sub(' ', DIACRITIC.sub('', text or ''))
    for a, b in (('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ى', 'ي'), ('ة', 'ه')):
        t = t.replace(a, b)
    return t


def ar_skeleton(tok):
    s = ''.join(ch for ch in tok if ch not in WEAK)
    return s if len(s) >= 2 else tok


def ar_stems(tok):
    """Every stem a token could be hiding: its prefixes and suffixes taken off."""
    t = ar_normal(tok)
    out = set()
    for p in AR_PRE:
        if not t.startswith(p) or len(t) - len(p) < 2:
            continue
        rest = t[len(p):]
        for p2 in AR_PRE:
            if p2 and rest.startswith(p2) and len(rest) - len(p2) >= 2:
                inner = rest[len(p2):]
                for s2 in AR_SUF:
                    if not inner.endswith(s2) or len(inner) - len(s2) < 2:
                        continue
                    out.add(ar_skeleton(inner[:len(inner) - len(s2)]))
                out.add(ar_skeleton(inner))
        for s in AR_SUF:
            if not rest.endswith(s) or len(rest) - len(s) < 2:
                continue
            out.add(ar_skeleton(rest[:len(rest) - len(s)]))
        out.add(ar_skeleton(rest))
    out.add(ar_skeleton(t))
    return {x for x in out if len(x) >= 2} or {t}


def shows_ar(sentence, gloss):
    """Whether the Arabic example uses the word the gloss names."""
    irregular = {ar_normal(k): v for k, v in AR_IRREG.items()}
    alternatives = [a for a in re.split(r'\s*/\s*|\s*\(', gloss or '') if a.strip()]
    for alt in alternatives:
        words = re.findall(r'[\u0600-\u06ff]+', ar_normal(alt))
        if not words:
            continue
        have = set()
        for tok in re.findall(r'[\u0600-\u06ff]+', ar_normal(sentence)):
            have |= ar_stems(tok)
        for w in words:
            for g in ar_stems(w) | set().union(*[ar_stems(x) for x in irregular.get(w, [])] or [set()]):
                for e in have:
                    if g == e or e.startswith(g) or g.startswith(e):
                        return True
                    if len(g) >= 3 and len(e) >= 3:
                        it = iter(e)
                        if all(ch in it for ch in g):
                            return True
    return False


DAYS_AND_MONTHS = ('Monday Tuesday Wednesday Thursday Friday Saturday Sunday '
                   'January February March April May June July August September '
                   'October November December').split()


def proper_nouns(vocab):
    """The words this app's own English capitalises, so a new name is covered."""
    prop = {'I', *DAYS_AND_MONTHS}
    for w in vocab:
        for text in (w.get('ex_en') or '', w.get('en') or ''):
            for sent in re.split(r'(?<=[.!?])\s+', text):
                toks = re.findall(r"[A-Za-z][A-Za-z'\-]*", sent)
                for tok in toks[1:]:
                    if tok[0].isupper():
                        prop.add(tok)
    return prop


def spelling_and_examples(vocab):
    """The three rules, each returning the entries that break it."""
    bad_spelling, bad_en, bad_ar, bad_lang = [], [], [], []
    prop = {p.lower(): p for p in proper_nouns(vocab)}
    for w in vocab:
        en = (w.get('en') or '').strip()
        head = en.lower()
        if head in prop and en != prop[head]:
            bad_spelling.append('%s: headword %r should be %r' % (w['id'], en, prop[head]))
        elif head not in prop and en[:1].isupper() and not en.isupper():
            bad_spelling.append('%s: headword %r carries a capital English does not give it'
                                % (w['id'], en))
        if not shows_en(w.get('ex_en'), en):
            bad_en.append('%s: the English example does not show %r: %r'
                          % (w['id'], en, w.get('ex_en')))
        if w['id'] not in AR_EXEMPT and not ar_is_label(w.get('ar')) and not shows_ar(w.get('ex_ar'), w.get('ar')):
            bad_ar.append('%s: the Arabic example does not show %r: %r'
                          % (w['id'], w.get('ar'), w.get('ex_ar')))
        ar_fields = [w.get('ar') or '', w.get('ex_ar') or '', w.get('pos') or '']
        en_fields = [en, w.get('ex_en') or '']
        for f in ar_fields:
            if LAT_CH.search(f) or not AR_CH.search(f):
                bad_lang.append('%s: %r is not Arabic' % (w['id'], f))
        for f in en_fields:
            if AR_CH.search(f) or not LAT_CH.search(f):
                bad_lang.append('%s: %r is not English' % (w['id'], f))
    return bad_spelling, bad_en, bad_ar, bad_lang


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', OUT,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        print('FAIL: the data modules do not compile')
        return 1
    run = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if run.returncode != 0:
        print(run.stderr)
        print('FAIL: the check did not run')
        return 1
    data = json.loads(run.stdout)
    vocab = data['vocab']
    alias = data['alias']
    fails = []

    ids = {}
    heads = {}
    for w in vocab:
        if w['id'] in ids:
            fails.append('id %s appears twice in the bank' % w['id'])
        ids[w['id']] = w
        key = (w['en'] or '').strip().lower()
        if key in heads:
            fails.append('headword %r is in the bank twice (%s, %s)' % (key, heads[key], w['id']))
        heads[key] = w['id']
        for f in FIELDS:
            if not w.get(f):
                fails.append('%s is missing %s' % (w['id'], f))

    for src, dst in alias.items():
        if dst not in ids:
            fails.append('ALIAS points %s at %s, which is not in the bank' % (src, dst))

    rows = unit_rows()
    registered = set(data['units'])
    pending = {}
    for name, w in rows:
        wid = w['id']
        unit = w.get('unit') or ''
        if unit and unit not in registered:
            # a unit mid-build: its file exists but the unit is not in the bank yet,
            # because a word screen must not go live before its clips do
            pending.setdefault(unit, []).append(wid)
            continue
        if wid not in ids and wid not in alias:
            fails.append('%s: %s (%s) is in a unit file but not in the bank and has no alias'
                         % (name, wid, w.get('en')))

    # headwords defined in more than one unit file, with the glosses they carry
    seen = {}
    for name, w in rows:
        seen.setdefault(w['en'].strip().lower(), []).append((name, w['id'], w.get('ar', '')))
    multi = {k: v for k, v in seen.items() if len(v) > 1}
    disagree = {k: v for k, v in multi.items() if len({x[2] for x in v}) > 1}

    print('bank: %d entries, %d unit-file rows, %d headwords defined more than once, %d of those with different glosses'
          % (len(vocab), len(rows), len(multi), len(disagree)))
    for unit, wids in sorted(pending.items()):
        print('  not registered yet: %s, %d rows waiting for its clips' % (unit, len(wids)))
    for k, v in sorted(disagree.items()):
        print('  %-12s %s' % (k, ' | '.join('%s %s %r' % x for x in v)))
    bad_spelling, bad_en, bad_ar, bad_lang = spelling_and_examples(vocab)
    for title, group in (('spelling: a headword English capitalises', bad_spelling),
                         ('the word: an English example that is not about its word', bad_en),
                         ('the word: an Arabic example that is not about its gloss', bad_ar),
                         ('language: a field in the wrong language', bad_lang)):
        print('%s: %d' % (title, len(group)))
        for line in group[:40]:
            print('  ' + line)
        fails.extend(group)

    if fails:
        print('failures: %d' % len(fails))
        for f in fails[:20]:
            print('  ' + f)
        return 1
    print('PASS: one entry per headword, one id per word, every entry complete, every row accounted for.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
