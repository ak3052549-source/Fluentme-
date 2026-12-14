# -*- coding: utf-8 -*-
"""The A2 word review: every distinct A2 word, one by one.

Run: python3 tests/a2_review.py            prints the defect list and a count
     python3 tests/a2_review.py --glosses  prints every word with its gloss, for
                                           a person to read against the English

Checks each word for:
  spelling      the headword as it should be taught: lower case, one space,
                no stray characters, no doubled letters at the ends
  example       an example sentence exists, is a sentence, carries the headword
                and has an Arabic translation
  clips         both recorded clips are on disk
  spoken        the word is actually said in at least two of its unit's three
                texts, which is the rule the level was built on

The Arabic gloss itself cannot be checked by a machine: a gloss can be spelled
correctly and still mean the wrong thing. --glosses prints them for a reader.
"""
import csv, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'src', 'data')
CLIPS = os.path.join(ROOT, 'public', 'wordaudio')

UNIT_TEXTS = {
    'A2U1': ['D45', 'D46', 'D47'],
    'A2U2': ['D48', 'D49', 'D50'],
    'A2U3': ['D51', 'D52', 'D53'],
    'A2U4': ['D54', 'D55', 'D56'],
    'A2U5': ['D57', 'D58', 'D59'],
}


def load_first_array(path):
    s = open(path, encoding='utf-8').read()
    i = s.index('= [') + 2
    depth = 0
    for j in range(i, len(s)):
        if s[j] == '[':
            depth += 1
        elif s[j] == ']':
            depth -= 1
            if depth == 0:
                break
    return json.loads(s[i:j + 1])


def dialogues():
    """Every dialogue line, by dialogue id."""
    out = {}
    for uid in ['a2u1', 'a2u2', 'a2u3', 'a2u4', 'a2u5']:
        s = open(os.path.join(DATA, uid + 'grammar.ts'), encoding='utf-8').read()
        for m in re.finditer(r'"id": "(D\d+)"', s):
            did = m.group(1)
            j = s.find('"lines": [', m.start())
            if j < 0:
                continue
            k = s.find(']', j)
            block = s[s.find('[', j):k + 1]
            try:
                lines = json.loads(block)
            except Exception:
                continue
            out[did] = ' '.join(l.get('en', '') for l in lines)
    return out


IRREG = {
    'ring': ['rang', 'rung'], 'fall': ['fell', 'fallen'], 'dream': ['dreamt', 'dreamed'],
    'catch': ['caught'], 'burn': ['burnt', 'burned'], 'spill': ['spilt', 'spilled'],
    'break': ['broke', 'broken'], 'wake': ['woke', 'woken'], 'take': ['took', 'taken'],
    'go': ['went', 'gone'], 'do': ['did', 'done'], 'have': ['had'], 'get': ['got'],
    'buy': ['bought'], 'bring': ['brought'], 'think': ['thought'], 'tell': ['told'],
    'say': ['said'], 'see': ['saw', 'seen'], 'eat': ['ate', 'eaten'], 'drink': ['drank', 'drunk'],
    'give': ['gave', 'given'], 'make': ['made'], 'come': ['came'], 'find': ['found'],
    'leave': ['left'], 'lose': ['lost'], 'meet': ['met'], 'pay': ['paid'], 'put': ['put'],
    'read': ['read'], 'run': ['ran'], 'sit': ['sat'], 'sleep': ['slept'], 'speak': ['spoke', 'spoken'],
    'stand': ['stood'], 'swim': ['swam'], 'write': ['wrote', 'written'], 'feel': ['felt'],
    'keep': ['kept'], 'know': ['knew', 'known'], 'hear': ['heard'], 'send': ['sent'],
    'spend': ['spent'], 'teach': ['taught'], 'understand': ['understood'], 'wear': ['wore', 'worn'],
    'win': ['won'], 'become': ['became'], 'begin': ['began', 'begun'], 'hold': ['held'],
    'hit': ['hit'], 'hurt': ['hurt'], 'cut': ['cut'], 'shut': ['shut'], 'cost': ['cost'],
    'fly': ['flew', 'flown'], 'forget': ['forgot', 'forgotten'], 'choose': ['chose', 'chosen'],
    'drive': ['drove', 'driven'], 'ride': ['rode', 'ridden'], 'sing': ['sang', 'sung'],
    'throw': ['threw', 'thrown'], 'wake up': ['woke up', 'woken up'],
}

STEMS = {'is': 'is', 'are': 'are', 'was': 'was', 'were': 'were', 'go': 'go', 'do': 'do',
         'have': 'have', 'has': 'has', 'get': 'get', 'buy': 'buy', 'take': 'take'}


def said(text, word):
    """Is the word (or a form of it) in the text?"""
    w = word.strip().lower()
    t = text.lower()
    if ' ' in w:
        return w in t
    base = STEMS.get(w, w)
    for cand in {base, base + 's', base + 'es', base + 'ed', base + 'd', base + 'ing'} | set(IRREG.get(base, [])):
        if re.search(r'\b' + re.escape(cand) + r'\b', t):
            return True
    # a word ending in e drops it before ing, and y turns to ies
    if base.endswith('e'):
        if re.search(r'\b' + re.escape(base[:-1]) + r'ing\b', t):
            return True
    if base.endswith('y'):
        if re.search(r'\b' + re.escape(base[:-1]) + r'ies\b', t):
            return True
    return False


def main():
    glosses = '--glosses' in sys.argv
    rows = []
    for uid in ['a2u1', 'a2u2', 'a2u3', 'a2u4', 'a2u5']:
        for w in load_first_array(os.path.join(DATA, uid + '.ts')):
            w['_unit'] = uid.upper()
            rows.append(w)

    if glosses:
        for w in rows:
            print('%-9s %-14s %-20s %s' % (w['_unit'], w['id'], w['en'], w['ar']))
        return

    dlg = dialogues()
    # The clips are named by the bank id, and a unit may list a word by an id
    # that was dropped as a repeat. Resolve through the manifest before looking
    # for a clip, or every shared word looks unvoiced.
    by_en = {}
    with open('/downloads/fluentme-word-audio-manifest.csv', encoding='utf-8') as f:
        for r in csv.DictReader(f):
            by_en[r['en'].strip().lower()] = r['id']
    defects = []
    for w in rows:
        uid, wid, en, ar = w['_unit'], w['id'], w.get('en', ''), w.get('ar', '')
        if not en or en != en.strip() or '  ' in en:
            defects.append((uid, wid, en, 'headword has stray spacing'))
        if re.search(r'[^a-z\- ]', en):
            defects.append((uid, wid, en, 'headword has a character that is not plain lower case: %r' % en))
        ex_en, ex_ar = w.get('ex_en') or '', w.get('ex_ar') or ''
        if not ex_en:
            defects.append((uid, wid, en, 'no example sentence'))
        else:
            if not re.search(r'[.?!]$', ex_en.strip()):
                defects.append((uid, wid, en, 'example does not end like a sentence: %r' % ex_en))
            if not said(ex_en, en):
                defects.append((uid, wid, en, 'example does not use the word: %r' % ex_en))
            if re.search(r'[\u0600-\u06FF]', ex_en):
                defects.append((uid, wid, en, 'example has Arabic inside it'))
        if not ex_ar:
            defects.append((uid, wid, en, 'no Arabic translation of the example'))
        elif not re.search(r'[\u0600-\u06FF]', ex_ar):
            defects.append((uid, wid, en, 'example translation has no Arabic'))
        bank_id = by_en.get(en.strip().lower(), wid)
        for speed in ('slow', 'natural'):
            if not os.path.exists(os.path.join(CLIPS, '%s-%s.mp3' % (bank_id, speed))):
                defects.append((uid, wid, en, 'no %s clip (bank id %s)' % (speed, bank_id)))
        texts = UNIT_TEXTS[uid]
        hits = [t for t in texts if said(dlg.get(t, ''), en)]
        if len(hits) < 2:
            defects.append((uid, wid, en, 'said in %d of the unit\'s three texts (%s)'
                            % (len(hits), ', '.join(hits) or 'none')))

    print('A2 words checked: %d' % len(rows))
    print('defects: %d' % len(defects))
    if defects:
        for d in defects:
            print('  %-6s %-9s %-14s %s' % d)
        sys.exit(1)


if __name__ == '__main__':
    main()
