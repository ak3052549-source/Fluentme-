#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""One item keeps one order inside a session, and gets a fresh one in the next.

The fault this exists for: orderOptions seeded its shuffle with the item's key alone, so an item
looked the same on every visit and for every learner - a fixed position per item that a class
sharing notes can write down. The fix is a per-session salt, and it has two halves that must both
hold:

  stable   the same item, asked twice in one session, keeps the same order. Options must not
           reorder under a learner who is mid-answer.
  fresh    the same item, in a new session, does not keep its order. At least one of a set of keys
           must change, and the count is printed rather than assumed.

The diagnostic behind the fix, for any surface where the shuffle is off: the data puts the correct
answer first in 799 of 885 lesson rows, 90.3 per cent, so a screen that shows options in stored
order teaches the learner to tap the top button.

This runs the real helper, compiled from src/optorder.ts, against a stand-in sessionStorage, so a
change to the helper is measured here rather than in a copy of it. The plant is the third case: with
the salt forced to a constant - which is what a build with no session does - the two sessions must
come out identical, and that is what makes the freshness check above a real one rather than a
tautology.
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/opt-salt-build'
KEYS = 40

NODE = r'''
const dir = process.argv[1];
const keys = [];
for (let i = 0; i < 40; i += 1) keys.push('k' + i);
const OPTS = ['Alpha', 'Bravo', 'Charlie', 'Delta'];

function session(saltOrNull) {
    const store = {};
    if (saltOrNull) store['fm.opt.salt'] = saltOrNull;
    global.window = {
        sessionStorage: {
            getItem: (k) => (k in store ? store[k] : null),
            setItem: (k, v) => { store[k] = v; },
        },
    };
    delete require.cache[require.resolve(dir + '/optorder.js')];
    return require(dir + '/optorder.js');
}

function orders(mod) {
    const out = {};
    for (const k of keys) out[k] = mod.orderOptions(k, OPTS, 0).opts.join('|');
    return out;
}

// session 1, asked twice
const s1 = session('salt-one');
const a = orders(s1);
const b = orders(s1);
let unstable = 0;
for (const k of keys) if (a[k] !== b[k]) unstable += 1;

// session 2, a new salt
const s2 = session('salt-two');
const c = orders(s2);
let fresh = 0;
for (const k of keys) if (a[k] !== c[k]) fresh += 1;

// the plant: no session variation at all
const p1 = session('fixed');
const p2 = session('fixed');
const d = orders(p1);
const e = orders(p2);
let planted = 0;
for (const k of keys) if (d[k] !== e[k]) planted += 1;

// the answer must travel with its option in every case
const moved = p1.orderOptions('k0', OPTS, 0);
const answer_follows = moved.opts[moved.ans] === OPTS[0];

console.log(JSON.stringify({ unstable, fresh, planted, answer_follows, n: keys.length }));
'''


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(
        ['npx', 'tsc', 'src/optorder.ts', '--ignoreConfig', '--outDir', OUT,
         '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck'],
        cwd=ROOT, capture_output=True, text=True)
    if tsc.returncode != 0:
        print(tsc.stdout + tsc.stderr)
        print('FAIL: src/optorder.ts does not compile')
        return 1
    run = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if run.returncode != 0:
        print(run.stderr)
        print('FAIL: the check did not run')
        return 1
    r = json.loads(run.stdout)
    print('option_session_salt_test: %d key(s); unstable within a session: %d; changed in a new '
          'session: %d; changed with the salt forced constant (the plant): %d; answer follows its '
          'option: %s' % (r['n'], r['unstable'], r['fresh'], r['planted'], r['answer_follows']))
    bad = []
    if r['unstable']:
        bad.append('%d item(s) reorder inside one session' % r['unstable'])
    if r['fresh'] == 0:
        bad.append('a new session kept every order - the salt is not reaching the seed')
    if r['planted'] != 0:
        bad.append('the plant did not reproduce the old behaviour - the freshness check cannot be trusted')
    if not r['answer_follows']:
        bad.append('the accepted answer did not travel with its option')
    for b in bad:
        print('  FAIL %s' % b)
    if bad:
        return 1
    print('PASS: an item is stable inside a session, fresh across sessions, and the plant proves the '
          'freshness check can fail')
    return 0


if __name__ == '__main__':
    sys.exit(main())
