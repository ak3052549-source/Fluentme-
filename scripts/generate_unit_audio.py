#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate a unit's clips offline, in the app's format, with a hash ledger.

Why this exists: the recorded pipeline was the account rate limit, about fifteen
clips a minute, and a level is thousands. A local engine has no limit, so the
level can be regenerated whenever its text changes and one voice covers a level.

What it does, per unit:
  1. reads the unit's words from the bank (same source install_unit_clips.py uses)
  2. synthesises each slot with a local engine
  3. converts to 44.1 kHz mono 128 kbps mp3, the app's clip format
  4. writes the files under public/wordaudio with the app's naming
  5. writes the unit manifest and installed-sha256.json

Slots are a parameter, because four per word was designed around an engine that
could afford it. `natural` and `slow` are the headword alone, `sentence` is the
example, and `gloss` is Arabic, which the English-only engines cannot say: it is
refused here by name rather than silently skipped.

Verification is a separate stage on purpose: the transcriber is a platform tool,
not available in this box. scripts/verify_unit_audio.py reads the ledger this
writes and fails on any clip whose transcript does not match.

Run: python3 scripts/generate_unit_audio.py B2U1 --voice en_US-lessac-medium \
        --out /downloads/b2audio --slots natural,slow,sentence
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = '/tmp/gen_unit_build'
PIPER = os.path.expanduser('~/.local/bin/piper')
VOICE_DIRS = ['/downloads/piper-voices', '/tmp/voices', '/tmp/v2', os.path.expanduser('~/.local/share/piper')]


def bank_words(unit):
    """The unit's words, from the same compiled bank install_unit_clips.py reads."""
    subprocess.run(['rm', '-rf', DATA], check=False)
    subprocess.run(['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', DATA,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    base = DATA + '/data' if os.path.exists(DATA + '/data/index.js') else DATA
    node = ("const {D,VOCAB}=require(process.argv[1]+'/index.js');"
            "const u=D.units.find(x=>x.id===process.argv[2]);"
            "const ws=(u.vocab_ids||[]).map(i=>VOCAB.find(x=>x.id===i)).filter(Boolean);"
            "console.log(JSON.stringify(ws.map(w=>({id:w.id,en:w.en,ar:w.ar,ex:w.ex_en,pos:w.pos}))));")
    r = subprocess.run(['node', '-e', node, base, unit], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        raise SystemExit('could not read the bank: ' + r.stderr[-1500:])
    return json.loads(r.stdout)


def find_voice(name):
    for d in VOICE_DIRS:
        p = os.path.join(d, name + '.onnx')
        if os.path.exists(p):
            return p
    raise SystemExit('voice %s not found in %s' % (name, ', '.join(VOICE_DIRS)))


def say(text, voice_path, out_wav, length_scale=1.0):
    r = subprocess.run([PIPER, '--model', voice_path, '--output_file', out_wav,
                        '--length-scale', str(length_scale)],
                       input=text, capture_output=True, text=True)
    if r.returncode != 0 or not os.path.exists(out_wav):
        raise SystemExit('piper failed on %r: %s' % (text, r.stderr[-800:]))


def to_mp3(wav, mp3):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', wav,
                        '-ar', '44100', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '128k', mp3],
                       capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit('ffmpeg failed on %s: %s' % (wav, r.stderr[-800:]))


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


SLOTS = {
    # slot: (text picker, length scale, filename suffix)
    'natural': (lambda w: w['en'], 1.0, '%s-%s.mp3'),
    'slow': (lambda w: w['en'], 1.35, '%s-%s.mp3'),
    'sentence': (lambda w: w['ex'], 1.0, '%sS-%s-sentence.mp3'),
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('unit')
    ap.add_argument('--voice', default='lessac')
    ap.add_argument('--out', default='/downloads/b2audio')
    ap.add_argument('--slots', default='natural,slow,sentence')
    ap.add_argument('--limit', type=int, default=0, help='only the first N words, for a smoke test')
    ap.add_argument('--verify', action='store_true',
                    help='transcribe every clip back and fail on a mismatch, as part of the build')
    ap.add_argument('--carriers', action='store_true',
                    help='also write a carrier wav per word: a bare word cannot be transcribed '
                         'reliably, but "The word is X." can, and that is what the verifier reads')
    a = ap.parse_args()

    slots = [s.strip() for s in a.slots.split(',') if s.strip()]
    for s in slots:
        if s == 'gloss':
            raise SystemExit('gloss clips are Arabic and no installed voice speaks it; '
                             'drop the slot or add an Arabic voice and a slot for it')
        if s not in SLOTS:
            raise SystemExit('unknown slot %r; known: %s' % (s, ', '.join(sorted(SLOTS))))

    voice_path = find_voice(a.voice)
    words = bank_words(a.unit)
    if a.limit:
        words = words[:a.limit]
    dest = os.path.join(a.out, a.unit)
    os.makedirs(dest, exist_ok=True)
    tmp = tempfile.mkdtemp()

    man = {'unit': a.unit, 'word_clips': [], 'gloss_clips': [], 'sentence_clips': [], 'dialogues': [],
           'engine': 'piper', 'voice': a.voice, 'slots': slots}
    ledger = {}
    made = 0
    for w in words:
        n = w['id'].split('-')[1]
        if a.carriers:
            carrier = os.path.join(dest, w['id'] + '.carrier.wav')
            ctext = 'The word is %s.' % w['en']
            say(ctext, voice_path, carrier, 1.0)
            ledger[w['id'] + '.carrier.wav'] = {'sha256': sha256(carrier), 'bytes': os.path.getsize(carrier),
                                                'text': ctext, 'slot': 'carrier'}
        for slot in slots:
            pick, scale, pattern = SLOTS[slot]
            text = pick(w)
            if not text:
                continue
            name = pattern % (w['id'], slot) if slot != 'sentence' else pattern % (a.unit, n)
            wav = os.path.join(tmp, name.replace('.mp3', '.wav'))
            mp3 = os.path.join(dest, name)
            say(text, voice_path, wav, scale)
            to_mp3(wav, mp3)
            entry = {'file': 'public/wordaudio/' + name, 'text': text, 'voice': a.voice, 'speed': slot}
            if slot == 'sentence':
                man['sentence_clips'].append(entry)
            else:
                man['word_clips'].append(entry)
            ledger[name] = {'sha256': sha256(mp3), 'bytes': os.path.getsize(mp3), 'text': text, 'slot': slot}
            made += 1
    shutil.rmtree(tmp, ignore_errors=True)

    json.dump(ledger, open(os.path.join(dest, 'installed-sha256.json'), 'w'), indent=1, sort_keys=True)
    json.dump(man, open(os.path.join(dest, 'manifest.json'), 'w'), indent=4, ensure_ascii=False)
    print('%s: %d clips for %d words, slots %s, voice %s' % (a.unit, made, len(words), ','.join(slots), a.voice))
    print('written to %s (manifest.json, installed-sha256.json)' % dest)
    if a.verify:
        sys.path.insert(0, os.path.join(ROOT, 'scripts'))
        from verify_unit_audio import verify
        rc = verify(dest, quiet=True)
        if rc != 0:
            return rc
    return 0


if __name__ == '__main__':
    sys.exit(main())
