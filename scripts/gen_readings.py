#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Arabic reading under every English word and sentence, from the dictionary the audio came from.

The source is CMUdict, through scripts/arpabet.py, which is the same path the shipped recordings
were generated from: the card's part of speech picks the entry (conduct the noun against conduct
the verb), the entry gives the phonemes, and the reading is written from the phonemes. Nothing is
read off the spelling, which is the fault the learner reported - "knew" spelled with a k that is
not said.

The scheme, stated once and used everywhere (decided with main at 16:28):

  consonants  b ب  p پ  t ت  d د  k ك  g گ  f ف  v ڤ  s س  z ز  sh ش  zh ژ
              ch تش  j ج  th ث  dh ذ  h ه  m م  n ن  ng نج  l ل  r ر  w و  y ي
  vowels      iː ي  ɪ ِ  eɪ ي  ɛ ِ  æ ا  ʌ َ  ə ِ  ɑː ا  ɔː و  oʊ و  ʊ ُ  uː و
              aɪ اي  aʊ او  ɔɪ وي  ɜː ر  ɚ ر

Three rules that follow from it:
  * a short vowel is a diacritic and a long one is a letter, so "sit" and "seat" stay different
    words on the card;
  * a word never starts on a bare diacritic: it takes إ / أُ / أ in front of it;
  * ɚ and ɜː are written ر, not ير - Egyptian writes mother as مَذر, and مَذير reads as -eer.

Silent letters are found, not listed from memory: a pattern proposes the letter (kn-, wr-, -mb,
-gh-, -lk-, -bt, ps-, gn-, rh-, -st-, -mn), and the phoneme string has to agree that the sound is
absent before the card says so. The card then names the letter that is written and not said.

    python3 scripts/gen_readings.py a1 [--write]
"""
import argparse
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import arpabet  # noqa: E402

CMU = '/downloads/cmudict.dict'

CONS = {'B': 'ب', 'CH': 'تش', 'D': 'د', 'DH': 'ذ', 'F': 'ف', 'G': 'گ', 'HH': 'ه', 'JH': 'ج',
        'K': 'ك', 'L': 'ل', 'M': 'م', 'N': 'ن', 'NG': 'نج', 'P': 'پ', 'R': 'ر', 'S': 'س',
        'SH': 'ش', 'T': 'ت', 'TH': 'ث', 'V': 'ڤ', 'W': 'و', 'Y': 'ي', 'Z': 'ز', 'ZH': 'ژ'}
VOW = {'AA': 'ا', 'AE': 'ا', 'AH': 'َ', 'AO': 'و', 'AW': 'او', 'AY': 'اي', 'EH': 'ِ', 'ER': 'ر',
       'EY': 'ي', 'IH': 'ِ', 'IY': 'ي', 'OW': 'و', 'OY': 'وي', 'UH': 'ُ', 'UW': 'و'}
CARRIER = {'ِ': 'إِ', 'ُ': 'أُ', 'َ': 'أَ'}

# A pattern proposes, the phonemes confirm. (regex on the spelling, letter, phone that would have
# to be present for the letter to be sounded)
SILENT = [
    (r'^kn', 'k', 'K'), (r'^wr', 'w', 'W'), (r'mb$', 'b', 'B'), (r'mn$', 'n', 'N'),
    (r'gh', 'gh', None), (r'lk', 'l', 'L'), (r'lm$', 'l', 'L'), (r'bt$', 'b', 'B'),
    (r'^ps', 'p', 'P'), (r'^gn', 'g', 'G'), (r'^rh', 'h', 'HH'), (r'st', 't', 'T'),
    (r'^sc', 'c', 'S'), (r'^h', 'h', 'HH'),
]

# Written and saying something other than what the letters usually say. This is not silence and
# must never be described as silence: the ch of stomach and school says /k/, so a learner told the
# ch is not pronounced would drop it and say a word that is not English. What he needs is what the
# letters say, not what to ignore.
UNEXPECTED = [
    (r'ch', 'ch', 'CH', 'ك', 'K'),
    (r'ph', 'ph', 'P', 'ف', 'F'),
]


# Connected speech: the article and the commonest function words are said weakly in a sentence,
# and the dictionary only carries their strong form. A card that wrote "a" as ي inside a sentence
# would be writing a sound the recording does not make.
WEAK = {'a': 'ِ', 'an': 'ِن', 'the': 'ذِ', 'of': 'أَڤ', 'to': 'تِ', 'and': 'أَن', 'was': 'وِز',
        'can': 'كِن', 'for': 'فِر', 'from': 'فرِم', 'at': 'ِت', 'as': 'أَز', 'but': 'بَت',
        'are': 'أر', 'were': 'وِر', 'have': 'هَڤ', 'has': 'هَز', 'had': 'هَد', 'do': 'دِ',
        'does': 'دَز', 'you': 'يِ', 'your': 'يِر', 'some': 'سِم', 'than': 'ذَن', 'that': 'ذَت',
        'us': 'ِس', 'them': 'ذِم', 'there': 'ذِر', 'been': 'بِن', 'or': 'أر'}


def reading(entry):
    out = []
    for base, stress in arpabet.parse(entry):
        if base in VOW:
            if base == 'AH' and stress == 0:
                out.append('ِ')
            else:
                out.append(VOW[base])
        else:
            out.append(CONS.get(base, ''))
    s = ''.join(out)
    if s[:1] in CARRIER:
        s = CARRIER[s[0]] + s[1:]
    return s


def phones(entry):
    return [b for b, _ in arpabet.parse(entry)]


def silent_letters(word, entry):
    """The letters a reader would look for and not hear, confirmed against the phonemes."""
    w = word.lower()
    ph = phones(entry)
    out = []
    for pattern, letter, phone in SILENT:
        if not re.search(pattern, w):
            continue
        if pattern == '^wh':
            continue
        if letter == 'gh':
            if 'G' not in ph or 'HH' not in ph:
                out.append('gh')
            continue
        if phone and phone in ph:
            continue
        out.append(letter)
    if re.match(r'^wh', w):
        if 'HH' in ph and 'W' not in ph:
            out.append('w')
        elif 'W' in ph and 'HH' not in ph:
            out.append('h')
    return out


def unexpected_letters(word, entry):
    """Letters that are written and say something other than their usual sound."""
    w = word.lower()
    ph = phones(entry)
    out = []
    for pattern, letters, usual, arabic, actual in UNEXPECTED:
        if not re.search(pattern, w):
            continue
        if usual in ph:
            continue
        if actual in ph:
            out.append('%s في %s تُنطق %s' % (letters, word.lower(), arabic))
    return out


def card_rows(level):
    import glob
    pat = 'u[0-9]*.ts' if level == 'a1' else level + 'u*.ts'
    files = sorted(glob.glob(os.path.join(ROOT, 'src', 'data', pat)))
    rows = []
    for p in files:
        s = open(p, encoding='utf-8').read()
        i = s.find('= [', s.find('export const'))
        if i < 0:
            continue
        rows.extend(json.JSONDecoder().raw_decode(s[i + 2:])[0])
    return rows


def build(level, d):
    out = {}
    missing = []
    for c in card_rows(level):
        en = (c.get('en') or '').strip()
        if not en:
            continue
        pos = c.get('pos') or ''
        words = re.split(r'[\s\-]+', en)
        parts = []
        silent = []
        say = []
        ok = True
        for w in words:
            clean = re.sub(r'[^A-Za-z\']', '', w)
            if not clean:
                continue
            entry, _note = arpabet.by_pos(d, clean.lower(), pos)
            if not entry:
                missing.append(clean)
                ok = False
                continue
            parts.append(reading(entry))
            for letter in silent_letters(clean, entry):
                note = '%s في %s' % (letter, clean)
                if note not in silent:
                    silent.append(note)
            for note in unexpected_letters(clean, entry):
                if note not in say:
                    say.append(note)
        if not ok:
            continue
        sent = []
        for w in re.split(r'\s+', (c.get('ex_en') or '')):
            clean = re.sub(r"[^A-Za-z']", '', w)
            if not clean:
                sent.append(w)
                continue
            low = clean.lower()
            if low in WEAK:
                sent.append(WEAK[low])
                continue
            entry, _n = arpabet.by_pos(d, low, pos)
            sent.append(reading(entry) if entry else clean)
        out[c['id']] = {'w': ' '.join(parts), 's': ' '.join(sent), 'silent': silent, 'say': say}
    return out, missing


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('level')
    ap.add_argument('--write', action='store_true')
    args = ap.parse_args()
    d = arpabet.load(CMU)
    out, missing = build(args.level, d)
    print('%s: %d cards read, %d words not in CMUdict' % (args.level.upper(), len(out), len(missing)))
    if missing:
        print('missing:', sorted(set(missing))[:20])
    if args.write:
        p = os.path.join(ROOT, 'src', 'readings.ts')
        body = json.dumps(out, ensure_ascii=False, indent=4, sort_keys=True)
        by_en = {}
        for cid, r in out.items():
            for c in card_rows(args.level):
                if c.get('id') == cid and c.get('en'):
                    by_en[c['en']] = r
                    break
        open(p, 'w', encoding='utf-8').write(
            '// Generated by scripts/gen_readings.py from CMUdict. Do not edit by hand.\n'
            '// w: the word\'s reading, s: its example sentence\'s reading, silent: the letters written and not said.\n'
            'export type Reading = { w: string; s: string; silent: string[]; say: string[] };\n'
            'export const READINGS: Record<string, Reading> = ' + body + ';\n\n'
            'export const READING_BY_EN: Record<string, Reading> = '
            + json.dumps(by_en, ensure_ascii=False, indent=4, sort_keys=True) + ';\n')
        print('wrote', p)


if __name__ == '__main__':
    main()
