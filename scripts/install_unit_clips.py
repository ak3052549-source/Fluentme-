#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Install one unit's recorded clips, write its manifest, build its drill, patch the app.

Five steps that were being done by hand and went wrong once: a clip drop copied
into public/wordaudio, the unit's manifest written from the bank, the drill built
from that manifest, and the two places the app records a drill's length and entry
times updated together. The hand version matched the unit key by substring and
overwrote A2U1's track with U1's, so this one anchors the key to the start of a
line and refuses if the block is not found exactly once.

A gloss clip speaks the headword alone: eight A1 glosses carry a parenthetical
disambiguator on the tile and the bracket never goes into the manifest.

Run: python3 scripts/install_unit_clips.py <UNIT> <clip-dir>
     e.g. python3 scripts/install_unit_clips.py U2 /downloads/a1u2
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = '/tmp/install_unit_build'


def words_of(unit):
    subprocess.run(['rm', '-rf', DATA], check=False)
    subprocess.run(['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', DATA,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    base = DATA + '/data' if os.path.exists(DATA + '/data/index.js') else DATA
    node = ("const {D,VOCAB}=require(process.argv[1]+'/index.js');"
            "const u=D.units.find(x=>x.id===process.argv[2]);"
            "const ws=(u.vocab_ids||[]).map(i=>VOCAB.find(x=>x.id===i)).filter(Boolean);"
            "console.log(JSON.stringify(ws.map(w=>({id:w.id,en:w.en,ar:w.ar,ex:w.ex_en}))));")
    r = subprocess.run(['node', '-e', node, base, unit], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        raise SystemExit('could not read the bank: ' + r.stderr)
    return json.loads(r.stdout)


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return 2
    unit, clipdir = sys.argv[1], sys.argv[2]
    ws = words_of(unit)
    man = {'unit': unit, 'word_clips': [], 'gloss_clips': [], 'sentence_clips': [], 'dialogues': []}
    for w in ws:
        n = w['id'].split('-')[1]
        for sp in ('slow', 'natural'):
            man['word_clips'].append({'file': 'public/wordaudio/%s-%s.mp3' % (w['id'], sp),
                                      'text': w['en'], 'voice': 'Charon', 'speed': sp})
        man['gloss_clips'].append({'file': 'public/wordaudio/%sG-%s-gloss.mp3' % (unit, n),
                                   'text': re.split(r'\s*\(', w['ar'])[0].strip(), 'voice': 'Orus'})
        man['sentence_clips'].append({'file': 'public/wordaudio/%sS-%s-sentence.mp3' % (unit, n),
                                      'text': w['ex'], 'voice': 'Charon'})
    outdir = os.path.join(ROOT, 'audio', unit.lower())
    os.makedirs(outdir, exist_ok=True)
    json.dump(man, open(os.path.join(outdir, 'manifest.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1)

    installed = 0
    for f in sorted(os.listdir(clipdir)):
        if f.endswith('.mp3'):
            shutil.copy(os.path.join(clipdir, f), os.path.join(ROOT, 'public/wordaudio', f))
            installed += 1

    # every clip the drill needs must exist before it is built
    missing = []
    for w in ws:
        n = w['id'].split('-')[1]
        for f in ('%s-natural.mp3' % w['id'], '%sG-%s-gloss.mp3' % (unit, n), '%sS-%s-sentence.mp3' % (unit, n)):
            if not os.path.exists(os.path.join(ROOT, 'public/wordaudio', f)):
                missing.append(f)
    if missing:
        print('installed %d clips, %d missing, drill not built:' % (installed, len(missing)))
        for f in missing[:10]:
            print('  ' + f)
        return 1

    r = subprocess.run(['python3', 'scripts/build_drill.py', unit, '--manifest'], cwd=ROOT,
                       capture_output=True, text=True)
    print(r.stdout.splitlines()[0] if r.stdout else r.stderr)
    if r.returncode != 0:
        return 1
    txt = r.stdout
    block = txt.split('-- src/data/drill.ts block --\n', 1)[1].strip('\n')
    block = '\n'.join([block.splitlines()[0].lstrip()] + block.splitlines()[1:])
    entry = json.loads(txt.split('-- manifest entry --\n', 1)[1].split('\n-- src/data')[0].strip())

    p = os.path.join(ROOT, 'src/data/drill.ts')
    s = open(p, encoding='utf-8').read()
    pat = re.compile(r'\n( +)%s: \{\n        duration: [0-9.]+,\n        entries: \[\n(?:            \{ i: \d+, id: "[^"]+", start: [0-9.]+ \},\n)+        \],\n    \},' % re.escape(unit))
    hits = pat.findall(s)
    if len(hits) != 1:
        print('refusing to patch: %d blocks matched %s' % (len(hits), unit))
        return 1
    # keep the indentation the block already had
    s = pat.sub(lambda m: '\n' + m.group(1) + block, s, count=1)
    open(p, 'w', encoding='utf-8').write(s)

    mp = os.path.join(ROOT, 'public/drill/manifest.json')
    m = json.load(open(mp, encoding='utf-8'))
    m['units'][unit] = entry
    json.dump(m, open(mp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('%s: %d entries, %.2f s, installed %d clips, manifest and drill.ts updated'
          % (unit, len(entry['entries']), entry['duration'], installed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
