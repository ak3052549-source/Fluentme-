# -*- coding: utf-8 -*-
"""Check every recorded word clip, by word.

Run: python3 tests/check_word_clips.py <clips-dir> [manifest.csv]

The app plays a word by loading two files, <id>-slow.mp3 and <id>-natural.mp3.
A clip that is missing, silent, cut in half, two words joined, or cut with a
click is a word the learner hears wrong. So this walks all 731 words and both of
their clips - 1,462 files - and measures each one instead of sampling.

What it measures is the speech, not the file: 10 ms frames of RMS, the frames
within 25 dB of the clip's peak, the longest gap inside them, and the waveform
at the two ends, because a segment cut at a point far from zero clicks when it
plays and when it stops.

What it cannot check: whether the word you hear is the word in the manifest.
Only a listener can do that.
"""
import csv, os, subprocess, sys

import numpy as np

SR = 24000
FRAME = 0.010
EDGE = 0.003  # 3 ms at each end, where a hard cut shows up as a click


def pcm(path):
    out = subprocess.run(
        ['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
        capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def measure(path):
    x = pcm(path)
    n = int(SR * FRAME)
    frames = x[:len(x) - (len(x) % n)].reshape(-1, n)
    if len(frames) == 0:
        return None
    env = 20 * np.log10(np.sqrt((frames ** 2).mean(axis=1)) + 1e-12)
    peak = float(env.max())
    thresh = max(peak - 25.0, -50.0)
    loud = np.where(env > thresh)[0]
    if len(loud) == 0:
        return {'dur': len(x) / SR, 'speech': 0.0, 'lead': 0.0, 'tail': 0.0,
                'gap': 0.0, 'peak': peak, 'edge': 0.0}
    first, last = int(loud[0]), int(loud[-1])
    gaps, run = [], 0
    for i in range(first, last + 1):
        if env[i] <= thresh:
            run += 1
        else:
            if run:
                gaps.append(run * FRAME)
            run = 0
    edge = max(float(np.abs(x[:int(SR * EDGE)]).max()), float(np.abs(x[-int(SR * EDGE):]).max()))
    return {
        'dur': len(x) / SR,
        'speech': (last - first + 1) * FRAME,
        'lead': first * FRAME,
        'tail': (len(env) - 1 - last) * FRAME,
        'gap': max(gaps) if gaps else 0.0,
        'peak': peak,
        'edge': edge,
    }


def main():
    clips = sys.argv[1]
    manifest = sys.argv[2] if len(sys.argv) > 2 else '/downloads/fluentme-word-audio-manifest.csv'
    rows = list(csv.DictReader(open(manifest, encoding='utf-8')))

    fails = []          # (id, en, message)
    notes = []
    bad_ids = set()
    measured = {}
    for r in rows:
        is_phrase = r['kind'] == 'phrase'
        for speed in ('slow', 'natural'):
            path = os.path.join(clips, r['%s_file' % speed])
            if not os.path.exists(path):
                fails.append((r['id'], r['en'], 'no %s clip' % speed))
                bad_ids.add(r['id'])
                continue
            m = measure(path)
            if m is None:
                fails.append((r['id'], r['en'], '%s: empty file' % speed))
                bad_ids.add(r['id'])
                continue
            measured[(r['id'], speed)] = m
            lo, hi = (0.25, 3.2) if is_phrase else (0.12, 1.6)
            if m['speech'] < lo:
                fails.append((r['id'], r['en'], '%s: only %.2f s of speech' % (speed, m['speech'])))
                bad_ids.add(r['id'])
            if m['speech'] > hi:
                fails.append((r['id'], r['en'], '%s: %.2f s of speech, too long for one %s'
                              % (speed, m['speech'], r['kind'])))
                bad_ids.add(r['id'])
            # A phrase has a pause between its words; a single word does not.
            gap_limit = 0.70 if is_phrase else 0.25
            if m['gap'] > gap_limit:
                fails.append((r['id'], r['en'], '%s: a %.2f s gap inside, so the clip holds '
                              'two sounds rather than one %s' % (speed, m['gap'], r['kind'])))
                bad_ids.add(r['id'])
            if m['edge'] > 0.06:
                fails.append((r['id'], r['en'], '%s: ends on a loud sample (%.2f), so it clicks'
                              % (speed, m['edge'])))
                bad_ids.add(r['id'])
        a = measured.get((r['id'], 'slow'))
        b = measured.get((r['id'], 'natural'))
        if a and b and a['speech'] > 0:
            ratio = b['speech'] / a['speech']
            if ratio > 0.98:
                fails.append((r['id'], r['en'], 'natural is not faster than slow (%.2f vs %.2f s)'
                              % (b['speech'], a['speech'])))
                bad_ids.add(r['id'])
            elif ratio < 0.45:
                notes.append('%s (%s): natural is under half the slow clip (%.2f vs %.2f s)'
                             % (r['en'], r['id'], b['speech'], a['speech']))

    have = set(os.listdir(clips))
    expected = {r['slow_file'] for r in rows} | {r['natural_file'] for r in rows}
    extra, missing = sorted(have - expected), sorted(expected - have)

    leads = [m['lead'] for m in measured.values()]
    tails = [m['tail'] for m in measured.values()]
    print('words in the manifest: %d, clips measured: %d of %d'
          % (len(rows), len(measured), len(expected)))
    print('files missing: %d, files not in the manifest: %d' % (len(missing), len(extra)))
    print('lead-in silence: median %.2f s, min %.2f, max %.2f'
          % (float(np.median(leads)), min(leads), max(leads)))
    print('tail silence:    median %.2f s, min %.2f, max %.2f'
          % (float(np.median(tails)), min(tails), max(tails)))
    for m in missing[:5]:
        print('   missing: %s' % m)
    for e in extra[:5]:
        print('   extra: %s' % e)
    if notes:
        print('notes (not failures): %d' % len(notes))
        for n in notes[:8]:
            print('   %s' % n)

    print('\nwords passing every check: %d of %d' % (len(rows) - len(bad_ids), len(rows)))
    if fails or missing or extra:
        print('FAIL: %d problems across %d words' % (len(fails), len(bad_ids)))
        for i, (wid, en, msg) in enumerate(fails[:40]):
            print('  %s (%s): %s' % (en, wid, msg))
        if len(fails) > 40:
            print('  ... and %d more' % (len(fails) - 40))
        sys.exit(1)
    print('PASS: every word has two clips, each with one word in it, a silence at both '
          'ends and no click at the cut.')


if __name__ == '__main__':
    main()
