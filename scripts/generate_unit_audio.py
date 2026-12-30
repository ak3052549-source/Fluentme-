#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate a unit's clips offline with Kokoro, in the app's format, with a ledger.

Engine: Kokoro 82M ONNX, Apache 2.0, local, no rate limit, so the whole level can
be regenerated whenever the text changes and a level is one voice.

The part that is not obvious: Kokoro phonemises from spelling and gets English
heteronyms wrong - `conduct` comes out as the noun. So the phonemes are not taken
from the spelling. CMUdict decides which pronunciation the card's part of speech
needs, the model's own phonemizer produces them from a phrase that forces that
part of speech ("a record" / "to record"), and the stress position the model
produced is checked against the dictionary's. A word missing from CMUdict fails
the build by name.

Slots: `natural` and `slow` are the headword from its phonemes, `sentence` is the
example read from text because a whole sentence has no heteronym problem the
dictionary could settle. `gloss` is Arabic, which this engine does not speak; it
is refused by name rather than skipped silently.

Verification is inside the build: every word clip is rendered again inside
"The word is X." and every sentence clip is transcribed, with a local recogniser,
and one mismatch fails the run.

Run (TTS venv):
  /downloads/tts-venv/bin/python scripts/generate_unit_audio.py B2U1 \
      --voice af_heart --out /downloads/b2audio --verify
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import wave

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import arpabet
import stress_gate
from phoneme_table import FORCE, nuclei, stress_pos, strip_article  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = '/tmp/gen_unit_build'
CMU = '/downloads/cmudict.dict'
MODEL = '/downloads/kokoro/kokoro-v1.0.onnx'
VOICES = '/downloads/kokoro/voices-v1.0.bin'
ASR_DIR = '/downloads/asr-models'


# The bank labels a word's part of speech in Arabic. The dictionary and the
# forcing phrase need the English name.
POS_MAP = {'اسم': 'noun', 'فعل': 'verb', 'صفة': 'adjective', 'ظرف': 'adverb',
           'حرف': 'preposition', 'عبارة': 'phrase', 'رقم': 'number'}


def english_pos(pos):
    p = (pos or '').strip()
    return POS_MAP.get(p, p.lower())


def bank_words(unit):
    # Every level's bank, not just the ones index.ts imports eagerly. A level's words arrive as a chunk
    # at runtime, so compiling index.ts alone holds A1 and whatever else is eager - and the run then
    # reports "0 clips for 0 words" and exits 0, which reads like success. indexAll.ts merges every bank
    # at import time and exists for exactly this: a check must not pass on A1 alone.
    entry = 'src/data/indexAll.ts' if os.path.exists(os.path.join(ROOT, 'src/data/indexAll.ts')) else 'src/data/index.ts'
    stem = 'indexAll' if entry.endswith('indexAll.ts') else 'index'
    subprocess.run(['rm', '-rf', DATA], check=False)
    subprocess.run(['npx', 'tsc', entry, '--ignoreConfig', '--outDir', DATA,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    # tsc puts the module beside its imports when there is no rootDir: DATA/<stem>.js or DATA/data/<stem>.js.
    base = DATA + '/data' if os.path.exists(os.path.join(DATA, 'data', stem + '.js')) else DATA
    if not os.path.exists(os.path.join(base, stem + '.js')):
        raise SystemExit('could not find %s.js under %s - the bank did not compile' % (stem, base))
    node = ("const {D,VOCAB}=require(process.argv[1]+'/%s.js');" % stem +
            "const u=D.units.find(x=>x.id===process.argv[2]);"
            "const ws=(u.vocab_ids||[]).map(i=>VOCAB.find(x=>x.id===i)).filter(Boolean);"
            "console.log(JSON.stringify(ws.map(w=>({id:w.id,en:w.en,ar:w.ar,ex:w.ex_en,pos:w.pos}))));")
    r = subprocess.run(['node', '-e', node, base, unit], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        raise SystemExit('could not read the bank: ' + r.stderr[-1500:])
    return json.loads(r.stdout)


def write_wav(path, samples, sr):
    import numpy as np
    a = np.clip(np.asarray(samples), -1, 1)
    pcm = (a * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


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


def keep_clip(ledger, name, key, dest):
    """Whether the clip on disk was made from today's inputs.

    A row without a key predates the resume record and cannot be tied to its
    inputs, so it is re-recorded rather than trusted.
    """
    row = ledger.get(name) or {}
    return row.get('key') == key and os.path.exists(os.path.join(dest, name))


def clip_key(*parts):
    """What a clip is made from, as one hash.

    The ledger keeps this beside every row so a later run can tell whether the
    clip on disk was made from today's inputs. Without it, resuming means either
    re-recording the unit or trusting a file nobody can tie to its source, and a
    run that outlasts the shell limit re-recorded the whole unit every time and
    left the manifest in slice order rather than card order.
    """
    blob = json.dumps([str(p) for p in parts], ensure_ascii=False)
    return hashlib.sha256(blob.encode('utf-8')).hexdigest()[:32]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('unit')
    ap.add_argument('--dry-run', action='store_true', help='check the word list and the stress gate, synthesise nothing')
    ap.add_argument('--plant-stress', help='give this word the dictionary phonemes of its other part of speech, to prove the gate red')
    ap.add_argument('--voice', default='af_heart')
    ap.add_argument('--out', default='/downloads/b2audio')
    ap.add_argument('--slots', default='natural,slow,sentence')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--resume', action='store_true',
                    help='keep every clip whose recorded inputs still match, so a run '
                         'that was cut short can finish instead of re-recording the unit')
    ap.add_argument('--skip', type=int, default=0)
    ap.add_argument('--verify', action='store_true')
    ap.add_argument('--speed', type=float, default=1.0)
    ap.add_argument('--slow', type=float, default=0.78)
    a = ap.parse_args()
    # The app's unit id is upper case (B2U9) and the data files and installed audio
    # directories are lower case (b2u9). Either form is accepted here so a run can
    # be named the way the level names a unit and still find its own cards.
    app_unit = a.unit.upper()
    a.unit = app_unit
    file_unit = app_unit.lower()

    slots = [s.strip() for s in a.slots.split(',') if s.strip()]
    if 'gloss' in slots:
        raise SystemExit('gloss clips are Arabic and this engine does not speak it; '
                         'drop the slot, or add an Arabic engine and a slot for it')
    for s in slots:
        if s not in ('natural', 'slow', 'sentence'):
            raise SystemExit('unknown slot %r' % s)

    d = arpabet.load(CMU)
    from kokoro_onnx import Kokoro
    k = Kokoro(MODEL, VOICES)
    phon = lambda t: k.tokenizer.phonemize(t, 'en-us')
    carrier_phon = phon('the word is')

    all_words = bank_words(a.unit)
    # A short, project-owned list of words whose dictionary IPA the model
    # mispronounces, with the phonemes written by hand and verified by the
    # recogniser like every other clip. It is a last resort: the card keeps its
    # spelling, and the entry says why it exists.
    exceptions = {}
    exc_path = os.path.join(ROOT, 'audio/phoneme-exceptions.tsv')
    if os.path.exists(exc_path):
        for line in open(exc_path, encoding='utf-8').read().splitlines()[1:]:
            if line.strip():
                w, ph = line.split('\t')[:2]
                exceptions[w] = ph

    words = all_words
    if a.skip or a.limit:
        words = words[a.skip:(a.skip + a.limit) if a.limit else None]
    dest = os.path.join(a.out, a.unit)
    os.makedirs(dest, exist_ok=True)
    # The ledger is append-only: it is read back whatever slice of the unit this
    # run covers, because a clip recorded by an earlier run is still on disk and
    # still needs its row. The manifest is rebuilt on a full run, so its clip
    # lists cannot accumulate duplicates. A partial run (--limit or --skip) merges
    # into the manifest it finds: before this, --limit rewrote the whole manifest
    # from the slice it touched, so a unit's build manifest could end up claiming
    # one sentence and no words while the clips sat beside it.
    ledger_path = os.path.join(dest, 'installed-sha256.json')
    ledger = json.load(open(ledger_path, encoding='utf-8')) if os.path.exists(ledger_path) else {}
    man_path = os.path.join(dest, 'manifest.json')
    if (a.skip or a.limit) and os.path.exists(man_path):
        man = json.load(open(man_path, encoding='utf-8'))
    else:
        man = {'unit': a.unit, 'word_clips': [], 'gloss_clips': [], 'sentence_clips': [],
               'dialogues': [], 'engine': 'kokoro', 'voice': a.voice, 'slots': slots}
    failures, made, kept, notes = [], 0, 0, []

    def put(bucket, entry):
        """Upsert a manifest entry: a re-recorded clip must carry its current
        text, or the manifest describes the words that used to be in the file."""
        for i, c in enumerate(bucket):
            if c['file'] == entry['file']:
                bucket[i] = entry
                return
        bucket.append(entry)

    def save_ledger():
        """Write the ledger after every clip.

        It used to be written once at the end, so a run that was interrupted or
        split in halves left clips on disk with no record of them, and the only
        way back was to prove the engine deterministic and rebuild it by hand.
        A row lands as its clip does, so a short ledger is always a true one.
        """
        tmp = os.path.join(dest, 'installed-sha256.json.tmp')
        json.dump(ledger, open(tmp, 'w', encoding='utf-8'), indent=1, sort_keys=True)
        os.replace(tmp, os.path.join(dest, 'installed-sha256.json'))

    def save_manifest():
        tmp = os.path.join(dest, 'manifest.json.tmp')
        json.dump(man, open(tmp, 'w', encoding='utf-8'), indent=4, ensure_ascii=False)
        os.replace(tmp, os.path.join(dest, 'manifest.json'))

    # The manifest describes what the unit should have and needs no audio to be
    # true, so it is written before the first clip.
    save_manifest()

    for w in words:
        n = w['id'].split('-')[1]
        pos = english_pos(w['pos'])
        multiword = ' ' in w['en'].strip()
        if w['en'] in exceptions:
            word_phon = exceptions[w['en']]
            entry, note = None, 'exception list: hand-written phonemes, verified by the recogniser'
            multiword = False
            hyphenated = False
        hyphenated = (not multiword) and '-' in w['en'].strip()
        if w['en'] in exceptions:
            pass
        elif hyphenated:
            # A compound written with a hyphen (semi-final) has no CMUdict entry
            # under that spelling, though each part does. The model phonemises the
            # whole word from the part-of-speech phrase, and the dictionary vouches
            # for the parts, which is the same arrangement a phrasal verb gets.
            missing_parts = [x for x in re.split(r'-', w['en'].strip()) if x and x not in d]
            if missing_parts:
                failures.append('%s (%s): part(s) not in CMUdict: %s'
                                % (w['en'], w['id'], ', '.join(missing_parts)))
                continue
            # The dictionary is the better source when it has the compound written
            # without the hyphen: it spells out each vowel. Left to the model,
            # "semi-final" came out 'sˈɛmaɪfˈaɪnəl' - sem-eye-final - and the
            # recogniser heard the real word instead, which is how it was caught.
            joined = w['en'].replace('-', '')
            entry, note = arpabet.by_pos(d, joined, pos)
            if entry is not None:
                word_phon = arpabet.to_ipa(entry)
                note = 'hyphenated compound: phonemes from CMUdict %r' % joined
            else:
                phrase = FORCE.get(pos, '%s') % w['en']
                word_phon = strip_article(phon(phrase), w['en'])
                note = 'hyphenated compound: model phonemes, dictionary checks the parts'
        elif multiword:
            # A phrasal verb has no dictionary entry, and "a pull out" forces the
            # wrong sense. The model phonemises the phrase "to pull out" itself and
            # the leading "to" is dropped, which keeps its own two-stress pattern.
            # The dictionary only vouches for the parts.
            missing_parts = [x for x in w['en'].split() if x not in d]
            if missing_parts:
                failures.append('%s (%s): part(s) not in CMUdict: %s'
                                % (w['en'], w['id'], ', '.join(missing_parts)))
                continue
            full = phon('to ' + w['en'])
            parts = full.split()
            word_phon = ' '.join(parts[1:]) if parts and parts[0] in ('tə', 'tʊ', 'tu', 'tuː') else full
            entry, note = None, 'phrasal: model phonemes, dictionary checks the parts'
        else:
            entry, note = arpabet.by_pos(d, w['en'], pos)
            if entry is None:
                # A closed compound ("noticeboard") has no entry of its own, but
                # both halves do. The model phonemises the whole word and the
                # dictionary vouches for the parts, which is the same arrangement
                # a hyphenated compound gets. The card keeps its spelling.
                parts = [(w['en'][:i], w['en'][i:]) for i in range(3, len(w['en']) - 2)]
                split = next(((x, y) for x, y in parts if x in d and y in d), None)
                if split is None:
                    failures.append('%s (%s): not in CMUdict, and not two dictionary words'
                                    % (w['en'], w['id']))
                    continue
                word_phon = strip_article(phon(FORCE.get(pos, '%s') % w['en']), w['en'])
                note = 'closed compound: model phonemes, dictionary checks the parts (%s + %s)' % split
            phrase = FORCE.get(pos, '%s') % w['en']
            word_phon = strip_article(phon(phrase), w['en'])
            if a.plant_stress and w['en'] == a.plant_stress:
                rival = [e for e in arpabet.variants(d, w['en'])
                         if arpabet.stress_of(e) != arpabet.stress_of(entry)]
                if rival:
                    word_phon = arpabet.to_ipa(rival[0])
            # Stress is checked here, before a clip exists, because this is where
            # it is knowable. The recogniser check is stress-insensitive on
            # purpose: it answers "are these the right sounds", and it cannot tell
            # `object` the noun from `object` the verb. See scripts/stress_gate.py.
            bad = stress_gate.verdict(w['en'], pos, word_phon, d)
            if bad:
                failures.append('%s [%s]' % (bad, w['id']))
                continue
            # The model is non-rhotic on a word-final stressed ER: "infer" came out
            # ɪnfˈɜː and read back as "in fur". The dictionary says the word ends in
            # ER, so the r is restored.
            if entry is not None and entry.split()[-1] == 'ER1' and word_phon.endswith('ɜː'):
                word_phon += 'ɹ'
        if a.dry_run:
            notes.append('%s: %s' % (w['en'], note))
            continue
        notes.append('%s: %s' % (w['en'], note))
        for slot in slots:
            if slot == 'sentence':
                text = w['ex']
                if not text:
                    continue
                name = '%sS-%s-sentence.mp3' % (a.unit, n)
                entry_man = {'file': 'public/wordaudio/' + name, 'text': text, 'voice': a.voice}
                key = clip_key(a.voice, slot, text)
            else:
                name = '%s-%s.mp3' % (w['id'], slot)
                entry_man = {'file': 'public/wordaudio/' + name, 'text': w['en'],
                             'voice': a.voice, 'speed': slot, 'phonemes': word_phon}
                key = clip_key(a.voice, slot, word_phon, w['en'],
                               a.speed if slot == 'natural' else a.slow)
            bucket = man['sentence_clips'] if slot == 'sentence' else man['word_clips']
            if a.resume and keep_clip(ledger, name, key, dest):
                # Same inputs, same file: keep it, and still describe it, so a
                # resumed unit has a complete manifest in card order.
                put(bucket, entry_man)
                save_manifest()
                kept += 1
                continue
            if slot == 'sentence':
                samples, sr = k.create(text, voice=a.voice, speed=a.speed, lang='en-us')
            else:
                samples, sr = k.create(word_phon, voice=a.voice, lang='en-us',
                                       speed=a.speed if slot == 'natural' else a.slow,
                                       is_phonemes=True)
            wav = os.path.join(dest, name.replace('.mp3', '.wav'))
            write_wav(wav, samples, sr)
            to_mp3(wav, os.path.join(dest, name))
            os.remove(wav)
            put(bucket, entry_man)
            ledger[name] = {'sha256': sha256(os.path.join(dest, name)),
                            'bytes': os.path.getsize(os.path.join(dest, name)),
                            'text': entry_man['text'], 'slot': slot, 'key': key}
            save_ledger()
            save_manifest()
            made += 1
        # the carrier the verifier reads, from the same phonemes
        carrier = w['id'] + '.carrier.wav'
        carrier_key = clip_key(a.voice, 'carrier', word_phon)
        if not (a.resume and keep_clip(ledger, carrier, carrier_key, dest)):
            cs, csr = k.create(carrier_phon + ' ' + word_phon, voice=a.voice, speed=a.speed,
                               lang='en-us', is_phonemes=True)
            write_wav(os.path.join(dest, carrier), cs, csr)
            ledger[carrier] = {'sha256': 'carrier', 'bytes': 0,
                               'text': 'the word is ' + w['en'], 'slot': 'carrier',
                               'key': carrier_key}
            save_ledger()

    save_manifest()
    print('%s: %d clips for %d words, slots %s, voice %s%s'
          % (a.unit, made, len(words), ','.join(slots), a.voice,
             '' if not a.resume else ', %d kept from the ledger' % kept))
    # Reconcile: every clip the unit should have needs a row, and every row needs
    # a file. A row without a file is a lie in the record; a file without a row is
    # a clip nobody verified.
    expected = set()
    for w in all_words:
        n = w['id'].split('-')[1]
        expected.add(w['id'] + '.carrier.wav')
        for slot in slots:
            expected.add(('%sS-%s-sentence.mp3' % (a.unit, n)) if slot == 'sentence'
                         else ('%s-%s.mp3' % (w['id'], slot)))
    rows = set(ledger)
    no_row = sorted(expected - rows)
    no_file = sorted(n for n in rows if not os.path.exists(os.path.join(dest, n)))
    complete = not (a.skip or a.limit)
    print('%s: ledger %d rows, %d clip(s) still without a row, %d row(s) without a file%s'
          % (a.unit, len(rows), len(no_row), len(no_file),
             '' if complete else ' (partial run: the ledger is short but true)'))
    # A full run stamps the inputs the audio was made from, so a later edit to a
    # card or a script line fails `audio_inputs_test` by unit name until the clips
    # are rebuilt. This is the structural half of the U34 near miss: a rebuild
    # that keeps a slice of clips as "already made" cannot leave the unit looking
    # verified against words it no longer teaches.
    # A kept clip's manifest entry can be older than the card it speaks: the run
    # that recorded it wrote the text of that day, and a later edit - a full stop,
    # a corrected word - never reached this file. So every entry's text is taken
    # from today's cards before the manifest is written anywhere. Without this, a
    # partial run copied a stale manifest over a correct installed one and the
    # drift showed up as a unit whose manifest described words it no longer taught.
    by_id = {w['id']: w for w in all_words}
    for bucket, field in (('word_clips', 'en'), ('sentence_clips', 'ex')):
        for entry in man.get(bucket) or []:
            mm = re.search(r'/([A-Z0-9]+?)S?-(\d+)-', entry.get('file') or '')
            if not mm:
                continue
            card = by_id.get('%s-%s' % (mm.group(1), mm.group(2)))
            if card and card.get(field):
                entry['text'] = card[field]
    save_manifest()

    # The installed copy is written from here, not by hand.
    #
    # It used to be a manual step: copy the clips into public/wordaudio, copy the
    # manifest and the ledger into audio/<unit>, stamp the key. Every time that
    # step was done by hand something went wrong - a partial run's manifest
    # overwrote a whole one, a unit's ledger described clips it no longer had -
    # and the gate could not see any of it because the files it checks were the
    # ones being written by the wrong party.
    #
    # The ledger is only copied back when every row it holds names a clip that is
    # installed with the same hash. A build directory can hold clips that were
    # never installed, and a ledger describing those would be a claim about files
    # the app does not have.
    installed_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                                 'audio', file_unit)
    if os.path.isdir(installed_dir):
        public = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                              'public', 'wordaudio')
        # Install the clips this build directory holds before comparing: the run
        # that recorded them is the run that should put them where the app reads
        # them, or the ledger and the installed audio drift apart again.
        import shutil
        for name, row in ledger.items():
            # Only the clips the app plays. The carrier wavs are verification
            # intermediates and the ledger marks them as such.
            if not name.endswith('.mp3') or row.get('sha256') == 'carrier':
                continue
            src_clip = os.path.join(dest, name)
            if os.path.exists(src_clip):
                shutil.copyfile(src_clip, os.path.join(public, name))
        mismatched = []
        for name, row in ledger.items():
            want = row.get('sha256')
            if not want or want == 'carrier':
                continue
            path = os.path.join(public, name)
            if not os.path.exists(path) or sha256(path) != want:
                mismatched.append(name)
        if mismatched:
            print('%s: %d clip(s) in the ledger are not installed with that hash, so the '
                  'installed manifest and ledger were left alone: %s'
                  % (a.unit, len(mismatched), ', '.join(sorted(mismatched)[:3])))
        else:
            for name in ('manifest.json', 'installed-sha256.json'):
                src = os.path.join(dest, name)
                if os.path.exists(src):
                    shutil.copyfile(src, os.path.join(installed_dir, name))
            import unit_audio_key
            unit_audio_key.stamp(file_unit, installed_dir)
            print('%s: installed manifest and ledger written to audio/%s'
                  % (a.unit, file_unit))
    if complete and not no_row and not no_file:
        import unit_audio_key
        # The clip names and the app's unit id are upper case (B2U9); the data
        # files and the installed audio directories are lower case (b2u9). The
        # key is computed from the data files, so it needs the lower-case name,
        # and the installed copy needs stamping as well or the gate keeps failing
        # against a key this run just wrote into the build directory.
        unit_audio_key.stamp(file_unit, dest)
        installed = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                                 'audio', file_unit)
        if os.path.isdir(installed):
            unit_audio_key.stamp(file_unit, installed)
    if no_file:
        print('FAIL: %d row(s) name a clip that is not there: %s'
              % (len(no_file), ', '.join(no_file[:5])))
        return 1
    if complete and no_row:
        print('FAIL: %d clip(s) have no ledger row: %s' % (len(no_row), ', '.join(no_row[:5])))
        return 1
    json.dump(notes, open(os.path.join(dest, 'phoneme-notes.json'), 'w'), ensure_ascii=False, indent=1)
    if failures:
        print('FAIL: %d words could not be generated' % len(failures))
        for f in failures[:20]:
            print('  ' + f)
        return 1
    if a.verify:
        from verify_unit_audio import verify
        rc = verify(dest, quiet=True)
        if rc != 0:
            return rc
    return 0


if __name__ == '__main__':
    sys.exit(main())
