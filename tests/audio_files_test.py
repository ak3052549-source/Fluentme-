#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every clip the app will ask for is on disk.

A clip URL is built at run time from an id, so a missing file is a 404 in the
browser and not a build error: the button plays nothing and nobody sees a failure
until a learner taps it. That is how the Arabic gloss clips would have gone
missing silently when the B2 engine turned out not to speak Arabic.

So this walks the units the app ships and asks the same question the app asks:
for every word, are `{id}-natural.mp3` and `{id}-slow.mp3` in public/wordaudio?
A missing file is a build failure here, for every unit, not a rule about glosses.

Run: python3 tests/audio_files_test.py
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = '/tmp/audio_files_build'
NODE_PATH = os.path.join(ROOT, 'node_modules')


def units_and_words():
    subprocess.run(['rm', '-rf', BUILD], check=False)
    subprocess.run(['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', BUILD,
                    '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
                    '--esModuleInterop'], cwd=ROOT, capture_output=True)
    base = BUILD + '/data' if os.path.exists(BUILD + '/data/indexAll.js') else BUILD
    # ALIAS is the app's own map from a dropped duplicate id to the one that was
    # kept: the clip for U8-7 is filed under U1-18. A test that ignored it would
    # report two missing files that the app never asks for.
    node = ("const m=require(process.argv[1]+'/indexAll.js');const D=m.D,ALIAS=m.ALIAS||{};"
            "console.log(JSON.stringify({alias:ALIAS,units:(D.units||[]).map(u=>({id:u.id,words:(u.vocab_ids||[])}))}));")
    r = subprocess.run(['node', '-e', node, base], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': NODE_PATH})
    if r.returncode != 0:
        raise SystemExit('could not read the bank: ' + r.stderr[-1200:])
    return json.loads(r.stdout)


def main():
    data = units_and_words()
    units = data['units']
    alias = data.get('alias', {})
    missing, checked = [], 0
    for u in units:
        for wid in u['words']:
            wid = alias.get(wid, wid)
            for speed in ('natural', 'slow'):
                rel = 'public/wordaudio/%s-%s.mp3' % (wid, speed)
                checked += 1
                if not os.path.exists(os.path.join(ROOT, rel)):
                    missing.append(rel)
    print('units: %d, aliases applied: %d, word clips checked: %d, missing: %d'
          % (len(units), len(alias), checked, len(missing)))
    if missing:
        for m in missing[:20]:
            print('  MISSING ' + m)
        print('FAIL: the app would ask for %d clip(s) that are not there' % len(missing))
        return 1
    print('PASS: every word clip the app can request exists')
    return 0


if __name__ == '__main__':
    sys.exit(main())
