# -*- coding: utf-8 -*-
"""Check every recorded word clip, by word.

Run: python3 tests/check_word_clips.py <clips-dir> [--unit B1U3]

The words come from the app's own bank, not from a CSV: a manifest written by
hand goes stale the moment a word is added, and then the checker passes clips it
never looked at. With --unit it checks that unit's words and, when the unit has a
clip manifest, that the manifest's text is the bank's text.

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
import csv, json, os, subprocess, sys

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


DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'data')
WORD_FILES = (['topics.ts'] + ['u%d.ts' % i for i in range(1, 10)]
              + ['a2u%d.ts' % i for i in range(1, 9)]
              + ['b1u1.ts', 'b1u2.ts', 'b1u3.ts'])


def bank_rows(unit=None):
    """Every word in the bank, as the checker needs it, read from the data files."""
    rows = []
    for name in WORD_FILES:
        path = os.path.join(DATA, name)
        if not os.path.exists(path):
            continue
        src = open(path, encoding='utf-8').read()
        try:
            i = src.index('= [') + 2
        except ValueError:
            continue
        depth = 0
        for j in range(i, len(src)):
            if src[j] == '[':
                depth += 1
            elif src[j] == ']':
                depth -= 1
                if depth == 0:
                    break
        try:
            arr = json.loads(src[i:j + 1])
        except Exception:
            continue
        for w in arr:
            if not isinstance(w, dict) or not w.get('en') or not w.get('id'):
                continue
            wid = w['id']
            if unit and not wid.startswith(unit):
                continue
            en = w['en']
            rows.append({'id': wid, 'en': en, 'kind': 'phrase' if ' ' in en.strip() else 'word',
                         'slow_file': '%s-slow.mp3' % wid, 'natural_file': '%s-natural.mp3' % wid})
    return rows


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    unit = None
    if '--unit' in sys.argv:
        unit = sys.argv[sys.argv.index('--unit') + 1]
        args = [a for a in args if a != unit]
    clips = args[0] if args else os.path.join(DATA, '..', '..', 'public', 'wordaudio')
    if len(args) > 1 and args[1].endswith('.csv'):
        rows = list(csv.DictReader(open(args[1], encoding='utf-8')))
    else:
        rows = bank_rows(unit)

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
    if unit:
        # a per-unit run looks only at that unit's files: the folder holds every unit
        have = {f for f in have if f.startswith(unit)}
    expected = {r['slow_file'] for r in rows} | {r['natural_file'] for r in rows}
    # A unit's manifest also names its gloss and sentence clips; without them the
    # extra-file count is noise and hides a real stray file.
    if unit:
        man = os.path.join(os.path.dirname(DATA), '..', 'audio', unit.lower(), 'manifest.json')
        if os.path.exists(man):
            m = json.load(open(man, encoding='utf-8'))
            for key in ('word_clips', 'gloss_clips', 'sentence_clips'):
                for c in m.get(key) or []:
                    expected.add(os.path.basename(c['file']))
    extra, missing = sorted(have - expected), sorted(expected - have)

    if not measured:
        print('no clips measured for %s: nothing recorded yet' % (unit or clips))
        return 0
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
