#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""No rewrite exercises, and only the four exercise kinds the app is built on.

Ahmed's rule, 14 December 2026: the rewrite-the-sentence-using-the-word-in-brackets
items that fill the book's Got it sections are to be avoided completely, in every unit
and every level. See docs/content-rules.md.

So this walks every grammar point in the bank and asks two things:

  kind    every exercise kind is one of the five the app already ships: choice, fix,
          order, say, answer. A new kind is how a rewrite would arrive without anyone
          noticing.
  text    no exercise asks for a rewrite, and no exercise carries a bracketed prompt
          of the kind that means "use this word" — the book's own shape.

What it cannot do: judge whether a `fix` item has drifted into a transformation. That
is a reading, not a pattern, which is why the rule is also written down in prose.

Run: python3 tests/exercise_kind_test.py
"""
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/kind_build'

NODE = r'''
const fs = require('fs');
const base = fs.existsSync(process.argv[1] + '/data/indexAll.js') ? process.argv[1] + '/data' : process.argv[1];
const D = require(base + '/indexAll.js').D;
const out = [];
for (const g of D.grammar || []) {
  for (const ex of g.exercises || []) out.push({ id: g.id, unit: g.unit || '', kind: ex.kind || '', text: JSON.stringify(ex) });
}
console.log(JSON.stringify(out));
'''

ALLOWED = {'choice', 'fix', 'order', 'say', 'answer'}
BANNED = [
    (re.compile(r'\brewrite\b', re.I), 'asks for a rewrite'),
    (re.compile(r'\btransform\b', re.I), 'asks for a transformation'),
    (re.compile(r'\bmake a sentence with\b', re.I), 'asks for a sentence built to fit a word'),
    (re.compile(r'\([a-z ]{2,20}\)\s*$', re.I), 'carries a bracketed word at the end of the prompt'),
]


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', '--ignoreConfig', '--outDir', OUT,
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
    items = json.loads(run.stdout)
    kinds = {}
    fails = []
    for it in items:
        kinds[it['kind']] = kinds.get(it['kind'], 0) + 1
        if it['kind'] not in ALLOWED:
            fails.append('%s %s: exercise kind %r is not one of %s'
                         % (it['unit'], it['id'], it['kind'], ', '.join(sorted(ALLOWED))))
        for pat, why in BANNED:
            if pat.search(it['text']):
                fails.append('%s %s: an exercise %s' % (it['unit'], it['id'], why))
    print('exercises: %d across %d points; kinds %s'
          % (len(items), len({i['id'] for i in items}), dict(sorted(kinds.items()))))
    if fails:
        print('failures: %d' % len(fails))
        for f in fails[:20]:
            print('  ' + f)
        return 1
    print('PASS: every exercise is one of the five shipped kinds, and none asks for a rewrite.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
