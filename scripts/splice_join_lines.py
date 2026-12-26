#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Replace the lines of a joined dialogue that the check cannot defend, and nothing else.

A join is the line clips concatenated with 0.35 s gaps, and the timing table gives
every line's start. So the per-line segments can be recovered from the join
itself, which means a join whose masters were never kept can still be repaired one
line at a time: the segments that fail are re-synthesised from the current script
text, every other segment is left exactly as it was recorded and listened to, and
the join is reassembled with the same arithmetic assemble_dialogue enforces.

The timing table is rewritten in the same pass, from the lengths actually written,
because a replaced line is a different length and every line after it moves. A
rebuilt join with stale start times would highlight the wrong line while the right
one plays, which is a worse fault than the one being repaired.

The new segment is checked against its neighbours before anything is written: same
voice by construction, and a duration inside the range its neighbours occupy. A
segment that does not fit stops the run and names the dialogue rather than shipping
something that sounds stitched.

Run: /downloads/tts-venv/bin/python scripts/splice_join_lines.py D31 --auto
     /downloads/tts-venv/bin/python scripts/splice_join_lines.py D31 --lines 7,9
     (--dry-run reports what it would replace and writes nothing)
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
import verify_join_audio as J  # noqa: E402
import generate_dialogue_audio as G  # noqa: E402

FADE = 0.010


def data_lines(did):
    """The dialogue's lines as the app shows them: (who, en)."""
    return J.data_dialogues().get(did)


def voice_for(did, who):
    if not G.VOICE_CAST:
        G.load_cast(os.path.join(ROOT, 'docs', 'b2', 'voice-cast.tsv'))
    return G.voice_for(did, who)


def recover(did):
    """The join's audio, split back into one segment per line."""
    path = os.path.join(A.OUT, did + '.mp3')
    timing = json.load(io.open(os.path.join(A.OUT, did + '.json'), encoding='utf-8'))
    audio = A.pcm(path)
    starts = [l['start'] for l in timing['lines']]
    segs = []
    for k, start in enumerate(starts):
        nxt = starts[k + 1] if k + 1 < len(starts) else timing['duration']
        a = int(round(start * A.SR))
        b = int(round((nxt - (A.GAP if k + 1 < len(starts) else 0.0)) * A.SR))
        segs.append(audio[a:b])
    return segs, timing


_KOKORO = None


def same_voice(did, segs, lines, replacing):
    """Was this dialogue's stored audio made by the voice we can reproduce?

    A fresh take of a line that is NOT being replaced is compared with the segment
    already in the join. A correlation near 1 means today's voice is the one that
    made this audio, so a replacement will blend in. A low one means the join came
    from an older voice model: splicing a new line into it would leave two voices
    in one conversation, which sounds stitched and is worse than the fault being
    repaired. Returns (ok, corr, line_number).
    """
    import numpy as np
    for k, (who, text) in enumerate(lines):
        if (k + 1) in replacing:
            continue
        seg = segs[k]
        if seg is None or len(seg) < A.SR:
            continue
        x = synth(text, voice_for(did, who))
        best = -1.0
        span = max(1, min(len(seg) - len(x), int(0.8 * A.SR))) if len(seg) > len(x) else 1
        for lag in range(0, span, 64):
            n = min(len(x), len(seg) - lag)
            if n < 4000:
                continue
            best = max(best, float(np.corrcoef(x[:n], seg[lag:lag + n])[0, 1]))
        return best >= 0.9, best, k + 1
    return False, 0.0, 0


def synth(text, voice):
    global _KOKORO
    if _KOKORO is None:
        from kokoro_onnx import Kokoro
        _KOKORO = Kokoro(G.KOKORO, G.VOICES)
    k = _KOKORO
    samples, sr = k.create(text, voice=voice, speed=1.0, lang='en-us')
    # The model speaks at 24 kHz and the joins are 44.1 kHz: resample through the
    # same ffmpeg call the recorder uses, so a replaced segment has the same
    # sample rate and channel layout as the audio around it.
    import tempfile
    import wave
    raw = np.clip(np.asarray(samples, dtype=np.float32), -1, 1)
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tf:
        wav = tf.name
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((raw * 32767.0).astype('<i2').tobytes())
    resampled = wav.replace('.wav', '-44k.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-ar', str(A.SR), '-ac', '1', resampled],
                   check=True)
    x = A.pcm(resampled)
    os.unlink(wav)
    os.unlink(resampled)
    x = A.trim(x)
    # A replaced segment must not click at either edge: the original clips carry a
    # pad of silence, a fresh take can start on a non-zero sample.
    n = int(FADE * A.SR)
    if len(x) > 2 * n:
        ramp = np.linspace(0.0, 1.0, n, dtype=np.float32)
        x[:n] *= ramp
        x[-n:] *= ramp[::-1]
    return x


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='+')
    ap.add_argument('--lines', help='comma-separated line numbers to replace (1-based)')
    ap.add_argument('--auto', action='store_true', help='replace every line the join check cannot defend')
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()

    bad = 0
    for did in a.ids:
        lines = data_lines(did)
        if not lines:
            print('%s: no dialogue data, so there is no text to synthesise' % did)
            bad += 1
            continue
        segs, timing = recover(did)
        whole = False
        if len(segs) != len(lines):
            # The join does not hold one segment per script line: a recording run
            # cut short left it missing a line, so every segment after the gap is
            # in the wrong place and there is nothing to splice against. The whole
            # dialogue is rebuilt from the script instead, and the run says so.
            print('%s: the join has %d segment(s) and the script has %d line(s) - rebuilding the '
                  'whole dialogue from the script' % (did, len(segs), len(lines)))
            whole = True
            segs = [None] * len(lines)
        if a.auto and not whole:
            res = J.judge_join(did, J.clip_text(), quiet=True)
            want = sorted({int(f[0].split('-')[1]) for f in res['fails']})
        elif a.lines and not whole:
            want = sorted(int(x) for x in a.lines.split(',') if x.strip())
        elif not whole:
            ap.error('give --lines or --auto')
        if whole:
            want = list(range(1, len(lines) + 1))
        if not want:
            print('%s: nothing to replace' % did)
            continue
        if not whole:
            ok_voice, corr, probe = same_voice(did, segs, lines, set(want))
            if not ok_voice:
                print('%s: the stored audio was not made by the voice we can reproduce '
                      '(line %d correlates %.3f with a fresh take) - not touching it, because '
                      'splicing would leave two voices in one dialogue' % (did, probe, corr))
                bad += 1
                continue
            print('%s: voice check passed (line %d correlates %.3f with a fresh take)' % (did, probe, corr))
        durs = [(len(s) / float(A.SR)) if s is not None else 0.0 for s in segs]
        new = list(segs)
        for n in want:
            k = n - 1
            who, text = lines[k]
            x = synth(text, voice_for(did, who))
            d = len(x) / float(A.SR)
            others = [d for j, d in enumerate(durs) if j != k and d > 0]
            lo, hi = (min(others), max(others)) if others else (d, d)
            flag = ''
            if others and not (lo * 0.25 <= d <= hi * 3.0):
                flag = '   <-- does not fit its neighbours (%.2fs against %.2fs-%.2fs)' % (d, lo, hi)
                bad += 1
            print('  line %2d %-14s %.2fs -> %.2fs %r%s' % (n, who, durs[k], d, text[:44], flag))
            new[k] = x
        if a.dry_run:
            print('%s: would replace %d of %d line(s)' % (did, len(want), len(segs)))
            continue
        if bad:
            print('%s: refusing to write - a replacement does not fit its neighbours' % did)
            continue
        parts, starts, t, who_out = [], [], 0.0, []
        for k, seg in enumerate(new):
            starts.append(round(t, 2))
            parts.append(seg)
            parts.append(np.zeros(int(A.GAP * A.SR), dtype=np.float32))
            t += len(seg) / float(A.SR) + A.GAP
            who_out.append(lines[k][0])
        audio = np.concatenate(parts[:-1])
        t -= A.GAP
        pcm16 = np.clip(audio * 32767.0, -32768, 32767).astype('<i2')
        out_mp3 = os.path.join(A.OUT, did + '.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(A.SR), '-ac', '1',
                        '-i', '-', '-c:a', 'libmp3lame', '-b:a', '96k', out_mp3],
                       input=pcm16.tobytes(), check=True)
        measured = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                         '-of', 'default=nw=1:nk=1', out_mp3],
                                        capture_output=True, text=True).stdout.strip())
        timing = {'id': did, 'duration': round(measured, 2),
                  'lines': [{'i': i, 'who': w, 'start': s} for i, (w, s) in enumerate(zip(who_out, starts))]}
        with io.open(os.path.join(A.OUT, did + '.json'), 'w', encoding='utf-8') as fh:
            json.dump(timing, fh, ensure_ascii=False)
        diff = abs(measured - t)
        print('%s: %d line(s), %d replaced, computed %.2fs, measured %.2fs, difference %.3fs%s'
              % (did, len(new), len(want), t, measured, diff, '' if diff < 0.12 else '   <-- CHECK'))
        if diff >= 0.12:
            bad += 1
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
