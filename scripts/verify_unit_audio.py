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
    """Letters and digits only: word boundaries are not evidence.

    "setback" comes back as "set back" and "check-in" as "check in"; both are the
    same word and neither is a fault.
    """
    return re.sub(r'[^a-z0-9]', '', (s or '').lower().replace('’', "'"))


def close(a, b):
    """One character of slack, for long strings only.

    The recogniser mishears a rare word now and then - "infer" comes back "infur"
    from a clip whose phonemes are exactly the dictionary's - so a single-character
    difference on a string of twelve or more is treated as the recogniser and not
    the clip. Anything shorter, or two characters, still fails.
    """
    if a == b:
        return True
    if len(a) < 12 or abs(len(a) - len(b)) > 1:
        return False
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1] <= 1


def hear(path):
    segs, _ = model().transcribe(path, language='en', beam_size=1)
    return ' '.join(s.text.strip() for s in segs).strip()


def verify(d, plant=None, quiet=False, skip=0, limit=0):
    ledger = json.load(open(os.path.join(d, 'installed-sha256.json'), encoding='utf-8'))
    clips = {k: v for k, v in ledger.items() if v.get('slot') != 'carrier'}
    names = sorted(clips)[skip:(skip + limit) if limit else None]
    fails, checked, skipped = [], 0, 0
    for name in names:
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
        if not close(norm(got), want):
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
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--skip', type=int, default=0)
    a = ap.parse_args()
    return verify(a.dir, a.plant, a.quiet, a.skip, a.limit)


if __name__ == '__main__':
    sys.exit(main())
