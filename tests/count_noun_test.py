"""Every counted noun agrees with its number, at the boundaries and above them.

The dashboard read «أتممت ١٠٠ درس من ١٧٠» on 30 December: the count and its noun agreed up to 99 and
then a branch for 100 and above returned the bare singular, so the ending was dropped exactly where
the count got big enough to read. The rule the app uses now is one rule - 3 to 10 take the plural, 11
and above the singular accusative - so this pins both sides of every boundary and a count past it.

It runs the real module rather than reading the source: esbuild bundles src/ar.ts, node prints the
forms, and the assertions are on what the app would print. A test that greps for a branch cannot see
a form that is wrong for a different reason.

What it cannot see: a counted noun that no helper produces. The interface builds some phrases inline
("{n} كلمة" in a sentence), and those are only covered if they go through a helper - the two word
counts in Screens.tsx were moved onto wordNoun for that reason, and a new inline count would not be
caught here.

Run: python3 tests/count_noun_test.py
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/ar_count_bundle.cjs'

CASES = {
    'lessonNoun': {1: 'درس واحد', 2: 'درسان', 3: 'دروس', 10: 'دروس', 11: 'درسًا',
                   99: 'درسًا', 100: 'درسًا', 104: 'درسًا', 170: 'درسًا', 200: 'درسًا'},
    'lessonNounAcc': {1: 'درسًا واحدًا', 2: 'درسين', 3: 'دروس', 10: 'دروس', 11: 'درسًا',
                      99: 'درسًا', 100: 'درسًا', 104: 'درسًا', 200: 'درسًا'},
    'questionNoun': {1: 'سؤال واحد', 2: 'سؤالان', 3: 'أسئلة', 10: 'أسئلة', 11: 'سؤالًا',
                     99: 'سؤالًا', 100: 'سؤالًا', 104: 'سؤالًا', 200: 'سؤالًا'},
    'wordNoun': {1: 'كلمة واحدة', 2: 'كلمتان', 3: 'كلمات', 10: 'كلمات', 11: 'كلمة',
                 100: 'كلمة', 200: 'كلمة'},
}


def main():
    build = subprocess.run(['npx', 'esbuild', 'src/ar.ts', '--bundle', '--format=cjs',
                            '--outfile=' + OUT], cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('count_noun_test: could not bundle src/ar.ts\n' + build.stderr[-800:])
        return 1
    script = (
        'const ar=require(%s);'
        'const cases=%s;const out={};'
        'for(const fn of Object.keys(cases)){out[fn]={};'
        'for(const n of Object.keys(cases[fn])) out[fn][n]=ar[fn](Number(n));}'
        'process.stdout.write(JSON.stringify(out));'
    ) % (json.dumps(OUT), json.dumps(CASES))
    run = subprocess.run(['node', '-e', script], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('count_noun_test: node failed\n' + run.stderr[-800:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    checked = 0
    for fn, cases in CASES.items():
        for n, want in cases.items():
            checked += 1
            value = got[fn][str(n)]
            if not value.endswith(want):
                fails.append('%s(%d) = «%s», wanted it to end «%s»' % (fn, n, value, want))
    if fails:
        print('count_noun_test: %d of %d forms are wrong' % (len(fails), checked))
        for f in fails:
            print('  ' + f)
        return 1
    print('count_noun_test: %d forms over %d nouns, every boundary and past it' % (checked, len(CASES)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
