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
    outdir = os.path.join(ROOT, 'audio', unit.lower())
    os.makedirs(outdir, exist_ok=True)
    # The generator keeps its manifest and ledger beside the clips it made. They
    # are the record of what was recorded, so they are carried into the repo
    # rather than rebuilt from the card list by a second writer.
    for name in ('manifest.json', 'installed-sha256.json', 'phoneme-notes.json'):
        src = os.path.join(clipdir, name)
        if os.path.exists(src):
            shutil.copy(src, os.path.join(outdir, name))
    man_path = os.path.join(outdir, 'manifest.json')
    man = None
    if os.path.exists(man_path):
        try:
            man = json.load(open(man_path, encoding='utf-8'))
        except Exception:
            man = None
    if man is not None:
        # Any manifest that exists was written by the generator that made the
        # clips, with the clip text and the voice that recorded them. Building it
        # again here would replace that with the old engine's names and invent
        # gloss clips for a level whose gloss is text. So an existing manifest is
        # kept, whatever engine it names: this script copies clips and builds the
        # drill, and it does not decide what a unit's audio is.
        print('%s: keeping the existing manifest (%s)' % (unit, man.get('engine') or 'no engine field'))
    else:
        import make_clip_manifest
        man, _flagged = make_clip_manifest.build_manifest(unit)
        json.dump(man, open(man_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    installed = 0
    for f in sorted(os.listdir(clipdir)):
        if f.endswith('.mp3'):
            shutil.copy(os.path.join(clipdir, f), os.path.join(ROOT, 'public/wordaudio', f))
            installed += 1

    # every clip the drill needs must exist before it is built
    missing = [c['file'].split('/')[-1]
               for key in ('word_clips', 'gloss_clips', 'sentence_clips')
               for c in (man.get(key) or [])
               if not os.path.exists(os.path.join(ROOT, c['file']))]
    if missing:
        print('installed %d clips, %d missing, drill not built:' % (installed, len(missing)))
        for f in missing[:10]:
            print('  ' + f)
        return 1

    # One writer for the track and for the two files that describe it: build_drill
    # --write updates public/drill/manifest.json and the DRILL block in
    # src/data/drill.ts from the same measurement, and adds the block when the
    # unit is new. Patching drill.ts here as well meant two writers and a refusal
    # the first time a unit did not already have a block.
    r = subprocess.run(['python3', 'scripts/build_drill.py', unit, '--manifest', '--write'],
                       cwd=ROOT, capture_output=True, text=True)
    print(r.stdout.splitlines()[0] if r.stdout else r.stderr)
    if r.returncode != 0:
        return 1
    entry = json.loads(r.stdout.split('-- manifest entry --\n', 1)[1].split('\n-- src/data')[0].strip())
    print('%s: %d entries, %.2f s, installed %d clips, manifest and drill.ts updated'
          % (unit, len(entry['entries']), entry['duration'], installed))
    return 0


if __name__ == '__main__':
    sys.exit(main())
