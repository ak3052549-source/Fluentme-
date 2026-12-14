# -*- coding: utf-8 -*-
"""Measure the casting of every dialogue from the audio the learner hears.

The fault this exists for: the two roles were cast by the global line index
across a whole run instead of per dialogue, so a dialogue that starts on an odd
global line got A in one voice and a dialogue that starts on an even global line
got A in the other. Every data-side test stayed green, because the data was
right. Only the audio can say which voice is on which line.

What it measures: for each line of each dialogue, a pitch estimate from the
assembled mp3 the app plays, cut at the timing JSON's own start times. Per
dialogue it reports the median of the odd-numbered lines (role A) and of the
even-numbered lines (role B), and the separation between them.

A dialogue is a suspect in two separate ways, and the report keeps them apart:

  casting    the odd group's median is the low one. This was the fault in unit
             nine, where two of three dialogues were cast with A in the male
             voice and B in the female one. Whether it is a fault depends on the
             convention, so the count is reported and nothing is changed.
  separation the two groups do not separate, or many lines sit nearer the other
             group's median, which means the listener cannot tell the speakers
             apart.

What it cannot do, stated plainly: it measures pitch, not identity. Two lines
of the same voice can differ by 30 Hz through intonation, so a single mis-cast
line inside an otherwise correct dialogue can hide in the spread. It is a
detector of a swapped or badly separated dialogue, not a per-line proof.

Run: python3 tests/dialogue_cast_test.py [--json out.json] [--only D93,D94]
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LISTEN = os.path.join(ROOT, 'src/assets/listen')
SR = 16000
GAP = 0.35
FMIN, FMAX = 70.0, 350.0
MIN_SEPARATION = 15.0      # Hz between the two group medians
MIN_LINES = 3              # measurable lines needed in each group
FEW_LINES = 5              # below this the medians are thin, a caution not a fault
MAX_WRONG_SIDE = 0.25      # share of lines allowed on the wrong side of the midpoint


def pcm(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le',
                          '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def ltas_of(x, nband=24, fmin=80.0, fmax=7600.0):
    """Long-term average spectrum in mel-ish bands, mean removed: a fingerprint
    of the voice rather than of the words, within one dialogue."""
    w, h = int(0.032 * SR), int(0.010 * SR)
    if len(x) < w:
        return None
    n = 1 + (len(x) - w) // h
    idx = np.arange(w)[None, :] + h * np.arange(n)[:, None]
    F = x[idx] * np.hamming(w)[None, :]
    e = np.sqrt((F ** 2).mean(axis=1))
    F = F[e > max(0.006, e.max() * 0.08)]
    if len(F) < 8:
        return None
    S = (np.abs(np.fft.rfft(F, n=1024)) ** 2).mean(axis=0)
    fr = np.fft.rfftfreq(1024, 1.0 / SR)
    edges = np.geomspace(fmin, fmax, nband + 1)
    v = np.array([S[(fr >= edges[i]) & (fr < edges[i + 1])].mean()
                  if ((fr >= edges[i]) & (fr < edges[i + 1])).any() else 1e-12
                  for i in range(nband)])
    v = np.log(v + 1e-12)
    return v - v.mean()


def spectral_distance(a, b):
    return 1.0 - float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))


def f0_of(x):
    """Median F0 of the voiced frames of one line, by YIN's cumulative mean
    normalised difference. The difference function is the autocorrelation plus
    two running energies, so a whole frame costs one correlate call.

    No octave doubling rule: an earlier version halved the lag whenever the
    correlation at twice the lag was strong, which is true of any cleanly
    periodic speech frame, so it read a female line at half its pitch and made
    the two groups look swapped. YIN's first-dip rule does not have that fault.
    """
    win, hop = int(0.040 * SR), int(0.020 * SR)
    tmin, tmax = int(SR / FMAX), int(SR / FMIN)
    if len(x) < win + tmax + 1:
        return None
    n = 1 + (len(x) - win - tmax) // hop
    vals = []
    for k in range(n):
        fr = x[k * hop:k * hop + win + tmax]
        seg = fr[:win]
        if np.sqrt((seg ** 2).mean()) < 0.012:
            continue
        ac = np.correlate(fr, seg, 'valid')[:tmax + 1]
        csum = np.concatenate(([0.0], np.cumsum(fr ** 2)))
        e_head = csum[win]
        taus = np.arange(tmax + 1)
        e_tail = csum[taus + win] - csum[taus]
        d = e_head + e_tail - 2.0 * ac
        d[0] = 0.0
        run = np.cumsum(d[1:])
        cm = np.ones(tmax + 1)
        cm[1:] = d[1:] * np.arange(1, tmax + 1) / np.where(run > 0, run, 1.0)
        band = cm[tmin:tmax + 1]
        below = np.flatnonzero(band < 0.15)
        if len(below):
            j = int(below[0])
            while j + 1 < len(band) and band[j + 1] < band[j]:
                j += 1
        else:
            j = int(np.argmin(band))
            if band[j] > 0.35:
                continue
        tau = tmin + j
        if 0 < j < len(band) - 1:
            a, b, c = band[j - 1], band[j], band[j + 1]
            den = a - 2 * b + c
            if den != 0:
                tau = tmin + j + 0.5 * (a - c) / den
        vals.append(SR / float(tau))
    if len(vals) < 5:
        return None
    return float(np.median(vals))


def cast(did, mp3, timing):
    x = pcm(mp3)
    lines = timing['lines']
    dur = timing['duration']
    rows = []
    for k, l in enumerate(lines):
        start = l['start']
        end = lines[k + 1]['start'] - GAP if k + 1 < len(lines) else dur
        seg = x[int(start * SR):int(max(start, end) * SR)]
        rows.append({'n': l['i'] + 1, 'who': l['who'], 'f0': f0_of(seg), 'fp': ltas_of(seg)})
    odd = [r['f0'] for r in rows if r['n'] % 2 == 1 and r['f0']]
    even = [r['f0'] for r in rows if r['n'] % 2 == 0 and r['f0']]
    fa = [r['fp'] for r in rows if r['n'] % 2 == 1 and r['fp'] is not None]
    fb = [r['fp'] for r in rows if r['n'] % 2 == 0 and r['fp'] is not None]
    voice_gap = (round(spectral_distance(np.mean(fa, axis=0), np.mean(fb, axis=0)), 3)
                 if len(fa) > 2 and len(fb) > 2 else None)
    out = {'id': did, 'lines': len(rows), 'odd_n': len(odd), 'even_n': len(even),
           'odd_median': round(float(np.median(odd)), 1) if odd else None,
           'even_median': round(float(np.median(even)), 1) if even else None,
           'voice_gap': voice_gap,
           'unmeasured': [r['n'] for r in rows if not r['f0']]}
    reasons = []
    cautions = []
    if len(odd) < MIN_LINES or len(even) < MIN_LINES:
        reasons.append('too few measurable lines')
        out['separation'] = None
        out['wrong_side'] = None
    else:
        sep = out['odd_median'] - out['even_median']
        mid = (out['odd_median'] + out['even_median']) / 2.0
        wrong = sum(1 for r in rows if r['f0'] and
                    ((r['n'] % 2 == 1 and abs(r['f0'] - out['odd_median']) > abs(r['f0'] - out['even_median']))
                     or (r['n'] % 2 == 0 and abs(r['f0'] - out['even_median']) > abs(r['f0'] - out['odd_median']))))
        share = wrong / float(len(rows))
        out['separation'] = round(sep, 1)
        out['wrong_side'] = round(share, 3)
        if abs(sep) < MIN_SEPARATION:
            reasons.append('the groups do not separate')
        elif sep < 0:
            reasons.append('A is the low voice')
        if share > MAX_WRONG_SIDE:
            reasons.append('the groups overlap')
    if len(odd) < FEW_LINES or len(even) < FEW_LINES:
        cautions.append('thin group')
    if voice_gap is not None and voice_gap < 0.05:
        reasons.append('one voice reads both roles')
    out['cautions'] = cautions
    out['suspect'] = bool(reasons)
    out['reasons'] = reasons
    return out


def main():
    args = sys.argv[1:]
    only = None
    json_out = None
    if '--only' in args:
        only = set(args[args.index('--only') + 1].split(','))
    if '--json' in args:
        json_out = args[args.index('--json') + 1]
    results = []
    for jp in sorted(glob.glob(os.path.join(LISTEN, '*.json'))):
        did = os.path.basename(jp)[:-5]
        if only and did not in only:
            continue
        mp3 = os.path.join(LISTEN, did + '.mp3')
        if not os.path.exists(mp3):
            print('%s: no mp3' % did)
            continue
        r = cast(did, mp3, json.load(open(jp, encoding='utf-8')))
        results.append(r)
        note = ('SUSPECT: ' + ', '.join(r['reasons'])) if r['suspect'] else ''
        if r.get('cautions'):
            note = (note + ' ' if note else '') + '(' + ', '.join(r['cautions']) + ')'
        print('%-5s %3d lines  A %6s  B %6s  pitch gap %6s  voice gap %5s  wrong side %5s  %s'
              % (r['id'], r['lines'], r['odd_median'], r['even_median'], r['separation'],
                 r['voice_gap'], r['wrong_side'], note))
    suspects = [r for r in results if r['suspect']]
    if json_out:
        json.dump(results, open(json_out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    seps = [r['separation'] for r in results if r['separation'] is not None]
    print('\n%d dialogues measured, %d suspects' % (len(results), len(suspects)))
    if seps:
        print('separation: min %.1f  median %.1f  max %.1f Hz'
              % (min(seps), float(np.median(seps)), max(seps)))
    for r in suspects:
        print('SUSPECT %s: A %s, B %s, %s' % (r['id'], r['odd_median'], r['even_median'],
                                              ', '.join(r['reasons'])))
    return 1 if suspects else 0


if __name__ == '__main__':
    sys.exit(main())
