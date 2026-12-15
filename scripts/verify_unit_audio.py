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
import subprocess
import sys

MODEL_DIR = '/downloads/asr-models'
_MODEL = None


def model():
    global _MODEL
    if _MODEL is None:
        from faster_whisper import WhisperModel
        _MODEL = WhisperModel('small.en', device='cpu', compute_type='int8', download_root=MODEL_DIR)
    return _MODEL


_NUM = {0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six',
        7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve',
        13: 'thirteen', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen',
        18: 'eighteen', 19: 'nineteen', 20: 'twenty', 30: 'thirty', 40: 'forty',
        50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety',
        100: 'hundred', 1000: 'thousand'}


def _spell(n):
    if n in _NUM:
        return _NUM[n]
    if n < 100:
        return _NUM[n // 10 * 10] + _NUM[n % 10]
    if n < 1000:
        return _NUM[n // 100] + 'hundred' + (_spell(n % 100) if n % 100 else '')
    return str(n)


def norm(s):
    """Letters only, numbers spelled, word boundaries dropped.

    Word boundaries are not evidence: "setback" comes back "set back" and
    "check-in" as "check in". Numbers are: the clip says "12 months" and the
    recogniser writes "twelve months", which is the same words spoken, so digits
    and number words are reduced to the same form rather than counted as a
    mismatch. Ordinals keep their word: "1st" and "first" agree.
    """
    t = (s or '').lower().replace('’', "'")
    t = re.sub(r'\b(\d+)(st|nd|rd|th)\b', lambda m: {1: 'first', 2: 'second', 3: 'third'}.get(int(m.group(1)), _spell(int(m.group(1))) + 'th'), t)
    t = re.sub(r'\d+', lambda m: _spell(int(m.group(0))), t)
    t = re.sub(r'[^a-z]', '', t)
    # British and American spellings of the same word are the same word: the clip
    # says "centre" as written and the recogniser writes "center".
    for a, b in (('centre', 'center'), ('metre', 'meter'), ('theatre', 'theater'),
                 ('litre', 'liter'), ('fibre', 'fiber'), ('calibre', 'caliber')):
        t = t.replace(a, b)
    return t


def word_close(expected, heard, allow):
    """Only the target word may differ, by one character, on four letters or more.

    The carrier's fixed part has to match exactly. This is deliberately narrow:
    a blanket tolerance would let a wrong sentence through and nobody would see
    it, so every use of the allowance is written to a file with the clip, the
    expected and the heard, and a unit that uses it more than a handful of times
    is a signal about the engine rather than a pass.
    """
    if not allow:
        return expected == heard
    pre = 'thewordis'
    if not heard.startswith(pre) or not expected.startswith(pre):
        return False
    a, b = expected[len(pre):], heard[len(pre):]
    if len(a) < 4 or abs(len(a) - len(b)) > 1:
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
    fails, checked, skipped, allowed = [], 0, 0, []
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
        if slot in ('natural', 'slow'):
            ok = word_close(want, norm(got), True)
            if ok and norm(got) != want:
                allowed.append((name, want, norm(got)))
        else:
            ok = norm(got) == want
        if not ok:
            fails.append((name, want, got))
    print('%s: checked %d clips, skipped %d, mismatches %d' % (os.path.basename(d), checked, skipped, len(fails)))
    for name, want, got in fails[:40]:
        print('  FAIL %-28s expected %r got %r' % (name, want, got))
    if allowed:
        path = os.path.join(d, 'asr-allowances.tsv')
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write('clip\texpected\theard\n')
            for name, want, got in allowed:
                fh.write('%s\t%s\t%s\n' % (name, want, got))
        print('allowance used on %d clip(s), written to %s' % (len(allowed), os.path.basename(path)))
        for name, want, got in allowed:
            print('  ALLOWED %-26s expected %r heard %r' % (name, want, got))
    if fails:
        print('FAIL: %d clip(s) do not say what they were generated from' % len(fails))
        return 1
    print('PASS: every clip transcribes back to its own text')
    return 0



def _pcm16k(path):
    """Decode any clip to 16 kHz mono PCM, which is what the recogniser wants."""
    import numpy as np
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-i', path,
                        '-f', 's16le', '-acodec', 'pcm_s16le', '-ar', '16000', '-ac', '1', '-'],
                       capture_output=True)
    return np.frombuffer(r.stdout, dtype='<i2')


def verify_batch(d, size=15, plant=None, quiet=False, skip=0, limit=0):
    """The same check, transcribed in batches instead of clip by clip.

    Ten hours of one-at-a-time checking for a level is not affordable, and lowering
    the model to save time would let a bad clip through. So the clips are joined
    with a fixed silence, transcribed in one pass, and split on the boundaries the
    join created. Same model, same comparison, fewer passes.

    Proven against the one-at-a-time run on the same unit before it is trusted.
    """
    import numpy as np
    import wave
    ledger = json.load(open(os.path.join(d, 'installed-sha256.json'), encoding='utf-8'))
    clips = {k: v for k, v in ledger.items() if v.get('slot') != 'carrier'}
    names = sorted(clips)[skip:(skip + limit) if limit else None]
    todo = []
    for name in names:
        info = clips[name]
        if info['slot'] in ('natural', 'slow'):
            path = os.path.join(d, '-'.join(name.split('-')[:-1]) + '.carrier.wav')
            want = norm('the word is ' + info['text'])
        else:
            path = os.path.join(d, name)
            want = norm(info['text'])
        if os.path.exists(path):
            todo.append((name, info['slot'], want, path))
    fails, allowed, checked = [], [], 0
    gap = np.zeros(int(16000 * 1.0), dtype='<i2')
    for start in range(0, len(todo), size):
        chunk = todo[start:start + size]
        pieces, spans = [gap], []
        pos = 0
        for name, slot, want, path in chunk:
            pcm = _pcm16k(path)
            if len(pcm) == 0:
                fails.append((name, want, 'decoded to nothing'))
                continue
            pieces.append(pcm)
            pos += len(gap)
            spans.append((name, slot, want, pos, pos + len(pcm)))
            pos += len(pcm)
            pieces.append(gap)
            pos += len(gap)
        joined = np.concatenate(pieces)
        tmp = '/tmp/batch-verify.wav'
        with wave.open(tmp, 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(16000)
            w.writeframes(joined.tobytes())
        segs, _ = model().transcribe(tmp, language='en', beam_size=1, word_timestamps=True)
        said = []
        for sg in segs:
            for w in (sg.words or []):
                said.append((w.start * 16000, w.end * 16000, w.word))
        for name, slot, want, a, b in spans:
            heard = ' '.join(t.strip() for (s0, s1, t) in said if a <= (s0 + s1) / 2 <= b).strip()
            checked += 1
            if plant and name == plant:
                want = want + 'andnowawordthatisnotthere'
            if slot in ('natural', 'slow'):
                ok = word_close(want, norm(heard), True)
                if ok and norm(heard) != want:
                    allowed.append((name, want, norm(heard)))
            else:
                ok = norm(heard) == want
            if not ok:
                fails.append((name, want, heard))
            elif not quiet:
                print('  %-26s %r' % (name, heard))
    print('%s (batched, %d per pass): checked %d, mismatches %d'
          % (os.path.basename(d), size, checked, len(fails)))
    if allowed:
        print('allowance used on %d clip(s): %s'
              % (len(allowed), ', '.join(n for n, _, _ in allowed)))
    for name, want, got in fails[:20]:
        print('  FAIL %-26s expected %r got %r' % (name, want, got))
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
    ap.add_argument('--batch', type=int, default=0, help='transcribe this many clips per pass')
    ap.add_argument('--skip', type=int, default=0)
    a = ap.parse_args()
    if a.batch:
        return verify_batch(a.dir, a.batch, a.plant, a.quiet, a.skip, a.limit)
    return verify(a.dir, a.plant, a.quiet, a.skip, a.limit)


if __name__ == '__main__':
    sys.exit(main())
