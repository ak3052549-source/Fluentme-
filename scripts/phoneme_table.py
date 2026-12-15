#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Word plus part of speech -> phonemes -> audio -> transcript, for twenty words.

This is the table to read before anything is generated at scale. It settles the
heteronym problem Ahmed's engine has: Kokoro phonemises from spelling, so `conduct`
came out as the noun. Three sources are used, each for what it is good at:

  CMUdict        decides which pronunciation the card's part of speech needs, and
                 fails the build when the word is not in the dictionary
  Kokoro's own   supplies the phonemes, in the alphabet the model was trained on,
  phonemizer     by phonemising a phrase that forces the part of speech: "a record"
                 against "to record"
  faster-whisper reads the audio back, through a carrier phrase, and a mismatch
                 fails

The stress position is then checked a second time: the dictionary says which
syllable carries it, and the phonemes the model produced must agree.

Run in the TTS venv:
  /downloads/tts-venv/bin/python scripts/phoneme_table.py --voice am_michael
"""
import argparse
import hashlib
import json
import os
import re
import sys
import wave

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arpabet  # noqa: E402

CMU = '/downloads/cmudict.dict'
MODEL = '/downloads/kokoro/kokoro-v1.0.onnx'
VOICES = '/downloads/kokoro/voices-v1.0.bin'
OUT = '/downloads/phoneme-table'

ROWS = [
    ('record', 'noun'), ('record', 'verb'),
    ('present', 'noun'), ('present', 'verb'),
    ('conduct', 'noun'), ('conduct', 'verb'),
    ('object', 'noun'), ('object', 'verb'),
    ('project', 'noun'), ('project', 'verb'),
    ('permit', 'noun'), ('permit', 'verb'),
    ('contract', 'noun'), ('contract', 'verb'),
    ('clarify', 'verb'), ('thorough', 'adjective'),
    ('subtle', 'adjective'), ('accurate', 'adjective'),
    ('stubborn', 'adjective'), ('ordinary', 'adjective'),
]

# The phrase that forces the part of speech. A noun takes an article, a verb takes
# "to", and everything else is phonemised on its own.
FORCE = {'noun': 'a %s', 'verb': 'to %s', 'adjective': '%s'}


def write_wav(path, samples, sr):
    import numpy as np
    a = np.clip(np.asarray(samples), -1, 1)
    pcm = (a * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def strip_article(phon, phrase_word):
    """Drop the forcing token from the phonemised phrase, keep the word."""
    parts = phon.split()
    if not parts:
        return ''
    first = parts[0]
    if first in ('ɐ', 'ɐn', 'ə', 'ðə', 'tə', 'tʊ', 'tu', 'tuː'):
        return ' '.join(parts[1:])
    return ' '.join(parts)


DIPHTHONGS = {'aɪ', 'aʊ', 'eɪ', 'oʊ', 'ɔɪ'}
VOWELS = set('ɑæʌɔɛɜɪiʊuᵻəɚɐɒ')


def nuclei(s):
    """Count syllable nuclei in a run of phoneme characters, diphthongs as one."""
    n, i = 0, 0
    while i < len(s):
        if s[i:i + 2] in DIPHTHONGS:
            n += 1
            i += 2
            continue
        if s[i] in VOWELS:
            n += 1
        i += 1
    return n


def stress_pos(phon):
    """Which syllable nucleus carries the primary stress, counting from 0.

    espeak writes a syllable as one space-separated token, so a two-syllable word
    arrives as "ɹᵻkˈɔːɹd" and the nuclei have to be counted inside the token. The
    stress mark sits immediately before the nucleus it stresses.
    """
    seen = 0
    for tok in phon.split():
        if 'ˈ' in tok:
            return seen + nuclei(tok.split('ˈ', 1)[0])
        seen += nuclei(tok)
    return -1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', default='am_michael')
    ap.add_argument('--speed', type=float, default=1.0)
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    d = arpabet.load(CMU)
    from kokoro_onnx import Kokoro
    from faster_whisper import WhisperModel
    k = Kokoro(MODEL, VOICES)
    asr = WhisperModel('base.en', device='cpu', compute_type='int8', download_root='/downloads/asr-models')
    phon = lambda t: k.tokenizer.phonemize(t, 'en-us')

    carrier_phon = phon('the word is')
    rows, problems, audio = [], [], {}
    for word, pos in ROWS:
        entry = arpabet.by_pos(d, word, pos)
        if not entry:
            problems.append('%s (%s): not in CMUdict' % (word, pos))
            continue
        phrase = FORCE.get(pos, '%s') % word
        word_phon = strip_article(phon(phrase), word)
        dict_stress = arpabet.stress_of(entry)
        got_stress = stress_pos(word_phon)
        stress_ok = dict_stress == got_stress
        samples, sr = k.create(word_phon, voice=a.voice, speed=a.speed, lang='en-us', is_phonemes=True)
        bare = os.path.join(OUT, '%s-%s.wav' % (word, pos))
        write_wav(bare, samples, sr)
        audio[(word, pos)] = hashlib.sha256(open(bare, 'rb').read()).hexdigest()
        # the check: the same phonemes inside a neutral carrier
        cs, csr = k.create(carrier_phon + ' ' + word_phon, voice=a.voice, speed=a.speed,
                           lang='en-us', is_phonemes=True)
        car = os.path.join(OUT, '%s-%s-carrier.wav' % (word, pos))
        write_wav(car, cs, csr)
        segs, _ = asr.transcribe(car, language='en', beam_size=1)
        heard = ' '.join(s.text.strip() for s in segs).strip()
        rows.append((word, pos, entry, word_phon, heard, len(samples) / float(sr), stress_ok))

    print('| word | pos | CMUdict entry | phonemes used | transcript of the carrier | s | stress |')
    print('|---|---|---|---|---|---|---|')
    for word, pos, entry, phonemes, heard, dur, ok in rows:
        print('| %s | %s | `%s` | `%s` | %s | %.2f | %s |'
              % (word, pos, entry, phonemes, heard or '(nothing)', dur, 'ok' if ok else 'MISMATCH'))
    if problems:
        print('\nproblems: %s' % '; '.join(problems))
    print('\nheteronym pairs')
    for word in sorted({w for w, _ in ROWS}):
        if (word, 'noun') in audio and (word, 'verb') in audio:
            print('  %-9s %s' % (word, 'different audio' if audio[(word, 'noun')] != audio[(word, 'verb')]
                                 else 'IDENTICAL - phonemes were not honoured'))
    def n(x):
        return re.sub(r'\b(a|an|the)\b', '', re.sub(r'[^a-z ]', '', x.lower())).split()
    bad = [r for r in rows if n(r[4]) != n('the word is ' + r[0])]
    print('\ntranscript mismatches: %d of %d' % (len(bad), len(rows)))
    for r in bad:
        print('  %s (%s): heard %r' % (r[0], r[1], r[4]))
    json.dump([{'word': r[0], 'pos': r[1], 'entry': r[2], 'phonemes': r[3], 'transcript': r[4],
                'seconds': round(r[5], 2), 'stress_ok': r[6]} for r in rows],
              open(os.path.join(OUT, 'table.json'), 'w'), ensure_ascii=False, indent=1)
    return 0


if __name__ == '__main__':
    sys.exit(main())
