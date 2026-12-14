#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""The word bank is one place, one id per word.

Ahmed asked for a dictionary screen, English to Arabic and Arabic to English, to be
built once the units are finished. The screen is cheap; a bank that keeps the same
word in two unit files is not. So this holds the shape the dictionary will read:

  one entry per headword   the merged bank (VOCAB) carries each headword once
  one id per word          ids are unique, and a row dropped as a repeat is pointed
                           at the survivor by ALIAS, so nothing is orphaned
  a complete entry         every entry carries the six fields a dictionary needs:
                           id, en, ar, pos, ex_en, ex_ar
  every row accounted for  each row in each unit file resolves to a live entry

It also reports, without failing, the headwords that appear in more than one unit
file with different Arabic glosses. Those are the places where the dictionary will
have to choose one, and they should be choices rather than accidents.

Run: python3 tests/bank_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/bank_build'

NODE = r'''
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/index.js') ? process.argv[1] + '/data' : process.argv[1];
const m = require(base + '/index.js');
const D = m.D;
console.log(JSON.stringify({
  vocab: (m.VOCAB || []).map((w) => ({ id: w.id, en: w.en, ar: w.ar, pos: w.pos, ex_en: w.ex_en, ex_ar: w.ex_ar })),
  alias: m.ALIAS || {},
  units: (D.units || []).map((u) => u.id),
}));
'''

FIELDS = ['id', 'en', 'ar', 'pos', 'ex_en', 'ex_ar']


def unit_rows():
    """Every word row in every unit file, with the file it came from."""
    rows = []
    for name in sorted(os.listdir(os.path.join(ROOT, 'src/data'))):
        if not name.endswith('.ts'):
            continue
        path = os.path.join(ROOT, 'src/data', name)
        s = open(path, encoding='utf-8').read()
        i = s.find('= [')
        if i < 0:
            continue
        i += 2
        d = 0
        for j in range(i, len(s)):
            if s[j] == '[':
                d += 1
            elif s[j] == ']':
                d -= 1
                if d == 0:
                    break
        try:
            data = json.loads(s[i:j + 1])
        except Exception:
            continue
        for w in data:
            if isinstance(w, dict) and w.get('en') and w.get('id'):
                rows.append((name, w))
    return rows


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/index.ts', '--ignoreConfig', '--outDir', OUT,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck', '--esModuleInterop'],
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
    vocab = data['vocab']
    alias = data['alias']
    fails = []

    ids = {}
    heads = {}
    for w in vocab:
        if w['id'] in ids:
            fails.append('id %s appears twice in the bank' % w['id'])
        ids[w['id']] = w
        key = (w['en'] or '').strip().lower()
        if key in heads:
            fails.append('headword %r is in the bank twice (%s, %s)' % (key, heads[key], w['id']))
        heads[key] = w['id']
        for f in FIELDS:
            if not w.get(f):
                fails.append('%s is missing %s' % (w['id'], f))

    for src, dst in alias.items():
        if dst not in ids:
            fails.append('ALIAS points %s at %s, which is not in the bank' % (src, dst))

    rows = unit_rows()
    registered = set(data['units'])
    pending = {}
    for name, w in rows:
        wid = w['id']
        unit = w.get('unit') or ''
        if unit and unit not in registered:
            # a unit mid-build: its file exists but the unit is not in the bank yet,
            # because a word screen must not go live before its clips do
            pending.setdefault(unit, []).append(wid)
            continue
        if wid not in ids and wid not in alias:
            fails.append('%s: %s (%s) is in a unit file but not in the bank and has no alias'
                         % (name, wid, w.get('en')))

    # headwords defined in more than one unit file, with the glosses they carry
    seen = {}
    for name, w in rows:
        seen.setdefault(w['en'].strip().lower(), []).append((name, w['id'], w.get('ar', '')))
    multi = {k: v for k, v in seen.items() if len(v) > 1}
    disagree = {k: v for k, v in multi.items() if len({x[2] for x in v}) > 1}

    print('bank: %d entries, %d unit-file rows, %d headwords defined more than once, %d of those with different glosses'
          % (len(vocab), len(rows), len(multi), len(disagree)))
    for unit, wids in sorted(pending.items()):
        print('  not registered yet: %s, %d rows waiting for its clips' % (unit, len(wids)))
    for k, v in sorted(disagree.items()):
        print('  %-12s %s' % (k, ' | '.join('%s %s %r' % x for x in v)))
    if fails:
        print('failures: %d' % len(fails))
        for f in fails[:20]:
            print('  ' + f)
        return 1
    print('PASS: one entry per headword, one id per word, every entry complete, every row accounted for.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
