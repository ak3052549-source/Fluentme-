"""The dev seed cannot be in a production bundle.

The seed renders a banner across the top of the app, so a seeded build that reached the preview URL would
be read as the real app showing real state - and on 31 December it nearly was: the walker reported
«في وحدات أتممتها عمل جديد: ١٢» from the live preview while the twelve were an artifact of a record
written from a bank that had not loaded.

A flag that defaults to off is a promise. The seed's code has to be absent from the bundle, not disabled in
it, because a string in a bundle can be turned on by anyone who can edit the store.

So: vite.config.ts aliases './devseed' to './devseed.stub.ts' for every build that is not the dev server,
and this test builds the production bundle and reads it. Two sides, because an absence alone proves
nothing:
  - the banner string and a seed name are in src/devseed.ts, so the patterns this test searches for are
    the right ones and there is something to find;
  - neither is in the production bundle;
  - the alias that removes them is in vite.config.ts.

What it cannot conclude: that no other module ever ships a seed, or that a host cannot serve an old build.
It reads the bundle this tree builds, which is the bundle that deploys.

Run: python3 tests/seed_absent_test.py
"""
import glob
import os
import re
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SEED = os.path.join(ROOT, 'src', 'devseed.ts')
STUB = os.path.join(ROOT, 'src', 'devseed.stub.ts')
CONFIG = os.path.join(ROOT, 'vite.config.ts')

BANNER = 'SEEDED BUILD - DO NOT SHIP'
SEED_NAMES = ['newWork', 'levelExamB2', 'placementGrammar']


def main():
    fails = []
    seed = open(SEED, encoding='utf-8').read()
    cfg = open(CONFIG, encoding='utf-8').read()

    # 1. The patterns are real: the seed the dev server loads carries them.
    if BANNER not in seed:
        fails.append('src/devseed.ts: the banner string is gone; this test is searching for nothing')
    for n in SEED_NAMES:
        if "'%s'" % n not in seed:
            fails.append('src/devseed.ts: seed name %r is gone; this test is searching for nothing' % n)

    # 2. The alias that removes the module from a build is in the config.
    if './devseed.stub.ts' not in cfg:
        fails.append('vite.config.ts: nothing replaces the seed module in a production build')
    if not os.path.exists(STUB):
        fails.append('src/devseed.stub.ts: the replacement module is missing')

    # 3. The production bundle, read. Built here rather than trusted from dist, because dist may be a
    # dev-server build or a stale one.
    out = tempfile.mkdtemp(prefix='seedless-')
    try:
        r = subprocess.run(['npx', 'vite', 'build', '--outDir', out, '--emptyOutDir'],
                           cwd=ROOT, capture_output=True, text=True, timeout=600)
        if r.returncode != 0:
            print(r.stdout[-1500:])
            print(r.stderr[-1500:])
            sys.exit('seed_absent_test: the production build failed')
        files = [p for p in glob.glob(os.path.join(out, '**', '*'), recursive=True) if os.path.isfile(p)]
        js = [p for p in files if p.endswith('.js')]
        if not js:
            sys.exit('seed_absent_test: the build produced no javascript, so this test asserted nothing')
        blob = ''
        for p in js:
            blob += open(p, encoding='utf-8', errors='replace').read()
        if BANNER in blob:
            fails.append('the production bundle carries the seed banner string')
        for n in SEED_NAMES:
            if re.search(r'["\']%s["\']' % re.escape(n), blob):
                fails.append('the production bundle carries the seed name %r' % n)
        print('seed_absent_test: %d javascript file(s), %d byte(s) read from a production build'
              % (len(js), len(blob)))
    finally:
        shutil.rmtree(out, ignore_errors=True)

    for f in fails:
        print('FAIL ' + f)
    if fails:
        return 1
    print('PASS: the seed and its banner are in the dev module and not in the bundle that ships')
    return 0


if __name__ == '__main__':
    sys.exit(main())
