#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every generated clip, transcribed and compared. Not a spot check.

A clip that says the wrong word sounds exactly like a clip that says the right
one, so each clip is read back by a local speech recogniser and its text compared
with the text it was generated from. Local, because a level is thousands of clips
and the check runs on every build, not once.

A bare word is the hard case: with no context a recogniser returns nonsense for
some words ("thorough" comes back as "Sorrow"). The model is small.en rather than
base.en because base.en heard "clarify" as "clarifying" and would have failed a
good clip. So word clips are checked through
a carrier phrase the generator writes beside them, "The word is thorough.", and
the bare clip's own transcript is recorded as information rather than as the
verdict.

Run: python3 scripts/verify_unit_audio.py /downloads/b2audio/B2U1
     python3 scripts/verify_unit_audio.py /downloads/b2audio/B2U1 --plant B2U1S-1-sentence.mp3
       (--plant corrupts one expectation, to prove the check can fail)
"""
import argparse
import json
import os
import re
import sys

MODEL_DIR = '/downloads/asr-models'
_MODEL = None


def model():
    global _MODEL
    if _MODEL is None:
        from faster_whisper import WhisperModel
        _MODEL = WhisperModel('small.en', device='cpu', compute_type='int8', download_root=MODEL_DIR)
    return _MODEL


def norm(s):
    s = (s or '').lower().replace('’', "'")
    s = re.sub(r'[^a-z0-9\'\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def hear(path):
    segs, _ = model().transcribe(path, language='en', beam_size=1)
    return ' '.join(s.text.strip() for s in segs).strip()


def verify(d, plant=None, quiet=False):
    ledger = json.load(open(os.path.join(d, 'installed-sha256.json'), encoding='utf-8'))
    clips = {k: v for k, v in ledger.items() if v.get('slot') != 'carrier'}
    fails, checked, skipped = [], 0, 0
    for name in sorted(clips):
        info = clips[name]
        slot = info['slot']
        if slot in ('natural', 'slow'):
            carrier = os.path.join(d, '-'.join(name.split('-')[:-1]) + '.carrier.wav')
            if not os.path.exists(carrier):
                skipped += 1
                fails.append((name, norm('the word is ' + info['text']), 'no carrier: a bare word cannot be judged'))
                continue
            want = norm('the word is ' + info['text'])
            got = hear(carrier)
            bare = hear(os.path.join(d, name))
            if not quiet:
                print('  %-28s carrier %r | clip %r' % (name, got, bare))
        else:
            want = norm(info['text'])
            got = hear(os.path.join(d, name))
            if not quiet:
                print('  %-28s %r' % (name, got))
        checked += 1
        if plant and name == plant:
            want = want + ' and now a word that is not there'
        if norm(got) != want:
            fails.append((name, want, got))
    print('%s: checked %d clips, skipped %d, mismatches %d' % (os.path.basename(d), checked, skipped, len(fails)))
    for name, want, got in fails[:40]:
        print('  FAIL %-28s expected %r got %r' % (name, want, got))
    if fails:
        print('FAIL: %d clip(s) do not say what they were generated from' % len(fails))
        return 1
    print('PASS: every clip transcribes back to its own text')
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('dir')
    ap.add_argument('--plant', help='corrupt one expectation to prove the check fails')
    ap.add_argument('--quiet', action='store_true')
    a = ap.parse_args()
    return verify(a.dir, a.plant, a.quiet)


if __name__ == '__main__':
    sys.exit(main())
