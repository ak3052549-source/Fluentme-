#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""CMUdict ARPAbet to the IPA that Kokoro's phoneme input expects.

Why: Kokoro phonemises plain text by spelling, and English heteronyms break that.
`conduct` came out as the noun and `present` as the noun too, which for a learner
is a different word. CMUdict carries both pronunciations with the stress marked,
so the part of speech we already store on every card picks the right entry, and
the phonemes are handed to the model instead of guessed.

The mapping is ARPAbet to IPA in the espeak alphabet Kokoro uses, with stress as
ˈ and ˌ placed before the onset of the stressed syllable rather than before the
vowel, because that is where IPA puts it and what the model was trained on.
"""
import re

VOWELS = {
    'AA': 'ɑː', 'AE': 'æ', 'AH': 'ʌ', 'AO': 'ɔː', 'AW': 'aʊ', 'AY': 'aɪ',
    'EH': 'ɛ', 'ER': 'ɜːɹ', 'EY': 'eɪ', 'IH': 'ɪ', 'IY': 'iː', 'OW': 'oʊ',
    'OY': 'ɔɪ', 'UH': 'ʊ', 'UW': 'uː',
}
# AH0 is the schwa, which is not the stressed AH and must not be written ʌ.
REDUCED = {'AH': 'ə', 'ER': 'ɚ'}
CONSONANTS = {
    'B': 'b', 'CH': 'tʃ', 'D': 'd', 'DH': 'ð', 'F': 'f', 'G': 'ɡ', 'HH': 'h',
    'JH': 'dʒ', 'K': 'k', 'L': 'l', 'M': 'm', 'N': 'n', 'NG': 'ŋ', 'P': 'p',
    'R': 'ɹ', 'S': 's', 'SH': 'ʃ', 'T': 't', 'TH': 'θ', 'V': 'v', 'W': 'w',
    'Y': 'j', 'Z': 'z', 'ZH': 'ʒ',
}


def parse(entry):
    """'R AH0 K AO1 R D' -> [('R', 0), ('AH', 0), ('K', 0), ('AO', 1), ('R', 0), ('D', 0)]"""
    out = []
    for tok in entry.split():
        m = re.match(r'^([A-Z]+)([0-2])?$', tok)
        if not m:
            raise ValueError('not an ARPAbet token: %r' % tok)
        base, stress = m.group(1), int(m.group(2) or 0)
        if base not in VOWELS and base not in CONSONANTS:
            raise ValueError('unknown phone: %r' % tok)
        out.append((base, stress))
    return out


def to_ipa(entry):
    phones = parse(entry)
    # syllables: onset consonants, a vowel, then coda consonants up to the next vowel
    syls, cur = [], []
    for base, stress in phones:
        cur.append((base, stress))
        if base in VOWELS:
            syls.append(cur)
            cur = []
    if cur:
        if syls:
            syls[-1].extend(cur)
        else:
            syls.append(cur)
    # A syllable's onset keeps only the longest legal onset: "con-duct" is
    # kən-dʌkt, not kə-ndʌkt, because "nd" is not an onset English allows. Whatever
    # is not a legal onset belongs to the previous syllable's coda.
    ONSETS2 = {'pl', 'pr', 'br', 'tr', 'dr', 'kr', 'kl', 'ɡr', 'ɡl', 'fl', 'fr', 'θr',
               'ʃr', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'bl', 'tw', 'kw', 'hj',
               'tʃ', 'dʒ'}
    for i in range(1, len(syls)):
        onset = []
        for base, stress in syls[i]:
            if base in VOWELS:
                break
            onset.append((base, stress))
        if not onset:
            continue
        keep = 1
        if len(onset) >= 2:
            pair = CONSONANTS[onset[-2][0]] + CONSONANTS[onset[-1][0]]
            if pair in ONSETS2:
                keep = 2
        moved = onset[:-keep]
        if moved:
            syls[i - 1] = syls[i - 1] + moved
            syls[i] = syls[i][len(moved):]
    out = []
    for syl in syls:
        mark = ''
        for base, stress in syl:
            if base in VOWELS and stress == 1:
                mark = 'ˈ'
            elif base in VOWELS and stress == 2:
                mark = 'ˌ'
        out.append(mark)
        for base, stress in syl:
            if base in VOWELS:
                if stress == 0 and base in REDUCED:
                    out.append(REDUCED[base])
                else:
                    out.append(VOWELS[base])
            else:
                out.append(CONSONANTS[base])
    return ''.join(out)


def stress_of(entry):
    """Which syllable carries primary stress, counting from 0, or -1."""
    n = -1
    for base, stress in parse(entry):
        if base in VOWELS:
            n += 1
            if stress == 1:
                return n
    return -1


def variants(d, word):
    """Every CMUdict entry for a word: base first, then (2), (3) ..."""
    out = []
    if word in d:
        out.append(d[word])
    i = 2
    while '%s(%d)' % (word, i) in d:
        out.append(d['%s(%d)' % (word, i)])
        i += 1
    return out


def by_pos(d, word, pos):
    """The entry that matches the part of speech, and the reason it was chosen.

    Returns (entry, note). `entry` is None only when the word is genuinely absent
    from the dictionary - a real build failure. When the word is present but no
    entry matches the part-of-speech rule, the base entry is used and the note says
    so, because the rule is a rule about heteronyms, not about every word:

      * the stress rule only applies when the entries differ in where the primary
        stress falls, which is what a heteronym is (record, present, conduct)
      * a word with two primary stresses of its own (underestimate is AH1 ... EH1)
        has nothing for the rule to choose between
      * a word with an alternate pronunciation and one stress pattern is one word
        with two ways of saying it, not a noun and a verb

    Getting this wrong is how a gate starts failing words that are in the
    dictionary, and every such failure looks like a fact about the dictionary.
    """
    vs = variants(d, word)
    if not vs:
        return None, 'not in CMUdict'
    if len(vs) == 1:
        return vs[0], 'single entry'
    stresses = {stress_of(e) for e in vs}
    if len(stresses) < 2:
        return vs[0], 'entries share one stress pattern, so not a heteronym'
    if sum(1 for ph in vs[0].split() if ph[-1].isdigit()) > 2:
        # the noun-first / verb-second rule is about two-syllable heteronyms
        # (record, present, object). On a longer word a variant with different
        # stress is an alternate saying, not the other part of speech:
        # effectiveness is IH0 F EH1 K T IH0 V N AH0 S, stress on syllable 2,
        # and the (2) entry IY1 F EH0 ... is not its noun stress.
        return vs[0], 'more than two syllables, so not a two-syllable heteronym'
    verb = (pos or '').lower().startswith('verb')
    want = 1 if verb else 0
    for e in vs:
        if stress_of(e) == want:
            return e, 'heteronym, %s takes stress %d' % (pos or 'noun', want)
    return vs[0], 'no entry matched %r, base entry used' % (pos,)


def load(path):
    d = {}
    with open(path, encoding='utf-8', errors='replace') as fh:
        for line in fh:
            line = line.split('#')[0].strip()
            if not line:
                continue
            parts = line.split()
            if len(parts) < 2:
                continue
            d[parts[0]] = ' '.join(parts[1:])
    return d
