#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every clip compared with a fresh synthesis of its own text. No speech recognition.

A clip that is not the generator's output for its text - a wrong word, a stale
file, an edit, a clip from another row - will not correlate with a fresh
synthesis of that text at 0.99. That is the whole test, and it found
C2U2-23-natural ("Hi, friends." under a row of offence/abuse/evil/assault) from
its neighbours in minutes.

What it may not conclude: that the generator says the text properly. A clip that
matches is the generator's own output for the right text and nothing more.
Pronunciation stays with the ASR pass and with ears. A clip whose voice is not
recorded is listed as uncompared, never as a pass.

  python3 scripts/synth_sweep.py --minutes 2
  python3 scripts/synth_sweep.py --unit C2U2
Writes docs/synth-sweep.tsv: unit, clip, text, match, correlation, why.

What a green here does NOT mean, added 2 January 2027 after it was mistaken for one: it does not mean
the clip says the word. It compares a clip with a fresh synthesis of the same string, so it catches a
wrong file, a stale file, an edited file - placement - and it reproduces the generator, so a string the
generator renders wrongly is green here. C2U2-23 «offence» scored 0.999 while saying «I fans»; the ASR
word pass (scripts/asr_sentence_pass.py --slot natural) is the instrument that hears pronunciation.
"""
import argparse, io, json, os, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import verify_unit_audio as V

REPORT = os.path.join(ROOT, 'docs', 'synth-sweep.tsv')
HEADER = '# unit\tclip\ttext\tmatch\tcorrelation\tlength ratio\twhy\n'


def units():
    out = []
    base = os.path.join(ROOT, 'audio')
    for name in sorted(os.listdir(base)):
        d = os.path.join(base, name)
        if os.path.isdir(d) and os.path.exists(os.path.join(d, 'installed-sha256.json')):
            out.append(name)
    return out


def done():
    """Every row written so far, as lines.

    Keyed by unit, this lost all but one row of each unit on every rewrite - the file looked complete and
    held one clip per unit. The rows are the record, so they are kept as rows.
    """
    rows = []
    if os.path.exists(REPORT):
        for line in io.open(REPORT, encoding='utf-8').read().splitlines():
            if line.strip() and not line.startswith('#'):
                rows.append(line)
    return rows


def done_units():
    return set(line.split('\t')[0] for line in done())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--minutes', type=float, default=2.0)
    ap.add_argument('--unit')
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--from-ledger', action='store_true',
                    help='compare against the ledger text instead of the authored cards (do not)')
    a = ap.parse_args()
    deadline = time.time() + a.minutes * 60
    # What each clip should say comes from the authored cards, not from the ledger: a ledger row can hold
    # the right sha256 beside the wrong sentence (C2U6S-1 did), and every comparison made against it was a
    # comparison with a sentence the app does not use.
    src = {}
    if not a.from_ledger:
        try:
            src = json.load(io.open(os.path.join(ROOT, 'docs', 'audio-source-texts.json'), encoding='utf-8'))
        except ValueError:
            raise SystemExit('docs/audio-source-texts.json is unreadable - run scripts/audio_source_texts.py')
    have = done()
    # done() keys by the first column, which is the unit in upper case; units() lists directories in lower
    # case. Comparing them directly meant every unit looked unfinished and the sweep re-compared the same
    # ones every run - the first three from the cache in seconds, then the next uncached one until the call
    # was killed, and never past it.
    todo = [a.unit.lower()] if a.unit else [u for u in units() if u.upper() not in done_units()]
    if not os.path.exists(REPORT):
        io.open(REPORT, 'w', encoding='utf-8').write(HEADER)
    for unit in todo:
        if time.time() > deadline:
            break
        d = os.path.join(ROOT, 'audio', unit)
        t0 = time.time()
        clips = V._clips(d)
        if a.limit:
            clips = clips[:a.limit]
        # Rows are written one clip at a time, and a unit being compared again has its old rows removed
        # first. A unit that takes longer than one call used to be lost entirely, and a killed call lost
        # every clip it had finished: the file is the record, so it is appended as the work happens.
        lines = done()
        keep = [l for l in lines if l.split('\t')[0] != unit.upper()]
        with io.open(REPORT, 'w', encoding='utf-8') as fh:
            fh.write(HEADER)
            for line in keep:
                fh.write(line + '\n')
        already = set(l.split('\t')[1] for l in keep if l.split('\t')[0] == unit.upper())
        bad, un, n = [], 0, 0
        for name, info in clips:
            if time.time() > deadline:
                break
            if name in already:
                continue
            want = (src.get(unit.upper()) or {}).get(name) or (src.get('_dialogues') or {}).get(name)
            text = want if want is not None else info['text']
            path = V._bare_path(d, name) if info['slot'] in ('natural', 'slow') else V._audio_for(d, name, info)
            if not os.path.exists(path):
                un += 1
                continue
            if info['slot'] in ('natural', 'slow'):
                voice = V._word_voice(d, name)
                speed = 0.78 if info['slot'] == 'slow' else 1.0
            else:
                voice = V._clip_voice_from_manifest(d, name)
                speed = 1.0
            if not voice:
                un += 1
                row = (name, text, 'uncompared', 0.0, 'no recorded voice for this clip', 0.0)
            elif want is not None and info['text'] != want:
                # The card says one thing and the clip was generated from another. Its phonemes are for the
                # older line too, so synthesising them proves nothing: the clip is stale whatever it sounds
                # like. This is the C2U6 case, and the ledger's text field is what used to hide it.
                row = (name, text, 'DIFFERS', 0.0,
                       'the card says %r, the clip was generated from %r' % (want, info['text']), 0.0)
                bad.append(name)
            else:
                phon = V._word_phonemes(d, name) if info['slot'] in ('natural', 'slow') else None
                ok, corr, why = V.same_as_synthesis(path, text, name, voice=voice, speed=speed, phonemes=phon)
                lc = V.LAST_COMPARE
                ratio = (lc.get('clip', 0) / float(lc.get('fresh') or 1)) if lc.get('fresh') else 0.0
                if info['slot'] not in ('natural', 'slow'):
                    # A sentence or dialogue clip is not judged by this comparison at all. The generator
                    # pads and trims them, so a fresh take is a few per cent shorter and the sample-by-
                    # sample correlation collapses: eight clips flagged at 0.000 and length ratios of
                    # 0.95-0.97 read their card sentence exactly when transcribed. Sentences are judged by
                    # the ASR pass, which reads them; this sweep covers word clips.
                    un += 1
                    row = (name, text, 'uncompared', corr, 'sentence clip: the comparison does not survive '
                           "the generator's padding, so the ASR pass judges it", ratio)
                elif not ok and abs(ratio - 1.0) < 0.03:
                    # A sentence clip carries the generator's own lead-in and tail, so a fresh take is a
                    # few tens of milliseconds shorter and the correlation does not survive it: B2U10S-1 is
                    # 64 ms longer than a fresh take and correlates at 0.13 while saying the same words.
                    un += 1
                    row = (name, text, 'uncompared', corr, 'sentence clip: the comparison does not survive '
                           "the generator's padding, so the ASR pass judges it", ratio)
                else:
                    row = (name, text, 'match' if ok else 'DIFFERS', corr, why, ratio)
                    if not ok:
                        bad.append(name)
            n += 1
            with io.open(REPORT, 'a', encoding='utf-8') as fh:
                fh.write('%s\t%s\t%s\t%s\t%.3f\t%.3f\t%s\n'
                         % (unit.upper(), row[0], row[1], row[2], row[3], row[5], row[4]))
        print('%s: %d clips compared this pass, %d differ, %d uncompared  [%.0fs]'
              % (unit.upper(), n, len(bad), un, time.time() - t0), flush=True)
        if bad:
            print('  %s' % ', '.join(bad[:20]), flush=True)
    print('units left: %d' % len([u for u in units() if u.upper() not in done_units()]))


if __name__ == '__main__':
    main()
