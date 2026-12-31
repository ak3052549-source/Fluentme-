"""Where the dashboard's one button goes, and whether a lesson may be opened at all.

On 31 December «تابع التعلّم» opened unit 22 lesson 1 from unit 21, with unit 21 seven rows
outstanding and unit 22 not shown as available, and the lesson played. The button read the level's
flat lesson list, which knows nothing about units or gating, and the route it used never asked
whether the unit was open. src/continueTarget.ts holds both as pure functions; this asserts them.

The order asserted here is the one the app renders:
  1 the current unit's first outstanding row   2 its unit exam   3 the level paper
  4 the next unit, only if it is open          5 nothing left

What this cannot conclude: that the button calls the resolver. That is one line in App.tsx -
contTarget = continueTarget() and goContinue(t) - and a test over a pure function cannot see it. What
it does settle is the order and the refusal, which is where the defect was.

Run: python3 tests/continue_target_test.py
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'continueTarget.ts')

DRIVER = r"""
import { nextContinueTarget, canOpenLesson } from './continueTarget.js';

let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}

// A course of four units on one level, plus a second level after it.
const units = [
    { id: 'A1U1', level: 'A1' }, { id: 'A1U2', level: 'A1' },
    { id: 'A1U3', level: 'A1' }, { id: 'A1U4', level: 'A1' },
    { id: 'A2U1', level: 'A2' },
];

function state(o) {
    // openUnit: a unit is open when the one before it is finished, which is the app's own rule.
    const finished = new Set(o.finished || []);
    const openUnit = (id) => {
        const n = units.findIndex((u) => u.id === id);
        if (n <= 0) return true;
        return finished.has(units[n - 1].id);
    };
    return {
        units,
        pathLevel: o.pathLevel === undefined ? 'A1' : o.pathLevel,
        openUnit,
        unitFinished: (id) => finished.has(id),
        hasRowLeft: (id) => (o.rowsLeft || []).includes(id),
        hasExam: (id) => (o.withExam || ['A1U1', 'A1U2', 'A1U3', 'A1U4']).includes(id),
        examPassed: (id) => (o.passed || []).includes(id),
        levelHasExam: (lv) => (o.levelsWithExam || ['A1', 'A2']).includes(lv),
        levelPassed: (lv) => (o.levelPassed || []).includes(lv),
    };
}

// 1. The current unit's own row comes first - the defect was that it did not.
eq('step 1: the unit in front of the learner, not the next one',
   nextContinueTarget(state({ rowsLeft: ['A1U1'] })),
   { kind: 'row', id: 'A1U1' });

// 2. Its rows done, its exam not taken: the exam, still in the same unit.
eq('step 2: the unit exam before anything outside the unit',
   nextContinueTarget(state({})),
   { kind: 'exam', id: 'A1U1' });

// 2b. Unit 1 done, unit 2 open and unfinished: unit 2's own row, because the paper cannot be sat
// until the level's units are finished. This is the case that sent him into a shut unit.
eq('step 2b: the next open unit\'s row, never a shut one',
   nextContinueTarget(state({ finished: ['A1U1'], passed: ['A1U1'], rowsLeft: ['A1U2'] })),
   { kind: 'row', id: 'A1U2' });

const A1DONE = ['A1U1', 'A1U2', 'A1U3', 'A1U4'];

// 3. Every unit of the level finished and its exam passed, the paper not: the paper.
eq('step 3: the level paper before the next level',
   nextContinueTarget(state({ finished: A1DONE, passed: A1DONE })),
   { kind: 'paper', id: 'A1' });

// 4. Paper passed: the next level's first unit, which is open because A1U4 is finished.
eq('step 4: the next unit once the paper is passed',
   nextContinueTarget(state({ finished: A1DONE, passed: A1DONE, levelPassed: ['A1'] })),
   { kind: 'unit', id: 'A2U1' });

// 4b. A shut unit with rows outstanding is never the target: the learner is sent into the open unit
// in front of him instead. This is the defect's own shape - the button named unit 22 while unit 21
// was open and unfinished.
eq('step 4b: a shut unit with rows left is never the target',
   nextContinueTarget(state({ rowsLeft: ['A1U3'] })),
   { kind: 'exam', id: 'A1U1' });

// 5. Nothing left anywhere open: said, not guessed at.
eq('step 5: nothing left is its own answer',
   nextContinueTarget(state({ finished: [...A1DONE, 'A2U1'], passed: [...A1DONE, 'A2U1'],
                              levelPassed: ['A1', 'A2'], rowsLeft: [] })),
   { kind: 'none', id: '' });

// The last unit of a level is still a unit with an exam: the button goes there, not past it. The
// step that crosses a level line is step 4 above, and only after the paper.
eq('the last unit of a level: its own exam, not the next level',
   nextContinueTarget(state({ finished: ['A1U1', 'A1U2', 'A1U3'], passed: ['A1U1', 'A1U2', 'A1U3'],
                              levelPassed: ['A1'] })),
   { kind: 'exam', id: 'A1U4' });

// The route: a lesson in a shut unit is refused, whoever asks.
eq('route: a shut unit refuses a lesson', canOpenLesson('A1U2', (id) => id === 'A1U1'), false);
eq('route: an open unit opens', canOpenLesson('A1U1', () => true), true);
eq('route: a lesson with no unit is not refused', canOpenLesson('', () => false), true);

// The property the defect broke: whatever the state, the unit the button names is open.
for (const finished of [[], ['A1U1'], ['A1U1', 'A1U2']]) {
    const s = state({ finished, passed: finished, levelPassed: ['A1'] });
    const t = nextContinueTarget(s);
    if (t.kind === 'row' || t.kind === 'exam' || t.kind === 'unit') {
        eq('property: ' + JSON.stringify(finished) + ' names an open unit', s.openUnit(t.id), true);
    }
}

console.log(fails === 0 ? 'PASS: the button follows the five steps and the route refuses a shut unit'
                        : 'FAIL: ' + fails + ' assertion(s)');
process.exit(fails === 0 ? 0 : 1);
"""


def main():
    out = tempfile.mkdtemp(prefix='ct-')
    try:
        r = subprocess.run(['npx', 'tsc', SRC, '--ignoreConfig', '--module', 'esnext', '--target',
                            'es2020', '--moduleResolution', 'bundler', '--outDir', out],
                           cwd=ROOT, capture_output=True, text=True)
        js = os.path.join(out, 'continueTarget.js')
        if r.returncode != 0 or not os.path.exists(js):
            print(r.stdout[-2000:])
            print(r.stderr[-2000:])
            sys.exit('continue_target_test: the resolver did not compile')
        open(os.path.join(out, 'package.json'), 'w').write('{"type":"module"}')
        open(os.path.join(out, 'driver.mjs'), 'w').write(DRIVER)
        d = subprocess.run(['node', os.path.join(out, 'driver.mjs')], capture_output=True, text=True)
        print(d.stdout.strip())
        if d.returncode != 0:
            print(d.stderr[-2000:])
            sys.exit(1)
    finally:
        shutil.rmtree(out, ignore_errors=True)


if __name__ == '__main__':
    main()
