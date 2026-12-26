#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Was each join's stored audio made by the voice we can reproduce today?

Take a line from the join, synthesise the same text with today's voice and
settings, and correlate it against the segment already in the file, searching
lags. A correlation near 1 means a repair would blend in. A low one means the join
came from an older voice model, and repairing it would leave two voices in one
conversation - so those units are reported, not touched.

With --export, the first unreproducible dialogue of each level leaves two clips
behind: the old segment as it sits in the join, and a fresh synthesis of the same
line. They are for a human ear to compare, which is the only instrument that can
judge how a voice sounds.

Run: /downloads/tts-venv/bin/python scripts/voice_probe.py --level A1
     /downloads/tts-venv/bin/python scripts/voice_probe.py --level A1 --export
"""
import argparse
import io
import json
import os
import subprocess
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import assemble_dialogue as A  # noqa: E402
import splice_join_lines as S  # noqa: E402
import verify_join_audio as J  # noqa: E402
import verify_unit_audio as V  # noqa: E402

OUT = '/downloads/voice-diff'


def probe(did, lines):
    segs, timing = S.recover(did)
    if len(segs) != len(lines):
        return None, None, None
    for k, (who, text) in enumerate(lines):
        seg = segs[k]
        if seg is None or len(seg) < A.SR:
            continue
        x = S.synth(text, S.voice_for(did, who))
        best, at = -1.0, 0
        span = max(1, min(len(seg) - len(x), int(0.8 * A.SR))) if len(seg) > len(x) else 1
        for lag in range(0, span, 64):
            n = min(len(x), len(seg) - lag)
            if n < 4000:
                continue
            c = float(np.corrcoef(x[:n], seg[lag:lag + n])[0, 1])
            if c > best:
                best, at = c, lag
        return best, (k + 1, seg, x), did
    return None, None, None


def write_wav(path, x):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    pcm16 = np.clip(np.asarray(x, dtype=np.float32) * 32767.0, -32768, 32767).astype('<i2')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(A.SR), '-ac', '1',
                    '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', path],
                   input=pcm16.tobytes(), check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--level')
    ap.add_argument('--export', action='store_true')
    ap.add_argument('--report', default='/tmp/voice-probe.tsv')
    a = ap.parse_args()
    data = J.data_dialogues()
    levels = J.dialogue_levels()
    todo = a.ids or J.joins(level=a.level)
    rows = []
    seen = set()
    if os.path.exists(a.report):
        for line in io.open(a.report, encoding='utf-8').read().splitlines()[1:]:
            if line.strip():
                seen.add(line.split('\t')[1])
    for did in todo:
        if did in seen:
            continue
        lines = data.get(did)
        if not lines:
            continue
        corr, held, _ = probe(did, lines)
        if corr is None:
            print('%s: could not probe' % did)
            continue
        lv = levels.get(did, '?')
        n, seg, new = held
        tag = 'reproduces' if corr >= 0.9 else 'UNREPRODUCIBLE'
        print('%s %s line %d: %.3f %s' % (did, lv, n, corr, tag), flush=True)
        row = (lv, did, n, round(corr, 3), tag)
        rows.append(row)
        # Written as it is measured: a probe that outruns its shell call must not
        # lose the joins it already did.
        new_file = not os.path.exists(a.report)
        with io.open(a.report, 'a', encoding='utf-8') as fh:
            if new_file:
                fh.write('level\tdialogue\tline\tcorrelation\tverdict\n')
            fh.write('%s\t%s\t%s\t%s\t%s\n' % row)
        if a.export and corr < 0.9:
            old_p = os.path.join(OUT, '%s-%s-old.mp3' % (lv, did))
            new_p = os.path.join(OUT, '%s-%s-new.mp3' % (lv, did))
            if not os.path.exists(old_p):
                write_wav(old_p, seg)
                write_wav(new_p, new)
                print('  wrote %s and %s' % (old_p, new_p))
    bad = [r for r in rows if r[4] == 'UNREPRODUCIBLE']
    print('TOTAL: %d probed, %d unreproducible' % (len(rows), len(bad)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
