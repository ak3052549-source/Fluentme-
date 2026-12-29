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
import re
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import verify_unit_audio as V  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KOKORO = '/downloads/kokoro/kokoro-v1.0.onnx'
VOICES = '/downloads/kokoro/voices-v1.0.bin'
SPEAKER_VOICE = {'A': 'af_heart', 'B': 'am_michael', 'C': 'af_bella'}

# A dialogue may cast one speaker against the default, where the scene fixes the
# character's gender and the letter does not. docs/b2/voice-cast.tsv records each case.
VOICE_CAST = {}


def load_cast(path='docs/b2/voice-cast.tsv'):
    try:
        for line in open(path, encoding='utf-8'):
            if not line.strip() or line.startswith('#'):
                continue
            p = line.rstrip('\n').split('\t')
            if len(p) >= 3:
                VOICE_CAST[(p[0], p[1])] = p[2]
    except FileNotFoundError:
        pass


def voice_for(dialogue_id, who):
    return VOICE_CAST.get((dialogue_id, who), SPEAKER_VOICE[who])

SOURCES = 'sources.json'


def sources_path(out):
    return os.path.join(out, SOURCES)


def load_sources(out, cache):
    """Which text produced each clip on disk, keyed by clip name.

    The recorder used to skip any line whose clip file existed, so a rewritten
    line kept its old recording and was only caught later, by the verifier,
    which then reported the mismatch as a defect in the new text. The clip's
    text is stored beside it instead: a clip is reused only when the text being
    recorded is the text that made it.

    Build directories that predate this file borrow a text from the transcript
    cache, but only while the cached sha still matches the audio on disk; a
    clip with no provenance at all is recorded again rather than trusted.
    """
    src = {}
    path = sources_path(out)
    if os.path.exists(path):
        try:
            src = json.load(open(path, encoding='utf-8'))
        except ValueError:
            src = {}
    for name, entry in cache.items():
        if name in src or not entry.get('text') or not entry.get('sha'):
            continue
        clip = os.path.join(out, name)
        if os.path.exists(clip) and V._sha(clip) == entry['sha']:
            src[name] = entry['text']
    return src


def save_sources(out, src):
    path = sources_path(out)
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as fh:
        json.dump(src, fh, ensure_ascii=False, indent=0, sort_keys=True)
    os.replace(tmp, path)


def synth(k, text, voice):
    """Render a line, one sentence at a time.

    kokoro drops the tail of some multi-sentence inputs: D55-13-B's two sentences
    came back as 6.46 s of the first one on every re-render, while the second
    sentence on its own rendered 3.20 s and transcribed in full. Splitting on the
    sentence ends and joining the takes with a short pause keeps the whole line.
    The line check still decides whether what came out says what the text says, so
    a split that reads worse than the whole fails rather than shipping.
    """
    import numpy as np
    parts = [p for p in re.split(r'(?<=[.!?])\s+', text.strip()) if p.strip()]
    if len(parts) <= 1:
        return k.create(text, voice=voice, speed=1.0, lang='en-us')
    chunks = []
    sr = 24000
    for part in parts:
        samples, sr = k.create(part, voice=voice, speed=1.0, lang='en-us')
        chunks.append(np.asarray(samples, dtype='float32'))
        chunks.append(np.zeros(int(0.22 * sr), dtype='float32'))
    print('  SPLIT %r into %d sentences' % (text[:40], len(parts)))
    return np.concatenate(chunks[:-1]), sr


def needs_record(out, name, text, src):
    """True unless this exact text is the one that produced the clip on disk."""
    if not os.path.exists(os.path.join(out, name)):
        return True
    return src.get(name) != text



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
        unit = name.split('dialogues.ts')[0].upper()
        for d in allof:
            if not ids or d['id'] in ids:
                d['_unit'] = unit
                found.append(d)
    # A2 keeps its dialogues inside its grammar files, which are not named
    # *dialogues.ts, so the loop above never sees them. Every data file is read for
    # dialogue objects by the same raw_decode the join checker uses; a generator
    # that could not record D45 was the same loader fault that once called 21 of
    # the app's own joins scriptless.
    dec = json.JSONDecoder()
    have = {d['id'] for d in found}
    for name in sorted(os.listdir(data)):
        if not name.endswith('.ts'):
            continue
        try:
            s = open(os.path.join(data, name), encoding='utf-8').read()
        except Exception:
            continue
        for m in re.finditer(r'"id"\s*:\s*"(D\d+)"', s):
            did = m.group(1)
            if (ids and did not in ids) or did in have:
                continue
            brace = s.rfind('{', 0, m.start())
            if brace < 0:
                continue
            try:
                obj, _ = dec.raw_decode(s[brace:])
            except ValueError:
                continue
            if isinstance(obj, dict) and obj.get('id') == did and obj.get('lines'):
                obj['_unit'] = name.split('.ts')[0].upper()
                found.append(obj)
                have.add(did)
    # A1 keeps its dialogues inside core.ts and says which unit carries which in
    # the pathmap. Without this branch D1 could not be recorded at all, which is
    # how the A1 audio chain turned out to be unbuildable rather than merely old.
    core = os.path.join(data, 'core.ts')
    if os.path.exists(core):
        try:
            core_data = json.loads(open(core, encoding='utf-8').read().split('= ', 1)[1].rstrip().rstrip(';'))
        except ValueError:
            core_data = {}
        owner = {}
        pm = os.path.join(ROOT, 'src', 'pathmap.ts')
        if os.path.exists(pm):
            text = open(pm, encoding='utf-8').read()
            i = text.find('export const UNIT_TEXTS')
            if i >= 0:
                import re as _re
                for line in text[i:].splitlines():
                    m = _re.match(r"\s*([A-Z0-9]+)\s*:\s*\[([^\]]*)\]", line)
                    if m:
                        for tid in _re.findall(r"['\"]([A-Z]+\d+)['\"]", m.group(2)):
                            owner[tid] = m.group(1)
        for d in core_data.get('dialogues') or []:
            if ids and d['id'] not in ids:
                continue
            d['_unit'] = owner.get(d['id'], 'A1')
            found.append(d)
    missing = set(ids) - {d['id'] for d in found}
    if missing:
        raise SystemExit('no dialogue data for: %s' % ', '.join(sorted(missing)))
    return found


def write_allowances(rows):
    """Record a dialogue allowance in the unit's own allowances file.

    The file is the reviewable record of every tolerance the build takes, and the
    word verifier owns the rows whose source is `word`. This writes only the
    `dialogue` rows, merged into whatever is already there, so neither writer
    erases the other's evidence.
    """
    by_unit = {}
    for name, expected, heard, unit in rows:
        if unit:
            by_unit.setdefault(unit, []).append((name, expected, heard))
    for unit, items in by_unit.items():
        d = os.path.join(ROOT, 'audio', unit.lower())
        os.makedirs(d, exist_ok=True)
        path = os.path.join(d, 'asr-allowances.tsv')
        kept = []
        if os.path.exists(path):
            for row in open(path, encoding='utf-8').read().splitlines()[1:]:
                if not row.strip():
                    continue
                cells = row.split('\t')
                # The word verifier owns its own rows; this writer merges into
                # the same file without erasing them. Every other row stays too:
                # this writer used to keep only the `word` rows and the rows it
                # was writing now, so rebuilding one dialogue in a unit erased
                # the dialogue allowances recorded for the others. A row is
                # replaced only when its own clip is being written in this run.
                mine = {name for name, _, _ in items}
                if len(cells) >= 6 and (cells[5].split(';')[0].strip() == 'word' or cells[1] not in mine):
                    kept.append(row)
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write('unit\tclip\texpected\theard\tphonemes\twhy\n')
            for row in kept:
                fh.write(row + '\n')
            for name, expected, heard in items:
                head, _, note = heard.partition(' | ')
                phonemes = note or 'no phoneme differs: the transcript matches the text'
                reason = V.allowance_reason(expected, head)
                kind = 'notation' if reason == 'notation' else 'homophone'
                fh.write('%s\t%s\t%s\t%s\t%s\tdialogue; %s; the recogniser, not the voice\n'
                         % (unit.upper(), name, expected, head, phonemes, kind))
        print('allowance written to %s (%d dialogue row(s))' % (path, len(items)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ids', nargs='*')
    ap.add_argument('--out', default='/downloads/b2audio/B2U2/lines')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--verify', action='store_true')
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    load_cast()
    k = Kokoro(KOKORO, VOICES)
    os.makedirs(a.out, exist_ok=True)
    cache_path = os.path.join(a.out, 'transcripts.json')
    cache = V._load_cache(cache_path)
    src = load_sources(a.out, cache)
    made, fails = 0, []
    allowed = []
    for d in dialogues(a.ids):
        for i, line in enumerate(d['lines'], 1):
            name = '%s-%02d-%s.mp3' % (d['id'], i, line['who'])
            path = os.path.join(a.out, name)
            if needs_record(a.out, name, line['en'], src):
                wav = path.replace('.mp3', '.wav')
                samples, sr = synth(k, line['en'], voice_for(d['id'], line['who']))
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
                src[name] = line['en']
                save_sources(a.out, src)
                made += 1
            if a.verify:
                entry = cache.setdefault(name, {})
                # The transcript is only evidence about the text it was heard
                # against: a re-recorded line has new audio, so the old
                # transcript is dropped rather than judged against it.
                if entry.get('text') != line['en'] or entry.get('sha') != V._sha(path):
                    entry.pop('heard', None)
                    entry['text'] = line['en']
                    entry['sha'] = V._sha(path)
                if 'heard' not in entry:
                    entry['heard'] = V.hear(path)
                    entry['src'] = 'single'
                    V._save_cache(cache_path, cache)
                # phon_close normalises both sides itself. Normalising the transcript
                # first ran the price/time rules twice, and "$9.30" reached them as
                # "$nine point three zero" - a notation the rules no longer recognise.
                ok, note = V.phon_close(line['en'], entry['heard'])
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
                if (ok and note and not note.startswith('recorded exception')
                        and V.allowance_reason(line['en'], entry['heard']) != 'notation'):
                    # Every sound tolerance is a row: a widening that only the
                    # console can see is a widening nobody reviews. A notation
                    # difference is not a tolerance - the normaliser carries that
                    # rule, so it must not reach the file as a row at all.
                    allowed.append((name, line['en'], entry['heard'], d.get('_unit')))
                if not ok:
                    fails.append((name, line['en'], entry['heard']))
                elif note:
                    print('  ALLOWED %-16s %s' % (name, note))
                if a.limit and made >= a.limit:
                    break
    write_allowances(allowed)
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
