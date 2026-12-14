#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Merge-signature test on the drill tracks, from the audio itself.

A drill entry plays: word (English voice), gloss (Arabic voice), sentence
(English), a two-second pause, the same sentence again, a short pause. The
assembly step that builds a track splices those pieces in. When it splices one
piece into its neighbour - the failure this test is for - the file still plays
and nothing errors; the entry simply carries a sentence that is not its own, or
loses its second play.

Length against text is a weak instrument here: the drill word piece is not the
shipped word clip, so fitting entry length from text leaves about 0.6 s of noise
per entry, and a merge of a short sentence can hide inside that. The two-second
pause is a much sharper mark, because it exists once per entry and nowhere else.
So the test reads the track and asks, of every entry:

  1  exactly one pause of 1.2-3.0 s falls inside the entry        -> the entry
     boundary is where the manifest says it is, and no entry carries its
     neighbour past a boundary (a merge leaves two pauses in one entry)
  2  speech follows that pause                                    -> the second
     play of the sentence exists (its loss is the other assembly fault)
  3  speech precedes it in at least two runs                      -> the word and
     the gloss are both there

Across a track the pause count must be 2N-1 for N entries: one per entry except
the last, which ends the track.

What it cannot do: hear the words. An entry can play the wrong sentence at the
right place and pass. Only a listener settles that.

Run: python3 tests/merge_sig_test.py [script-dir] [manifest]
"""
import json
import os
import re
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS = sys.argv[1] if len(sys.argv) > 1 else '/downloads'
MANIFEST = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, 'public/drill/manifest.json')

SR = 24000
FR = 0.010
LONG_MIN, LONG_MAX = 1.2, 3.0
SHORT_SPLIT = 0.25


def pcm(path):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True)
    return np.frombuffer(out.stdout, dtype='<i2').astype(np.float32) / 32768.0


def frames(x):
    n = int(SR * FR)
    m = len(x) // n
    fr = x[:m * n].reshape(-1, n)
    rms = np.sqrt((fr ** 2).mean(axis=1) + 1e-12)
    db = 20 * np.log10(rms + 1e-12)
    return db > max(db.max() - 35.0, -60.0)


def runs(mask, min_len):
    out = []
    i = 0
    while i < len(mask):
        if mask[i]:
            j = i
            while j < len(mask) and mask[j]:
                j += 1
            if (j - i) * FR >= min_len:
                out.append((i * FR, j * FR))
            i = j
        else:
            i += 1
    return out


def analyse(unit):
    track = os.path.join(ROOT, 'public/drill/%s.mp3' % unit)
    x = pcm(track)
    loud = frames(x)
    pauses = runs(~loud, LONG_MIN)
    speech = runs(loud, 0.06)
    return x, loud, pauses, speech


def main():
    man = json.load(open(MANIFEST, encoding='utf-8'))
    units = sorted([u for u in man['units'] if re.fullmatch(r'[A-Z0-9]+', u)],
                   key=lambda u: (len(u), u))
    bad = 0
    checked = 0
    notes = []
    for unit in units:
        ent = man['units'][unit]['entries']
        total = man['units'][unit]['duration']
        x, loud, pauses, speech = analyse(unit)
        longp = [p for p in pauses if LONG_MIN <= (p[1] - p[0]) <= LONG_MAX]
        expect = 2 * len(ent) - 1
        if len(longp) != expect:
            bad += 1
            notes.append('%s: %d pauses of 1.2-3.0 s in the track, expected %d for %d entries'
                         % (unit, len(longp), expect, len(ent)))
        per_entry = []
        for k, e in enumerate(ent):
            s = e['start']
            end = ent[k + 1]['start'] if k + 1 < len(ent) else total
            inside = [p for p in longp if p[0] > s + 0.15 and p[1] < end - 0.15]
            before = [g for g in speech if g[0] >= s - 0.05 and g[1] <= (inside[0][0] + 0.02)] if inside else []
            after = [g for g in speech if g[0] >= (inside[0][1] - 0.02) and g[1] <= end + 0.05] if inside else []
            checked += 1
            faults = []
            if len(inside) != 1:
                faults.append('%d long pauses inside (merge or boundary slip)' % len(inside))
            if inside and len(after) == 0:
                faults.append('no speech after the pause (second play lost)')
            if inside and len(before) < 2:
                faults.append('only %d speech runs before the pause' % len(before))
            if faults:
                bad += 1
                notes.append('%s %s: %s' % (unit, e['id'], '; '.join(faults)))
            per_entry.append((len(before), len(after)))
        shapes = {}
        for b, a in per_entry:
            shapes['%d+%d' % (b, a)] = shapes.get('%d+%d' % (b, a), 0) + 1
        print('%s: %d entries, %d long pauses, runs before+after: %s'
              % (unit, len(ent), len(longp), dict(sorted(shapes.items()))))
    print('\nchecked %d entries, %d faults' % (checked, bad))
    for n in notes:
        print('  ' + n)
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
