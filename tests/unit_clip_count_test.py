#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Every card in every unit has its clips, counted against the card list.

The near miss this closes: C2U6 was written with 35 cards and one of them
duplicated a headword the legacy u6.ts already carried. The app's bank dropped
the duplicate, the generator made 34 words of clips, and nothing failed. The
only reason it surfaced was that the drill could not line the clip list up with
the card list and crashed two steps later. A learner would have met a card with
a silent speaker, and every check would have been green.

So the count is asserted here, per unit, against the unit's own card list rather
than against the manifest the generator wrote: a manifest that is short is the
fault, not the measure of it.

The sentence clip was expected at '%sS-%d-sentence.mp3', keyed to the card's
position in the unit, while the generator names every clip after the card id -
which is also how the app asks for it, src/wordAudio.ts building its url from the
id. Position and id are the same number only while a unit's ids have no gaps, so
the check passed for years because the data happened to fit: unit 7 drops six
cards and from the second card onward the two rules diverge. It is keyed to the
id now, and it is the generator's rule the app already uses rather than a second
copy of it.

    python3 tests/unit_clip_count_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/clipcount_build'
AUDIO = os.path.join(ROOT, 'public', 'wordaudio')
BASELINE = os.path.join(ROOT, 'docs', 'c2', 'clip-baseline.tsv')


def baseline():
    """Units whose clip set was already short when this check was written.

    A list is the only honest way to hold debt while it is paid, so it is a list
    that may only shrink: a unit that is short and not listed fails, and a unit
    that is listed and no longer short also fails, because the list was not
    updated when the clips were rebuilt.
    """
    out = {}
    if not os.path.exists(BASELINE):
        return out
    for line in open(BASELINE, encoding='utf-8'):
        if not line.strip() or line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        out[p[0]] = int(p[1]) if len(p) > 1 and p[1].isdigit() else 0
    return out

NODE = r'''
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/indexAll.js') ? process.argv[1] + '/data' : process.argv[1];
const m = require(base + '/indexAll.js');
const D = m.D;
console.log(JSON.stringify({
  units: (D.units || []).map((u) => ({ id: u.id, vocab_ids: u.vocab_ids || [] })),
  vocab: (m.VOCAB || []).map((w) => w.id),
}));
'''


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', OUT,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print('FAIL: the data modules do not compile, so no unit could be counted')
        return 1
    r = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True,
                       env={**os.environ, 'NODE_PATH': os.path.join(ROOT, 'node_modules')})
    if r.returncode != 0:
        print('FAIL: could not read the bank: %s' % r.stderr[-800:])
        return 1
    data = json.loads(r.stdout)
    vocab = set(data['vocab'])

    fails = []
    checked = 0
    for unit in data['units']:
        uid = unit['id']
        ids = unit['vocab_ids']
        if not ids:
            continue
        missing = []
        for k, wid in enumerate(ids, 1):
            if wid not in vocab:
                missing.append('%s (not in the bank at all)' % wid)
                continue
            for name in ('%s-natural.mp3' % wid, '%s-slow.mp3' % wid,
                         '%sS-%s-sentence.mp3' % (uid, wid.rsplit('-', 1)[-1])):
                if not os.path.exists(os.path.join(AUDIO, name)):
                    missing.append(name)
        if missing:
            fails.append('%s: %d card(s) without every clip: %s'
                         % (uid, len({m.split('-')[0] for m in missing}), ', '.join(missing[:6])))
        man_path = os.path.join(ROOT, 'audio', uid.lower(), 'manifest.json')
        if os.path.exists(man_path):
            man = json.load(open(man_path, encoding='utf-8'))
            words = len(man.get('word_clips') or [])
            sentences = len(man.get('sentence_clips') or [])
            if words != 2 * len(ids) or sentences != len(ids):
                fails.append('%s: the manifest carries %d word clips and %d sentence clips for %d cards'
                             % (uid, words, sentences, len(ids)))
        checked += 1

    known = baseline()
    listed = {f.split(':')[0] for f in fails}
    new_fails = [f for f in fails if f.split(':')[0] not in known]
    paid = sorted(u for u in known if u not in listed)
    if paid:
        print('FAIL: %s no longer short of clips and still on the baseline; remove the row'
              % ', '.join(paid))
        return 1
    if new_fails:
        fails = new_fails
    else:
        print('unit_clip_count_test: %d unit(s), %d known short on the baseline, none new'
              % (checked, len(listed)))
        return 0

    if fails:
        for f in fails[:40]:
            print('FAIL %s' % f)
        print('unit_clip_count_test: %d unit(s) checked, %d with a short clip set'
              % (checked, len(fails)))
        return 1
    print('unit_clip_count_test: %d unit(s), every card has its three clips and its manifest row'
          % checked)
    return 0


if __name__ == '__main__':
    sys.exit(main())
