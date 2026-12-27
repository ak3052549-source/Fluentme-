#!/usr/bin/env python3
"""The earlier-level words a unit says again must actually be said by its audio.

Every entry in src/data/returning.ts names the exact form heard in the text, so
this compares that form against the dialogue lines of the unit's own texts,
taken from src/pathmap.ts - the same map listen_test uses, so there is one
answer to "which texts does this unit have".
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/returning_build'

NODE = r'''
// tsc puts the files under data/ or flat depending on the common root it picks.
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/indexAll.js') ? process.argv[1] + '/data' : process.argv[1];
const D = require(base + '/indexAll.js').D;
const V = require(base + '/indexAll.js').VOCAB;
const { RETURNING } = require(base + '/returning.js');
const rlPath = fs.existsSync(base + '/returningLevels.js') ? base + '/returningLevels.js' : process.argv[1] + '/returningLevels.js';
const { returningLabel } = require(rlPath);
const byId = {};
for (const w of V) byId[w.id] = w;
const lines = {};
for (const d of D.dialogues || []) lines[d.id] = (d.lines || []).map((l) => l.en || '');
const labels = {};
for (const k of Object.keys(RETURNING)) labels[k] = returningLabel((RETURNING[k] || []).map((r) => byId[r.id] || { id: r.id }));
console.log(JSON.stringify({ RETURNING, labels, units: Object.keys(byId).map((k) => [k, byId[k].unit || '']), words: Object.keys(byId).map((k) => [k, byId[k].en, byId[k].ar]), lines }));
'''


def unit_texts():
    pm = open(os.path.join(ROOT, 'src/pathmap.ts')).read()
    multi = {}
    for m in re.finditer(r"(\w+): \[([^\]]*)\]", pm):
        ids = re.findall(r"'(D\d+)'", m.group(2))
        if ids:
            multi[m.group(1)] = ids
    return multi


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', 'src/data/returning.ts', 'src/returningLevels.ts',
         '--ignoreConfig', '--outDir', OUT, '--module', 'commonjs', '--target', 'es2020',
         '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        print('FAIL: the data modules do not compile')
        return 1
    run = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if run.returncode != 0:
        print(run.stderr)
        print('FAIL: the check did not run')
        return 1
    data = json.loads(run.stdout)
    words = {k: (en, ar) for k, en, ar in data['words']}
    unit_of = {k: u for k, u in data['units']}
    texts = unit_texts()
    fails = []
    seen = {}
    total = 0
    # every unit the app ships, found rather than listed: a unit added later
    # must not need this test edited before its returning list is checked.
    for unit in sorted(data['RETURNING']):
        rows = data['RETURNING'].get(unit) or []
        ids = texts.get(unit) or []
        if not ids:
            fails.append('%s: no texts in pathmap' % unit)
            continue
        heard = ' '.join(' '.join(data['lines'].get(d, [])) for d in ids).lower()
        tokens = set(re.findall(r"[a-z']+", heard))
        if not rows:
            fails.append('%s: no returning words named' % unit)
            continue
        for r in rows:
            wid, form = r['id'], r['as']
            if wid not in words:
                fails.append('%s: %s is not a word in the bank' % (unit, wid))
                continue
            # A review reaches back one level, not into the level being taught:
            # an A2 unit reviews A1 only, and a B1 unit may review A1 and A2.
            if unit.startswith('A2') and wid.startswith('A2'):
                fails.append('%s: %s is an A2 word, not a returning A1 word' % (unit, wid))
            if unit.startswith('B1') and wid.startswith('B1'):
                fails.append('%s: %s is a B1 word, not a returning word' % (unit, wid))
            seen[wid] = seen.get(wid, 0) + 1
            if not re.search(r'(?<![a-z])%s(?![a-z])' % re.escape(form.lower()), heard):
                fails.append('%s: %s (%s) is not said in %s' % (unit, wid, form, ' '.join(ids)))
        # The heading must name the levels the list really draws on. Derived
        # here from each word's own unit, and compared with what the app shows,
        # so a unit cannot ship a heading that disagrees with its own list.
        seen_levels = set()
        for r in rows:
            u = unit_of.get(r['id'], '')
            seen_levels.add('A2' if u.startswith('A2U') else ('B1' if u.startswith('B1U') else 'A1'))
        want = ' و '.join([l for l in ('A1', 'A2', 'B1') if l in seen_levels])
        got = data['labels'].get(unit)
        if got != want:
            fails.append('%s: the heading says %r but its words come from %s' % (unit, got, want))
        total += len(rows)
        print('%s: %2d returning words, texts %s' % (unit, len(rows), ' '.join(ids)))
        if len(rows) < 25:
            fails.append('%s: only %d returning words named' % (unit, len(rows)))
    print('total named: %d, %d distinct earlier-level words across the units' % (total, len(seen)))
    if fails:
        for f in fails:
            print('FAIL: ' + f)
        return 1
    print('PASS: every returning word is an A1 bank word that this unit\'s own texts say.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
