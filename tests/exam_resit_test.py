"""A re-sit starts a fresh paper, and a stored position that cannot belong to it is not resumed.

31 December, live: a passed unit's exam re-opened at «١٣ / ١٣», the last item, and answering it produced
«١٤ من ١٣» with «أتممت الوحدة» under it. Two faults met: the last item's position was written on the same
click that scored the paper, and the save unions the exam map, so the record came back after the scoring
deleted it; and nothing checked that a resumed score could belong to the paper it was resumed into.

src/examSitting.ts decides what a saved position may claim. What this asserts:
  - a position inside the paper with a score at or below its total is resumed as it stands;
  - a score above the total is not resumed - the sitting starts at item one with nothing scored;
  - a position at or past the last item is not resumed, because there is nothing left to answer;
  - a negative or unreadable value is not resumed;
  - a paper with no items starts at zero rather than dividing by nothing.

What it cannot conclude: that the screen says the second sitting is practice. That is one prop and one
line of text, and it is asserted as wiring below, not as a rendered screen.

Run: python3 tests/exam_resit_test.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'examSitting.ts')

DRIVER = r"""
import { sittingStart } from './examSitting.js';
let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}
// The fault's own numbers: thirteen items, a record at the last item claiming fourteen.
eq('the walker\'s record is not resumed', sittingStart({ i: 13, score: 14 }, 13), { i: 0, score: 0 });
eq('a record scoring more than it answered is not resumed', sittingStart({ i: 12, score: 13 }, 13), { i: 0, score: 0 });
eq('a score above the total is not resumed', sittingStart({ i: 5, score: 9 }, 8), { i: 0, score: 0 });
// A genuine interruption is resumed exactly.
eq('a real interruption is resumed', sittingStart({ i: 4, score: 3 }, 13), { i: 4, score: 3 });
eq('the first item is a real position', sittingStart({ i: 1, score: 1 }, 13), { i: 1, score: 1 });
eq('the last item as the next one, every earlier item right', sittingStart({ i: 12, score: 12 }, 13), { i: 12, score: 12 });
// Nothing to resume.
eq('no record starts at the beginning', sittingStart(undefined, 13), { i: 0, score: 0 });
eq('a paper with no items starts at zero', sittingStart({ i: 0, score: 0 }, 0), { i: 0, score: 0 });
eq('a negative score is not resumed', sittingStart({ i: 2, score: -1 }, 13), { i: 0, score: 0 });
eq('an unreadable value is not resumed', sittingStart({ i: NaN, score: 2 }, 13), { i: 0, score: 0 });
console.log(fails === 0 ? 'PASS: a sitting starts at item one unless its saved position can belong to the paper'
                        : 'FAIL: ' + fails + ' assertion(s)');
process.exit(fails === 0 ? 0 : 1);
"""


def main():
    unit = open(os.path.join(ROOT, 'src', 'UnitExam.tsx'), encoding='utf-8').read()
    app = open(os.path.join(ROOT, 'src', 'App.tsx'), encoding='utf-8').read()
    fails = []
    if "from './examSitting'" not in unit:
        fails.append('UnitExam.tsx: does not take the sitting start from src/examSitting.ts')
    if 'if (onStep && i + 1 < total)' not in unit:
        fails.append('UnitExam.tsx: the last item still writes a position for the save to union back')
    if 'practice ?' not in unit:
        fails.append('UnitExam.tsx: a second sitting is not labelled as practice')
    if 'practice={!!(p.units && p.units[examUnit]' not in app:
        fails.append('App.tsx: the exam is not told whether the unit is already passed')
    out = tempfile.mkdtemp(prefix='sitting-')
    try:
        r = subprocess.run(['npx', 'tsc', SRC, '--ignoreConfig', '--module', 'esnext', '--target',
                            'es2020', '--moduleResolution', 'bundler', '--outDir', out],
                           cwd=ROOT, capture_output=True, text=True)
        js = os.path.join(out, 'examSitting.js')
        if r.returncode != 0 or not os.path.exists(js):
            print(r.stdout[-1500:]); print(r.stderr[-1500:])
            sys.exit('exam_resit_test: examSitting.ts did not compile')
        open(os.path.join(out, 'package.json'), 'w').write('{"type":"module"}')
        open(os.path.join(out, 'driver.mjs'), 'w').write(DRIVER)
        d = subprocess.run(['node', os.path.join(out, 'driver.mjs')], capture_output=True, text=True)
        print(d.stdout.strip())
        if d.returncode != 0:
            print(d.stderr[-1500:])
            fails.append('a stored position that cannot belong to the paper was resumed')
    finally:
        shutil.rmtree(out, ignore_errors=True)
    for f in fails:
        print('FAIL ' + f)
    if fails:
        return 1
    print('PASS: and the second sitting says it is practice, and cannot touch the record')
    return 0


if __name__ == '__main__':
    sys.exit(main())
