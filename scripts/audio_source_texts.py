#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""What each clip should say, from the authored cards - not from the ledger.

The ledger beside each unit (audio/<unit>/installed-sha256.json) records, per clip,
the text it was generated from. It is not authoritative for that text: C2U6S-1's row
held the right sha256 beside the wrong sentence, so every instrument that read the
ledger to decide what a clip should say compared the audio with a sentence the app
does not use. The authored cards under src/data are what a learner sees.

This builds one map from the cards: word clips say the card's word, sentence clips say
the card's example. Clip names follow the generator - <ID>-natural/slow.mp3 for a word
and <UNIT>S-<number>-sentence.mp3 for a sentence, where the number is the card id's
suffix (generate_unit_audio: n = w['id'].split('-')[1]).

  python3 scripts/audio_source_texts.py            # write docs/audio-source-texts.json
  python3 scripts/audio_source_texts.py --repair   # and correct the ledgers' text fields

--repair changes only the `text` field of a row whose sha256 already matches the file on
disk. A row whose file does not match its recorded sha is left alone and listed: that is
a stale recording, not a stale record, and it needs re-recording rather than a rewrite.
"""
import argparse, io, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'docs', 'audio-source-texts.json')
DATA = '/tmp/audio_source_build'


def bank():
    entry = 'src/data/indexAll.ts'
    subprocess.run(['rm', '-rf', DATA], check=False)
    subprocess.run(['npx', 'tsc', entry, '--ignoreConfig', '--outDir', DATA, '--module', 'commonjs',
                    '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
                   cwd=ROOT, capture_output=True)
    base = DATA + '/data' if os.path.exists(os.path.join(DATA, 'data', 'indexAll.js')) else DATA
    node = ("const {D,VOCAB}=require(process.argv[1]+'/indexAll.js');"
            "const out={};"
            "for (const u of D.units){const ws=(u.vocab_ids||[]).map(i=>VOCAB.find(x=>x.id===i)).filter(Boolean);"
            "out[u.id]=ws.map(w=>({id:w.id,en:w.en,ex:w.ex_en||''}));}"
            "console.log(JSON.stringify(out));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        raise SystemExit('could not read the cards: ' + r.stderr[-1500:])
    return json.loads(r.stdout)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repair', action='store_true')
    a = ap.parse_args()
    cards = bank()
    texts = {}
    for unit, words in cards.items():
        m = {}
        for w in words:
            num = w['id'].split('-')[1]
            m['%s-natural.mp3' % w['id']] = w['en']
            m['%s-slow.mp3' % w['id']] = w['en']
            if w['ex']:
                m['%sS-%s-sentence.mp3' % (unit, num)] = w['ex']
        texts[unit] = m
    # Dialogue clips are not card sentences: each line belongs to a dialogue, and the clip is named
    # <dialogue>-<line number>-<speaker>.mp3. They are read from the dialogue loader the recorder itself
    # uses, so the expected text comes from the same place the recording did.
    try:
        sys.path.insert(0, os.path.join(ROOT, 'scripts'))
        import generate_dialogue_audio as G
        dlg = {}
        for d in G.dialogues([]):
            for i, line in enumerate(d['lines'], 1):
                if line.get('en'):
                    dlg['%s-%02d-%s.mp3' % (d['id'], i, line['who'])] = line['en']
        texts['_dialogues'] = dlg
    except Exception as exc:
        print('dialogue texts not read (%s) - dialogue clips stay measured against the ledger' % exc)
    with io.open(OUT, 'w', encoding='utf-8') as fh:
        json.dump(texts, fh, ensure_ascii=False, indent=0, sort_keys=True)
    print('wrote %s: %d units, %d clips' % (os.path.relpath(OUT, ROOT), len(texts),
                                            sum(len(v) for v in texts.values())))
    if not a.repair:
        return 0
    stale = missing = bad_sha = 0
    for unit, m in sorted(texts.items()):
        p = os.path.join(ROOT, 'audio', unit.lower(), 'installed-sha256.json')
        if not os.path.exists(p):
            continue
        led = json.load(io.open(p, encoding='utf-8'))
        changed = []
        for name, row in led.items():
            want = m.get(name) or (texts.get('_dialogues') or {}).get(name)
            if want is None:
                missing += 1
                continue
            if row.get('text') == want:
                continue
            f = os.path.join(ROOT, 'public', 'wordaudio', name)
            if not os.path.exists(f):
                bad_sha += 1
                continue
            import hashlib
            h = hashlib.sha256()
            with open(f, 'rb') as fh:
                for chunk in iter(lambda: fh.read(1 << 20), b''):
                    h.update(chunk)
            if h.hexdigest() != row.get('sha256'):
                # The file is not the one the row describes: a stale recording, not a stale record.
                bad_sha += 1
                print('  %s %s: file does not match its recorded sha - left alone' % (unit, name))
                continue
            row['text'] = want
            stale += 1
            changed.append(name)
        if changed:
            with io.open(p, 'w', encoding='utf-8') as fh:
                json.dump(led, fh, indent=4, ensure_ascii=False, sort_keys=True)
                fh.write('\n')
            print('%s: repaired %d text field(s): %s' % (unit, len(changed), ', '.join(changed[:6])))
    print('stale text fields repaired: %d; clips with no card text: %d; rows whose file does not match '
          'their sha: %d' % (stale, missing, bad_sha))
    return 0


if __name__ == '__main__':
    sys.exit(main())
