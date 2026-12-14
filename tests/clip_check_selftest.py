# -*- coding: utf-8 -*-
"""Prove the clip checker can fail.

A checker that reports zero faults is worthless until it has been shown to catch
a planted one. This builds synthetic clips whose faults are known by
construction, runs the real checker over them through its CSV manifest path, and
asserts both directions: every planted fault is reported, and the two clips that
are merely hard to measure - a word with a soft passage inside it, and a word
with a stop closure - are not.

Run: python3 tests/clip_check_selftest.py
"""
import os, subprocess, sys, tempfile, wave

import numpy as np

SR = 24000
HERE = os.path.dirname(os.path.abspath(__file__))
CHECKER = os.path.join(HERE, 'check_word_clips.py')


def word(dur=0.35, soft_at=None, stop_at=None, start_amp=None, lead=0.05, tail=0.05):
    """A speech-like burst: a few harmonics under a smooth envelope."""
    n = int(SR * dur)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 150 * t) + 0.5 * np.sin(2 * np.pi * 300 * t)
           + 0.3 * np.sin(2 * np.pi * 600 * t))
    sig *= np.hanning(n)
    sig /= np.abs(sig).max()
    if soft_at:                      # a quiet consonant inside the word
        a, b = int(SR * soft_at), int(SR * (soft_at + 0.04))
        sig[a:b] *= 0.012            # 38 dB down: below a 25 dB threshold
    if stop_at:                      # a stop closure: real silence, 150 ms
        a, b = int(SR * stop_at), int(SR * (stop_at + 0.15))
        sig[a:b] = 0.0
    sig *= 0.5
    out = np.concatenate([np.zeros(int(SR * lead)), sig, np.zeros(int(SR * tail))])
    if start_amp is not None:        # a cut: the file begins mid-waveform
        # a cosine starts at full amplitude: the first sample is the loud one
        out[:int(SR * 0.2)] = np.cos(2 * np.pi * 200 * np.arange(int(SR * 0.2)) / SR) * start_amp
    return out


def silence(dur=0.4):
    return np.zeros(int(SR * dur))


def write(directory, name, signal):
    raw = np.clip(signal * 32767, -32768, 32767).astype('<i2')
    wav = os.path.join(directory, name + '.wav')
    mp3 = os.path.join(directory, name + '.mp3')
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(raw.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-b:a', '128k', mp3], check=True)
    os.remove(wav)
    return mp3


def main():
    d = tempfile.mkdtemp(prefix='clips-')
    cases = {}   # id -> expected substring in the checker's output, or None for a pass

    def pair(wid, en, slow, natural, expect):
        write(d, '%s-slow' % wid, slow)
        write(d, '%s-natural' % wid, natural)
        cases[wid] = (en, expect)

    pair('T-1', 'table', word(0.5), word(0.35), None)                 # clean
    pair('T-2', 'habit', word(0.5, soft_at=0.2), word(0.35, soft_at=0.15), None)  # soft passage
    pair('T-3', 'factory', word(0.6, stop_at=0.2), word(0.45, stop_at=0.15), None)  # stop closure
    pair('T-4', 'goodevening',
         np.concatenate([word(0.3), np.zeros(int(SR * 0.35)), word(0.3)]),
         np.concatenate([word(0.25), np.zeros(int(SR * 0.3)), word(0.25)]),
         'two sounds')
    pair('T-5', 'clicky', word(0.5, start_amp=0.3), word(0.35, start_amp=0.3), 'clicks')
    pair('T-6', 'wrongway', word(0.35), word(0.9), 'slow is not longer')
    pair('T-7', 'quiet', silence(), silence(), 'of speech')
    cases['T-8'] = ('gone', 'no slow clip')                            # files absent

    csv_path = os.path.join(d, 'manifest.csv')
    with open(csv_path, 'w', encoding='utf-8') as f:
        f.write('id,en,kind,slow_file,natural_file\n')
        for wid, (en, _) in cases.items():
            f.write('%s,%s,word,%s-slow.mp3,%s-natural.mp3\n' % (wid, en, wid, wid))

    out = subprocess.run([sys.executable, CHECKER, d, csv_path],
                         capture_output=True, text=True)
    text = out.stdout + out.stderr
    print(text.strip())
    print()

    ok = True
    for wid, (en, expect) in cases.items():
        lines = [l for l in text.splitlines() if '(%s)' % wid in l and l.strip().startswith('FAIL ')]
        if expect is None:
            good = not lines
            why = 'reported %d fault(s) on a clip that is fine' % len(lines)
        else:
            good = any(expect in l for l in lines)
            why = 'expected a fault containing %r' % expect
        print('%s %-14s %s' % ('PASS' if good else 'FAIL', wid + ' ' + en, '' if good else why))
        ok = ok and good
    print('\n%s' % ('every planted fault was caught and no clean clip was flagged'
                    if ok else 'THE CHECKER IS WRONG: see the FAIL lines above'))
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
