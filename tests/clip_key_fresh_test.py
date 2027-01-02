#!/usr/bin/env python3
"""Every clip's ledger key must describe the inputs the manifest now names.

The ledger keeps, beside each clip, a hash of what it was made from - voice, slot, text, phonemes, speed.
A resumed generator run uses it to decide what to re-record, and until 2 January nothing compared it with
the manifest. That day it found 40 rows whose key no longer matched: 24 clips re-recorded without their
key refreshed, and 16 in C2U6 whose clips were older than their manifest. The first two causes of a wrong
clip this tree has seen - a hand-written string that renders wrongly, and a stress split the model
misreads - are audible only; this is the third, and it is the only one a static check can see.

What it may not conclude: that the audio is right. A matching key says the clip was made from these
inputs, not that those inputs sound like the word; that is the ASR word pass's job.

Run: python3 tests/clip_key_fresh_test.py [--plant]
"""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import generate_unit_audio as G  # noqa: E402


def main():
    plant = '--plant' in sys.argv[1:]
    stale, seen = [], 0
    for path in sorted(glob.glob(os.path.join(ROOT, 'audio', '*', 'manifest.json'))):
        unit = os.path.basename(os.path.dirname(path))
        ledp = os.path.join(os.path.dirname(path), 'installed-sha256.json')
        if not os.path.exists(ledp):
            continue
        man = json.load(open(path, encoding='utf-8'))
        led = json.load(open(ledp, encoding='utf-8'))
        for c in man.get('word_clips') or []:
            name = os.path.basename(c.get('file', ''))
            row = led.get(name) or {}
            if not row or row.get('sha256') == 'carrier' or not row.get('key'):
                continue
            seen += 1
            speed = 1.0 if c.get('speed') == 'natural' else 0.78
            key = G.clip_key(c.get('voice') or 'af_heart', c.get('speed'), c.get('phonemes') or '',
                             (c.get('text') or '').strip(), speed)
            if key != row['key']:
                stale.append((unit.upper(), name, c.get('text', '')))
    # The rule must fire on a key that is one character off, or a green here means nothing.
    a = G.clip_key('af_heart', 'natural', 'tˈɛst', 'test', 1.0)
    if a == G.clip_key('af_heart', 'natural', 'tˈɛst', 'test', 0.78):
        print('FAIL clip_key does not separate the two speeds, so it cannot tell a stale clip')
        return 1
    if plant:
        stale.append(('PLANT', 'planted.mp3', 'planted'))
    if stale:
        for u, n, t in stale[:40]:
            print('  %-6s %-32s %s' % (u, n, t))
        print('FAIL %d clip(s) whose recorded inputs no longer match the manifest' % len(stale))
        return 1
    print('clip_key_fresh_test: %d clip(s) checked, every key matches the manifest' % seen)
    return 0


if __name__ == '__main__':
    sys.exit(main())
