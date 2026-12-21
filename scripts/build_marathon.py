#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build one level's marathon: every unit's listening texts, then its drill.

The format is fixed by the parent's definition: for each unit in order, that
unit's listening texts in the order the learner hears them, then that unit's
drill, three seconds between everything. The words arrive first inside a scene
and then again on their own.

Reads the measured durations the app already ships (src/assets/listen/<D>.json,
public/drill/manifest.json), so the marathon's part times are the parts' own
times shifted by where each part lands. Nothing is re-measured from the new file
except the total, which is checked against the computed length.

Writes public/drill/marathon-<level>.mp3 and marathon-<level>.json, and prints
the MARATHONS block for src/data/drill.ts.

Run: python3 scripts/build_marathon.py A2 A2U1 A2U2 A2U3 A2U4 A2U5

A2 and B1 no longer ship a single file: they were over the host's per-file limit and the
player now walks the parts instead (see marathonParts in src/Drill.tsx). A1 still ships one,
because it fits and it keeps the single-file path exercised. Building A2 or B1 here still
works and still writes the file; it is the app that no longer asks for it.
"""
import glob
import json
import os
import re
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
GAP = 3.0


def pcm(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le',
                          '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def speakers():
    """Which voice says each line, from the app's own dialogue data.

    The timing files beside each recording disagree about how to name a
    speaker: some say A and B, some carry the line number, some name the voice
    (Charon, Leda) and some carry a role letter. The marathon needs one answer,
    so the speakers come from the dialogue the app plays and the timing file is
    used only for times. Read from the source text rather than by parsing the
    arrays as JSON: the grammar files carry trailing commas, and a parse that
    silently fails would leave the labels wrong again.
    """
    out = {}
    files = ['src/data/core.ts'] + sorted(glob.glob('src/data/*dialogues*.ts')) + \
        sorted(glob.glob('src/data/a2u*grammar.ts'))
    for f in files:
        s = open(os.path.join(ROOT, f), encoding='utf-8').read()
        marks = [(m.start(), m.group(1)) for m in re.finditer(r'"id":\s*"(D\d+)"', s)]
        for k, (pos, did) in enumerate(marks):
            end = marks[k + 1][0] if k + 1 < len(marks) else len(s)
            who = re.findall(r'"who":\s*"([A-Za-z]+)"', s[pos:end])
            if who:
                out[did] = who
    return out


def unit_texts():
    pm = open(os.path.join(ROOT, 'src/pathmap.ts'), encoding='utf-8').read()
    multi = {}
    for m in re.finditer(r"(\w+): \[([^\]]*)\]", pm):
        ids = re.findall(r"'(D\d+)'", m.group(2))
        if ids:
            multi[m.group(1)] = ids
    return multi


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    level = sys.argv[1]
    units = sys.argv[2:]
    texts = unit_texts()
    SPEAKERS = speakers()
    man = json.load(open(os.path.join(ROOT, 'public/drill/manifest.json'), encoding='utf-8'))
    # The level is now over an hour of audio: at 24 kHz float32 that is more
    # memory than the box has, so the parts are streamed to a raw file and
    # encoded from it. Nothing is held whole.
    rawpath = '/tmp/marathon-%s.raw' % level.lower()
    raw = open(rawpath, 'wb')
    gap = np.zeros(int(GAP * SR), dtype=np.float32)

    def emit(x):
        raw.write(np.clip(x * 32767.0, -32768, 32767).astype('<i2').tobytes())
    t = 0.0
    out_units = []
    for unit in units:
        u_start = t
        u_parts = []
        for did in texts.get(unit, []):
            path = os.path.join(ROOT, 'src/assets/listen/%s.mp3' % did)
            x = pcm(path)
            # A text whose line timing has not been measured yet still plays:
            # the part keeps its own duration and simply carries no line marks,
            # and the run says so rather than inventing times.
            jpath = os.path.join(ROOT, 'src/assets/listen/%s.json' % did)
            if os.path.exists(jpath):
                timing = json.load(open(jpath, encoding='utf-8'))
                spk = SPEAKERS.get(did) or []
                marks = [{'i': l['i'],
                          'who': spk[l['i']] if l['i'] < len(spk) else l['who'],
                          'start': round(t + l['start'], 2)} for l in timing['lines']]
            else:
                marks = []
                print('  %s has no line timing: the part carries no line marks' % did)
            u_parts.append({'kind': 'talk', 'dialogue': did, 'start': round(t, 2),
                            'duration': round(len(x) / SR, 2), 'lines': marks})
            emit(x)
            emit(gap)
            t += len(x) / SR + GAP
        dpath = os.path.join(ROOT, 'public/drill/%s.mp3' % unit)
        dx = pcm(dpath)
        u_parts.append({'kind': 'drill', 'start': round(t, 2),
                        'duration': round(len(dx) / SR, 2),
                        'entries': [{'i': e['i'], 'id': e['id'], 'start': round(t + e['start'], 2)}
                                    for e in man['units'][unit]['entries']]})
        emit(dx)
        emit(gap)
        t += len(dx) / SR + GAP
        out_units.append({'unit': unit, 'start': round(u_start, 2),
                          'duration': round(t - GAP - u_start, 2), 'parts': u_parts})
    raw.truncate(raw.tell() - int(GAP * SR) * 2)  # no gap after the last part
    raw.close()
    t -= GAP
    out = os.path.join(ROOT, 'public/drill/marathon-%s.mp3' % level.lower())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1',
                    '-i', rawpath, '-c:a', 'libmp3lame', '-b:a', '40k', out], check=True)
    os.remove(rawpath)
    measured = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                     '-of', 'default=nw=1:nk=1', out], capture_output=True, text=True).stdout.strip())
    doc = {'duration': round(measured, 2), 'gap': GAP, 'units': out_units}
    with open(os.path.join(ROOT, 'public/drill/marathon-%s.json' % level.lower()), 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False)
    print('%s marathon: %d units, %d parts, computed %.2fs, measured %.2fs'
          % (level, len(units), sum(len(u['parts']) for u in out_units), t, measured))
    print('\n-- MARATHONS block for src/data/drill.ts --')
    print(json.dumps(doc, ensure_ascii=False, indent=4))
    return 0


if __name__ == '__main__':
    sys.exit(main())
