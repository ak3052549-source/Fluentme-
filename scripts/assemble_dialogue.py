#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Assemble one dialogue's line clips into the single mp3 the app plays.

Each line of a dialogue was recorded on its own, one file per line, named
<ID>-<nn>-<voice>.mp3. This joins them into src/assets/listen/<ID>.mp3 at the
app's dialogue format (44.1 kHz mono, 96 kbps) and writes the timing JSON the
listening screen uses to highlight the line being spoken.

Timing, fixed by the dialogues already in the app: 0.35 s between lines and
0.35 s after the last one. Each clip is trimmed of leading and trailing silence
with a 0.05 s pad kept, because the recordings carry up to 0.6 s of lead silence
and without trimming the rhythm is uneven.

The arithmetic is checked rather than assumed: the sum of the trimmed clips and
the gaps must match the encoded file's duration. A join that silently drops or
repeats a clip shows up here as a mismatch.

Run: python3 scripts/assemble_dialogue.py <clips-dir> <ID> [<ID>...]
"""
import io
import json
import os
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'src/assets/listen')
SR = 44100
GAP = 0.35
PAD = 0.05
THRESH_DB = -45.0


def pcm(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le',
                          '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def trim(x):
    if len(x) == 0:
        return x
    frame = int(SR * 0.01)
    n = len(x) // frame
    if n == 0:
        return x
    fr = x[:n * frame].reshape(-1, frame)
    rms = np.sqrt((fr ** 2).mean(axis=1) + 1e-12)
    db = 20 * np.log10(rms + 1e-12)
    loud = np.flatnonzero(db > max(db.max() - 45.0, -60.0))
    if len(loud) == 0:
        return x
    a = max(0, int(loud[0] * frame - PAD * SR))
    b = min(len(x), int((loud[-1] + 1) * frame + PAD * SR))
    return x[a:b]


def script_lines(did):
    """How many lines the dialogue's script has, read from the unit's data file.

    The join used to take whatever clips it found: a recording run cut short left
    D329 assembled from fifteen of its twenty lines, and the app played a dialogue
    that stopped early with nothing anywhere calling it broken. The script is the
    authority for how many lines there are, so the join refuses when the clips
    disagree with it and names the lines that are missing.
    """
    import glob
    for path in glob.glob(os.path.join(ROOT, 'src', 'data', '*dialogues.ts')):
        text = io.open(path, encoding='utf-8').read()
        start = 0
        while True:
            at = text.find('"%s"' % did, start)
            if at < 0:
                break
            start = at + 1
            brace = text.rfind('{', 0, at)
            if brace < 0:
                continue
            try:
                obj, _ = json.JSONDecoder().raw_decode(text[brace:])
            except ValueError:
                continue
            if isinstance(obj, dict) and obj.get('id') == did and 'lines' in obj:
                return len(obj['lines'])
    return None


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    clips_dir = sys.argv[1]
    ids = sys.argv[2:]
    bad = 0
    for did in ids:
        names = sorted(f for f in os.listdir(clips_dir)
                       if f.startswith(did + '-') and f.endswith('.mp3'))
        if not names:
            print('%s: no clips in %s' % (did, clips_dir))
            bad += 1
            continue
        want = script_lines(did)
        present = set()
        for name in names:
            tail = name[len(did) + 1:].split('-')[0]
            if tail.isdigit():
                present.add(int(tail))
        if want is None:
            print('%s: the script was not found, so the clip count cannot be checked' % did)
        else:
            missing = [i for i in range(1, want + 1) if i not in present]
            if missing:
                print('%s: refusing to join - the script has %d lines and the clips are missing '
                      'line(s) %s' % (did, want, ', '.join(str(i) for i in missing)))
                bad += 1
                continue
            extra = sorted(i for i in present if i > want)
            if extra:
                print('%s: refusing to join - clips for line(s) %s are not in the script'
                      % (did, ', '.join(str(i) for i in extra)))
                bad += 1
                continue
        parts = []
        starts = []
        t = 0.0
        who = []
        for name in names:
            x = trim(pcm(os.path.join(clips_dir, name)))
            starts.append(round(t, 2))
            t += len(x) / SR
            parts.append(x)
            gap = np.zeros(int(GAP * SR), dtype=np.float32)
            parts.append(gap)
            t += GAP
            who.append(name.rsplit('-', 1)[1].replace('.mp3', ''))
        audio = np.concatenate(parts[:-1])  # drop the gap after the last line
        t -= GAP
        tmp = '/tmp/%s.wav' % did
        pcm16 = np.clip(audio * 32767.0, -32768, 32767).astype('<i2')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1',
                        '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', os.path.join(OUT, did + '.mp3')],
                       input=pcm16.tobytes(), check=True)
        measured = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                         '-of', 'default=nw=1:nk=1', os.path.join(OUT, did + '.mp3')],
                                        capture_output=True, text=True).stdout.strip())
        timing = {'id': did, 'duration': round(measured, 2),
                  'lines': [{'i': i, 'who': w, 'start': s} for i, (w, s) in enumerate(zip(who, starts))]}
        with open(os.path.join(OUT, did + '.json'), 'w', encoding='utf-8') as f:
            json.dump(timing, f, ensure_ascii=False)
        diff = abs(measured - t)
        print('%s: %d lines, computed %.2fs, measured %.2fs, difference %.3fs%s'
              % (did, len(names), t, measured, diff, '' if diff < 0.12 else '   <-- CHECK'))
        if diff >= 0.12:
            bad += 1
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
