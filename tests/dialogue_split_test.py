#!/usr/bin/env python3
"""A line is rendered one sentence at a time, so the engine cannot drop its tail.

kokoro dropped the second sentence of D55-13-B on every take - 6.46 s of "It is
included, and the password is on the card." with "There is a garage under the
hotel, with no charge." missing - while that sentence on its own rendered fine.
The line check caught it, which is the right outcome, but a truncated line that
ships is worse than one that blocks a rebuild, so the generator splits the line
and joins the takes.

This holds the split with a stub engine: it must be called once per sentence, and
the joined samples must be longer than any single take. A one-sentence line must
still be a single call, so the split cannot quietly change every other clip.

Run: python3 tests/dialogue_split_test.py
"""
import os
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))

import generate_dialogue_audio as G  # noqa: E402

SR = 24000


class Stub:
    def __init__(self):
        self.calls = []

    def create(self, text, voice=None, speed=1.0, lang='en-us'):
        self.calls.append(text)
        return np.ones(int(0.5 * SR), dtype='float32') * 0.1, SR


def main():
    two = 'It is included, and the password is on the card. There is a garage under the hotel, with no charge.'
    one = 'It is included, and the password is on the card.'

    stub = Stub()
    samples, sr = G.synth(stub, two, 'am_michael')
    print('two-sentence line: %d call(s), %.2fs of audio' % (len(stub.calls), len(samples) / sr))
    if len(stub.calls) != 2:
        print('FAIL: the engine was called %d time(s) for a two-sentence line' % len(stub.calls))
        return 1
    if len(samples) / sr <= 0.5:
        print('FAIL: the joined audio is no longer than a single take, so a sentence was dropped')
        return 1

    stub = Stub()
    samples, sr = G.synth(stub, one, 'am_michael')
    print('one-sentence line: %d call(s), %.2fs of audio' % (len(stub.calls), len(samples) / sr))
    if len(stub.calls) != 1:
        print('FAIL: a single sentence was split into %d call(s)' % len(stub.calls))
        return 1
    print('ok: each sentence is rendered and joined, and a single sentence stays one take')
    return 0


if __name__ == '__main__':
    sys.exit(main())
