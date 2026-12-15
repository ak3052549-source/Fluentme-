#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Record one dialogue line at a time, in two voices, and check each line.

A dialogue is not read as one text: each line is synthesised on its own, so a
line can be regenerated alone and so the player can highlight it. Two voices keep
the speakers apart.

Every line is transcribed back and compared with its own text by the same
phoneme comparison the word clips use, before anything is joined. A dialogue
assembled from an unchecked line is a wrong sentence with good timing.

Run in the TTS venv:
  /downloads/tts-venv/bin/python scripts/generate_dialogue_audio.py D99 --out /downloads/b2audio/B2U2/lines
"""
import argparse
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import verify_unit_audio as V  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KOKORO = '/downloads/kokoro/kokoro-v1.0.onnx'
VOICES = '/downloads/kokoro/voices-v1.0.bin'
SPEAKER_VOICE = {'A': 'af_heart', 'B': 'am_michael', 'C': 'af_bella'}


def dialogues(ids):
    """The dialogue data for the ids asked for, from whichever unit file holds them.

    Each unit keeps its dialogues in its own file, so the file is found rather
    than named: an id is enough to record it.
    """
    found = []
    data = os.path.join(ROOT, 'src/data')
    for name in sorted(os.listdir(data)):
        if not name.endswith('dialogues.ts'):
            continue
        s = open(os.path.join(data, name), encoding='utf-8').read()
        allof = json.loads(s.split('= ', 1)[1].rstrip().rstrip(';'))
        found += [d for d in allof if not ids or d['id'] in ids]
    missing = set(ids) - {d['id'] for d in found}
    if missing:
        raise SystemExit('no dialogue data for: %s' % ', '.join(sorted(missing)))
    return found


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--out', default='/downloads/b2audio/B2U2/lines')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--verify', action='store_true')
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    k = Kokoro(KOKORO, VOICES)
    os.makedirs(a.out, exist_ok=True)
    cache_path = os.path.join(a.out, 'transcripts.json')
    cache = V._load_cache(cache_path)
    made, fails = 0, []
    for d in dialogues(a.ids):
        for i, line in enumerate(d['lines'], 1):
            name = '%s-%02d-%s.mp3' % (d['id'], i, line['who'])
            path = os.path.join(a.out, name)
            if not os.path.exists(path):
                wav = path.replace('.mp3', '.wav')
                samples, sr = k.create(line['en'], voice=SPEAKER_VOICE[line['who']],
                                       speed=1.0, lang='en-us')
                import wave
                import numpy as np
                pcm = (np.clip(np.asarray(samples), -1, 1) * 32767).astype('<i2')
                with wave.open(wav, 'wb') as w:
                    w.setnchannels(1)
                    w.setsampwidth(2)
                    w.setframerate(sr)
                    w.writeframes(pcm.tobytes())
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav,
                                '-ar', '44100', '-ac', '1', '-b:a', '96k', path], check=True)
                os.remove(wav)
                made += 1
            if a.verify:
                entry = cache.setdefault(name, {})
                if 'heard' not in entry:
                    entry['heard'] = V.hear(path)
                    entry['src'] = 'single'
                    V._save_cache(cache_path, cache)
                ok, note = V.phon_close(line['en'], V._numbers(V._times(entry['heard'])))
                if not ok:
                    # The same narrow rule the word clips use: a transcript that is
                    # MISSING an article the line has is the recogniser's habit. A
                    # different article, or an extra one, still fails.
                    passed, why = V.article_pass(line['en'], V._numbers(V._times(entry['heard'])))
                    if passed:
                        ok, note = True, 'article missing from the transcript (recogniser), not from the line: ' + str(why)
                if not ok:
                    # A word the recogniser cannot hear is a limit of the
                    # instrument, not of the clip, and it is recorded by name with
                    # the reason rather than waved through.
                    exc = os.path.join(os.path.dirname(os.path.abspath(out)) if False else '', '')
                    ex_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..',
                                           'audio', 'dialogue-asr-exceptions.tsv')
                    if os.path.exists(ex_path):
                        for row in open(ex_path, encoding='utf-8').read().splitlines():
                            if not row.strip() or row.startswith(('#', 'clip\t')):
                                continue
                            clip, reason = row.split('\t')[:2]
                            if clip == name:
                                ok, note = True, 'recorded exception: ' + reason
                if not ok:
                    fails.append((name, line['en'], entry['heard']))
                elif note:
                    print('  ALLOWED %-16s %s' % (name, note))
                if a.limit and made >= a.limit:
                    break
    print('%s: %d line(s) recorded' % (', '.join(a.ids) or 'all', made))
    if a.verify:
        print('%d line(s) checked, %d mismatch(es)' % (len(cache), len(fails)))
        for name, want, got in fails:
            print('  FAIL %-16s expected %r got %r' % (name, want, got))
        if fails:
            return 1
        print('PASS: every line transcribes back to its own text')
    return 0


if __name__ == '__main__':
    sys.exit(main())
