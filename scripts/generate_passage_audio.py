#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Record the level exams' listening passages, one sentence at a time.

A passage is not a dialogue: one speaker reads three or four sentences, and the
two questions that follow ask what was said in it. It is recorded sentence by
sentence so the timing JSON can say when each sentence starts, and joined into
one clip the way a dialogue is, so the player and the timings behave the same.

The voice is not a guess. docs/audio-batch-passages.md names it per passage,
because the Arabic beside the passage says المتحدثة for some and المتحدث for
others, and a clip that contradicts the Arabic is the same fault as a dialogue
cast against its scene.

  /downloads/tts-venv/bin/python scripts/generate_passage_audio.py A1P1 A2P3
"""
import argparse
import json
import os
import re
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KOKORO = '/downloads/kokoro/kokoro-v1.0.onnx'
VOICES = '/downloads/kokoro/voices-v1.0.bin'
OUT = os.path.join(ROOT, 'src/assets/listen')
DOC = os.path.join(ROOT, 'docs/audio-batch-passages.md')


def passages_from_docs():
    """id -> (voice, text), read from the table the audio batch is told to use."""
    out = {}
    row = re.compile(r'^\|\s*([A-C][12]P\d+)\s*\|\s*(woman|man)\s*\|\s*(.+?)\s*\|\s*$')
    for line in open(DOC, encoding='utf-8'):
        m = row.match(line)
        if m:
            out[m.group(1)] = (m.group(2), m.group(3))
    return out


def sentences(text):
    parts = re.split(r'(?<=[.!?])\s+', text.strip())
    return [p for p in parts if p]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    book = passages_from_docs()
    ids = a.ids or sorted(book)
    k = Kokoro(KOKORO, VOICES)
    os.makedirs(OUT, exist_ok=True)
    for pid in ids:
        if pid not in book:
            print('no passage %s in %s' % (pid, DOC))
            return 2
        voice_name, text = book[pid]
        voice = 'af_heart' if voice_name == 'woman' else 'am_onyx'
        parts = sentences(text)
        clips, starts, at = [], [], 0.0
        for n, sentence in enumerate(parts):
            samples, sr = k.create(sentence, voice=voice, speed=1.0, lang='en-us')
            pcm = (np.clip(np.asarray(samples), -1, 1) * 32767).astype('<i2')
            part = os.path.join(OUT, '%s-%02d.wav' % (pid, n + 1))
            with wave.open(part, 'wb') as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(sr)
                w.writeframes(pcm.tobytes())
            dur = len(samples) / float(sr)
            starts.append({'i': n, 'who': 'A', 'start': round(at, 2), 'en': sentence})
            at += dur + 0.25
            clips.append(part)
        listing = os.path.join(OUT, '%s.txt' % pid)
        with open(listing, 'w', encoding='utf-8') as fh:
            for part in clips:
                fh.write("file '%s'\n" % part)
                fh.write("file '%s'\n" % os.path.join(OUT, '_gap.wav'))
        gap = os.path.join(OUT, '_gap.wav')
        if not os.path.exists(gap):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i',
                            'anullsrc=r=24000:cl=mono', '-t', '0.25', gap], check=True)
        mp3 = os.path.join(OUT, '%s.mp3' % pid)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0',
                        '-i', listing, '-ar', '44100', '-ac', '1', '-b:a', '96k', mp3], check=True)
        probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                '-of', 'default=nw=1:nk=1', mp3], capture_output=True, text=True)
        total = float(probe.stdout.strip())
        timing = {'id': pid, 'duration': round(total, 2), 'voice': voice, 'lines': starts}
        with open(os.path.join(OUT, '%s.json' % pid), 'w', encoding='utf-8') as fh:
            json.dump(timing, fh, ensure_ascii=False, indent=0)
        for part in clips:
            os.remove(part)
        os.remove(listing)
        print('%s  %-8s %5.2fs  %d sentence(s)' % (pid, voice, total, len(parts)))
    gap = os.path.join(OUT, '_gap.wav')
    if os.path.exists(gap):
        os.remove(gap)
    return 0


if __name__ == '__main__':
    sys.exit(main())
