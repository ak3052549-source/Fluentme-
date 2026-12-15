#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Stress is checked where it is knowable: at generation, against the dictionary.

The per-clip recogniser check answers one question - does the audio say the right
sounds - and it is deliberately stress-insensitive, because faster-whisper is not
reliable about stress and putting stress into that comparison fails good clips.
So it cannot tell `object` the noun from `object` the verb: same segments, one
stressed syllable apart. That is a defect class it cannot see, and it must not be
asked to.

This gate asks the other question, with no recogniser in the loop. Before a clip
is synthesised, the phonemes that will be handed to the model must carry the
primary stress on the syllable CMUdict names for that card's part of speech.

It speaks only where the dictionary has rival stress patterns - record, present,
object, conduct - because that is where the part of speech decides which word
this is. A word with one stress pattern has nothing for the part of speech to
choose, and a single CMUdict entry that disagrees with the model is the
dictionary's simplification, not a fault in the clip (overlook: CMUdict marks the
first syllable, the verb is ˌoʊvɚlˈʊk).

Run:
  python3 scripts/stress_gate.py --word object --pos verb --from-pos noun
      (proves the gate red: the noun phonemes on the verb card)
  python3 scripts/stress_gate.py --word object --pos verb
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arpabet  # noqa: E402
from phoneme_table import stress_pos  # noqa: E402

CMU = '/downloads/cmudict.dict'


def verdict(word, pos, phonemes, d):
    """None when the stress sits where the dictionary puts it for this POS.

    Otherwise a message naming the word and the part of speech, so a build
    failure says which card is wrong instead of which syllable.
    """
    entry, _note = arpabet.by_pos(d, word, pos)
    if entry is None:
        return None  # absence from the dictionary is the generator's failure, not this gate's
    variants = arpabet.variants(d, word)
    if len({arpabet.stress_of(e) for e in variants}) < 2:
        return None  # one stress pattern: nothing here for the part of speech to decide
    want = arpabet.stress_of(entry)
    got = stress_pos(phonemes)
    if got == want:
        return None
    return ('%s (%s): the phonemes put the primary stress on syllable %d, the '
            'dictionary puts it on %d for the %s'
            % (word, pos, got + 1, want + 1, pos))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--word', required=True)
    ap.add_argument('--pos', required=True)
    ap.add_argument('--from-pos', help='use the dictionary phonemes for this other part of speech, to prove the gate red')
    ap.add_argument('--cmu', default=CMU)
    a = ap.parse_args()
    d = arpabet.load(a.cmu)
    entry, note = arpabet.by_pos(d, a.word, a.from_pos or a.pos)
    if entry is None:
        print('FAIL: %r is not in CMUdict' % a.word)
        return 1
    phon = arpabet.to_ipa(entry)
    bad = verdict(a.word, a.pos, phon, d)
    print('%s as %s: phonemes %r (%s)' % (a.word, a.pos, phon, note))
    if bad:
        print('FAIL: ' + bad)
        return 1
    print('ok: the stress is where the dictionary puts it for the %s' % a.pos)
    return 0


if __name__ == '__main__':
    sys.exit(main())
