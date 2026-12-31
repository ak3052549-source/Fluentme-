"""One pass mark, for the unit exam and the level paper both.

The unit exam passed at 70 per cent and the level paper at 80, as two literals in two files. The same word,
two marks, and nothing that could notice a third. Ahmed, 31 December: the unit exam passes at 80 -
«لا ٨٠ زي المستوي» - and the level paper stays at 32 of 40.

src/passmark.ts owns the rate and the count. What this asserts:
  - the count is the smallest whole number that reaches the rate, rounded up: 8 of 10, 11 of 13, 32 of 40,
    4 of 5, 6 of 7, and never below the rate;
  - a total of zero is zero, not a pass;
  - both consumers import the one function and neither carries a threshold literal any more, which is the
    half that fails if the two ever disagree again.

What it cannot conclude: that a learner's stored pass record was written under the new rule. Records
already written stay written - a unit passed at 70 per cent is not taken back by this, and that is the same
promise the app makes about every completion.

Run: python3 tests/pass_mark_test.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'passmark.ts')
UNIT = os.path.join(ROOT, 'src', 'UnitExam.tsx')
LEVEL = os.path.join(ROOT, 'src', 'LevelExam.tsx')

DRIVER = r"""
import { PASS_RATE, passCount } from './passmark.js';
let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}
eq('the rate is 80 per cent', PASS_RATE, 0.8);
eq('8 of 10', passCount(10), 8);
eq('11 of 13', passCount(13), 11);
eq('32 of 40 - the level paper, unchanged', passCount(40), 32);
eq('4 of 5 rounds up', passCount(5), 4);
eq('6 of 7 rounds up', passCount(7), 6);
eq('12 of 15 - the float does not cost an item', passCount(15), 12);
eq('1 of 1', passCount(1), 1);
eq('nothing to pass', passCount(0), 0);
// The rule, not a table: for every total up to 60 the count is the smallest whole number at or above
// the rate, and one fewer is below it.
let ruleOk = true;
for (let t = 1; t <= 60; t++) {
    const n = passCount(t);
    if (n / t < PASS_RATE - 1e-9 || (n - 1) / t >= PASS_RATE) ruleOk = false;
}
eq('the rule holds for every total from 1 to 60', ruleOk, true);
console.log(fails === 0 ? 'PASS: one pass mark, and it rounds up' : 'FAIL: ' + fails + ' assertion(s)');
process.exit(fails === 0 ? 0 : 1);
"""


def main():
    fails = []
    unit = open(UNIT, encoding='utf-8').read()
    level = open(LEVEL, encoding='utf-8').read()
    for name, text in (('UnitExam.tsx', unit), ('LevelExam.tsx', level)):
        if "from './passmark'" not in text:
            fails.append('%s: does not take the pass mark from src/passmark.ts' % name)
        if 'passCount(' not in text:
            fails.append('%s: does not use passCount' % name)
    # The literals that were the two marks. A third one is how this drifts again.
    if '0.7' in unit.replace('0.7s', ''):
        fails.append('UnitExam.tsx: a 0.7 threshold is back')
    if 'PASS_RATE = 0.8' in level:
        fails.append('LevelExam.tsx: the rate is defined here again as well as in passmark.ts')
    if 'Math.ceil(total * PASS_RATE)' in level:
        fails.append('LevelExam.tsx: the paper still rounds its own pass count')

    out = tempfile.mkdtemp(prefix='pass-')
    try:
        r = subprocess.run(['npx', 'tsc', SRC, '--ignoreConfig', '--module', 'esnext', '--target',
                            'es2020', '--moduleResolution', 'bundler', '--outDir', out],
                           cwd=ROOT, capture_output=True, text=True)
        js = os.path.join(out, 'passmark.js')
        if r.returncode != 0 or not os.path.exists(js):
            print(r.stdout[-1500:])
            print(r.stderr[-1500:])
            sys.exit('pass_mark_test: passmark.ts did not compile')
        open(os.path.join(out, 'package.json'), 'w').write('{"type":"module"}')
        open(os.path.join(out, 'driver.mjs'), 'w').write(DRIVER)
        d = subprocess.run(['node', os.path.join(out, 'driver.mjs')], capture_output=True, text=True)
        print(d.stdout.strip())
        if d.returncode != 0:
            print(d.stderr[-1500:])
            fails.append('the pass count is not the smallest whole number at or above the rate')
    finally:
        shutil.rmtree(out, ignore_errors=True)

    for f in fails:
        print('FAIL ' + f)
    if fails:
        return 1
    print('PASS: and both the unit exam and the level paper read that one function')
    return 0


if __name__ == '__main__':
    sys.exit(main())
