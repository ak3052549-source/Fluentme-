#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Which installed dialogues are voiced in the wrong cast, measured from the audio.

The cast is written per dialogue and speaker in docs/b2/voice-cast.tsv. A clip
voiced before that cast existed carries the old global map - A and C women, B a
man - and nothing in the tree says which file that is: the timing JSON records
starts and speakers, not voices.

So this measures the audio instead of trusting a list. For each dialogue it cuts
each speaker's lines out of the installed join with the timing JSON, estimates the
fundamental frequency of the middle of each line, and takes the median per
speaker. A median under 155 Hz is a man's voice in these engines and above it a
woman's, which is the only distinction the cast actually makes.

The output is a TSV with a verdict per dialogue and speaker: `ok` when the
measured band matches the cast voice, `recast` when it does not, and `?` when the
speaker has too little voiced audio to measure. Nothing is changed; the rebuild
list is read off this.

Run: python3 scripts/audio_cast_audit.py [--limit N] [--out FILE]
"""
import argparse
import io
import json
import os
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LISTEN = os.path.join(ROOT, 'src', 'assets', 'listen')
CAST = os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv')
SR = 22050
FEMALE = ('af_heart', 'af_bella', 'af_nicole', 'af_sky', 'af_sarah')
MALE = ('am_michael', 'am_onyx', 'bm_george', 'am_adam', 'bm_fable', 'am_fenrir')


def cast_rows():
    out = {}
    for line in io.open(CAST, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 3:
            out.setdefault(p[0], {})[p[1]] = p[2]
    return out


def pcm(path):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1',
                        '-ar', str(SR), '-'], capture_output=True)
    if r.returncode != 0:
        return None
    return np.frombuffer(r.stdout, dtype='<i2').astype(np.float32) / 32768.0


def f0(seg):
    """Median fundamental of a segment, by autocorrelation on 40 ms frames."""
    win = int(0.04 * SR)
    if len(seg) < win * 2:
        return None
    vals = []
    for start in range(0, len(seg) - win, win):
        x = seg[start:start + win]
        if np.sqrt((x ** 2).mean()) < 0.01:
            continue
        x = x - x.mean()
        ac = np.correlate(x, x, 'full')[win - 1:]
        lo, hi = int(SR / 350), int(SR / 60)
        if hi >= len(ac):
            continue
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] <= 0:
            continue
        f = SR / k
        if 60 <= f <= 350:
            vals.append(f)
    return float(np.median(vals)) if vals else None


def band(voice):
    if voice in FEMALE:
        return 'f'
    if voice in MALE:
        return 'm'
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--out', default='docs/b2/cast-audit.tsv')
    a = ap.parse_args()
    rows = cast_rows()
    out = ['dialogue\tspeaker\tcast_voice\texpected\tmeasured_hz\tverdict']
    counts = {'ok': 0, 'recast': 0, '?': 0}
    for i, (did, speakers) in enumerate(sorted(rows.items()), 1):
        mp3 = os.path.join(LISTEN, did + '.mp3')
        js = os.path.join(LISTEN, did + '.json')
        if not (os.path.exists(mp3) and os.path.exists(js)):
            continue
        try:
            timing = json.load(io.open(js, encoding='utf-8'))
        except ValueError:
            continue
        lines = timing.get('lines') or []
        if not lines:
            continue
        audio = pcm(mp3)
        if audio is None:
            continue
        dur = len(audio) / SR
        starts = [float(l.get('start', 0)) for l in lines] + [dur]
        for spk, voice in sorted(speakers.items()):
            want = band(voice)
            segs = []
            for n, l in enumerate(lines):
                if l.get('who') != spk:
                    continue
                s, e = starts[n], starts[n + 1]
                seg = audio[int(s * SR):int(max(s + 0.1, e - 0.2) * SR)]
                if len(seg) > 0.15 * SR:
                    segs.append(seg)
            if not segs:
                out.append('%s\t%s\t%s\t%s\t\t?' % (did, spk, voice, want or ''))
                counts['?'] += 1
                continue
            f = f0(np.concatenate(segs))
            if f is None or want is None:
                out.append('%s\t%s\t%s\t%s\t\t?' % (did, spk, voice, want or ''))
                counts['?'] += 1
                continue
            got = 'f' if f >= 155 else 'm'
            verdict = 'ok' if got == want else 'recast'
            counts[verdict] += 1
            out.append('%s\t%s\t%s\t%s\t%.0f\t%s' % (did, spk, voice, want, f, verdict))
        if a.limit and i >= a.limit:
            break
    with io.open(os.path.join(ROOT, a.out), 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out) + '\n')
    print('dialogues read: %d; speakers: %d; ok %d, recast %d, unmeasured %d -> %s'
          % (len(rows), len(out) - 1, counts['ok'], counts['recast'], counts['?'], a.out))
    return 0


if __name__ == '__main__':
    sys.exit(main())
