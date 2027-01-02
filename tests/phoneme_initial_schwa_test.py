#!/usr/bin/env python3
"""No word clip may be generated from a phoneme string that opens on a naked unstressed schwa.

On 2 January C2U2-23 «offence» was found saying «I fans». The string was əˈfɛns, taken from the
hand-written table in audio/phoneme-exceptions.tsv, and a fresh synthesis of that string reproduces
«I fans» every time: the word is utterance-initial and unstressed, so the model moves the vowel. The
same word inside the carrier phrase («the word is offence») is right, because it is no longer
utterance-initial.

So the rule is about the string, not about the word: a word clip whose phonemes begin with a vowel and
then the stress mark, with nothing before it, is a clip the model will not say. The fix that was heard
back is ˈɒfɛns - stress on the first syllable.

This reads every unit's manifest, word clips only. It says nothing about a string that opens with a
stressed vowel (ˈɒfɛns), a vowel with a consonant after it (ɐsˈɛs), or any sentence or dialogue clip,
which are never utterance-initial in this sense.

Run: python3 tests/phoneme_initial_schwa_test.py [--plant]
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BARE_SCHWA = re.compile(r'^[əɐɚ]ˈ')
VOWELS = set('ɑæʌɔɛɜɪiʊuəɚɐɒᵻ')


def word_clips():
    for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'manifest.json'))):
        unit = os.path.basename(os.path.dirname(path))
        with open(path, encoding='utf-8') as f:
            man = json.load(f)
        for c in man.get('word_clips') or []:
            ph = c.get('phonemes') or ''
            if ph:
                yield unit.upper(), c.get('file', ''), c.get('text', ''), ph


def main():
    plant = '--plant' in sys.argv[1:]
    bad = []
    seen = 0
    for unit, f, word, ph in word_clips():
        seen += 1
        if BARE_SCHWA.match(ph):
            bad.append((unit, f, word, ph))
    # The rule must still fire on the string it was written for, or a green here means nothing.
    if not BARE_SCHWA.match('əˈfɛns'):
        print('FAIL the rule does not fire on əˈfɛns, the string that started this')
        return 1
    if plant:
        bad.append(('PLANT', 'planted', 'offence', 'əˈfɛns'))
    if bad:
        for unit, f, word, ph in bad:
            print('  %-6s %-34s %-14s %s' % (unit, os.path.basename(f), word, ph))
        print('FAIL %d word clip(s) open on a naked unstressed schwa; the model does not say those'
              % len(bad))
        return 1
    print('phoneme_initial_schwa_test: %d word clip(s) read, none opens on a naked unstressed schwa'
          % seen)
    return 0


if __name__ == '__main__':
    sys.exit(main())
