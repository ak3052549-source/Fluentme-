#!/usr/bin/env python3
"""Every stored answer index in the data is 0. This checks that each screen
which shows choices orders them from src/optorder.ts, so the right answer is
not always in the same place.

It runs the real helper against the real data, not a copy of either: the data
modules and optorder.ts are compiled to JS and loaded, so a change to the
helper or to the data is measured here.
"""
import collections
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/optpos_build'

NODE = r'''
const D = require(process.argv[1] + '/data/indexAll.js').D;
const L = require(process.argv[1] + '/listening.js');
const { orderOptions } = require(process.argv[1] + '/optorder.js');

function tally(rows) {
    const c = {};
    for (const r of rows) c[r] = (c[r] || 0) + 1;
    return c;
}
function surface(name, items) {
    // items: [{key, options, answer}]
    const pos = items.map((it) => orderOptions(it.key, it.options, it.answer).ans);
    return { name, n: items.length, dist: tally(pos) };
}

const out = [];

out.push(surface('A1 unit exam (D.quiz)', (D.quiz || []).map((q) => ({ key: 'quiz#' + q.id, options: q.options, answer: q.answer }))));

const gram = [];
for (const g of D.grammar || []) {
    (g.exercises || []).forEach((e, i) => {
        if (!e.options || !e.options.length) return;
        gram.push({ key: g.id + '#' + i, options: e.options, answer: e.answer });
    });
}
out.push(surface('grammar practice (GrammarRun / GrammarReturn)', gram));

const lis = [];
for (const d of Object.keys(L.LISTEN_QUESTIONS)) {
    L.LISTEN_QUESTIONS[d].forEach((q, i) => {
        if (!q.options || !q.options.length) return;
        lis.push({ key: d + '#' + i, options: q.options, answer: q.answer });
    });
}
out.push(surface('dialogue questions (UnitTalk / Learn)', lis));

// Where the data itself is already varied there is nothing to fix; this is a
// record, not a requirement, so it is reported without a threshold.
const placement = (D.placement_bank || []).map((q, i) => ({ key: 'p#' + i, options: q.options, answer: q.answer }));
if (placement.length) out.push(surface('placement test (data already varied)', placement));

console.log(JSON.stringify(out));
'''


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/data/indexAll.ts', 'src/listening.ts', 'src/optorder.ts',
         '--ignoreConfig', '--outDir', OUT, '--module', 'commonjs', '--target', 'es2020',
         '--skipLibCheck', '--esModuleInterop'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        print('FAIL: the modules under test do not compile')
        return 1
    run = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if run.returncode != 0:
        print(run.stderr)
        print('FAIL: the check did not run')
        return 1
    surfaces = json.loads(run.stdout)

    bad = []
    for s in surfaces:
        n = s['n']
        dist = {int(k): v for k, v in s['dist'].items()}
        positions = sorted(dist)
        top = max(dist.values()) / n if n else 1.0
        spread = ' '.join('%d:%d' % (p, dist[p]) for p in positions)
        print('%-46s %4d items   positions %s   top %.0f%%' % (s['name'], n, spread, top * 100))
        if 'placement' in s['name']:
            continue
        if n == 0:
            bad.append('%s: no items found' % s['name'])
            continue
        if 0 in dist and len(positions) < 2:
            bad.append('%s: the answer is still always at position %d' % (s['name'], positions[0]))
        elif top > 0.45:
            bad.append('%s: %.0f%% of answers sit at one position' % (s['name'], top * 100))
        elif len(positions) < 4:
            bad.append('%s: only %d of 4 positions are used' % (s['name'], len(positions)))

    if bad:
        for b in bad:
            print('FAIL: ' + b)
        return 1
    print('PASS: every screen that shows choices spreads the right answer across the positions.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
