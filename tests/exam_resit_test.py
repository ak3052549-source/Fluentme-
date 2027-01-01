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

What it cannot conclude: that the screen says the second sitting is practice, or what a practice round's
verdict reads. Those are a prop and two lines of text, asserted as wiring below, not as rendered screens.
Nor does it click through a build: the two-sitting sequence below is the store's own sequence, run here.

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
import { sittingStart, SITTING_VERSION } from './examSitting.js';
const V = { v: SITTING_VERSION };
let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}
// The fault's own numbers: thirteen items, a record at the last item claiming fourteen.
eq('the walker\'s record is not resumed', sittingStart({ i: 13, score: 14, ...V }, 13), { i: 0, score: 0 });
eq('a record scoring more than it answered is not resumed', sittingStart({ i: 12, score: 13, ...V }, 13), { i: 0, score: 0 });
eq('a score above the total is not resumed', sittingStart({ i: 5, score: 9, ...V }, 8), { i: 0, score: 0 });
// A genuine interruption is resumed exactly.
eq('a real interruption is resumed', sittingStart({ i: 4, score: 3, ...V }, 13), { i: 4, score: 3 });
eq('the first item is a real position', sittingStart({ i: 1, score: 1, ...V }, 13), { i: 1, score: 1 });
eq('the last item as the next one, every earlier item right', sittingStart({ i: 12, score: 12, ...V }, 13), { i: 12, score: 12 });
// Nothing to resume.
eq('no record starts at the beginning', sittingStart(undefined, 13), { i: 0, score: 0 });
eq('a paper with no items starts at zero', sittingStart({ i: 0, score: 0, ...V }, 0), { i: 0, score: 0 });
eq('a negative score is not resumed', sittingStart({ i: 2, score: -1, ...V }, 13), { i: 0, score: 0 });
eq('an unreadable value is not resumed', sittingStart({ i: NaN, score: 2, ...V }, 13), { i: 0, score: 0 });
// A record from a build before the version is refused, however plausible it looks. This is the walker's
// C2U21 record: twelve and nine, left by the build that deleted the record at the finish and had it unioned
// back. It reads as a legitimate interruption and it is not one.
eq('an unversioned record is refused', sittingStart({ i: 12, score: 9 }, 13), { i: 0, score: 0 });
eq('a record from a future version is refused', sittingStart({ i: 4, score: 3, v: 99 }, 13), { i: 0, score: 0 });
// A finished sitting stores a zeroed record, not a missing one, because save() unions the exam map and a
// deleted key comes back from the stored copy. Two sittings back to back, through the same sequence the
// screen performs: item writes, then the scoring write, then the union the next load does.
{
    const stored = {};
    const save = (exams) => { for (const k of Object.keys(exams)) stored[k] = exams[k]; };
    const V = SITTING_VERSION;
    const sit = (unit, total) => {
        const start = sittingStart(stored[unit], total);
        // every item but the last writes a position; the last one scores and zeroes the record
        let last = start;
        for (let i = start.i; i < total - 1; i++) { last = { i: i + 1, score: i + 1, v: V }; save({ [unit]: last }); }
        save({ [unit]: { i: 0, score: 0, day: '2026-12-31', v: V } });
        return { start, at: last };
    };
    const first = sit('C2U16', 13);
    const second = sit('C2U16', 13);
    eq('first sitting starts at item one', first.start, { i: 0, score: 0 });
    eq('first sitting reached the last item', { i: first.at.i, score: first.at.score }, { i: 12, score: 12 });
    eq('second sitting starts at item one too', second.start, { i: 0, score: 0 });
}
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
    if 'if (onStep && i + 1 < total)' in unit:
        fails.append('UnitExam.tsx: the last item is not checkpointed, so a finished sitting leaves a '
                     'position one answer behind')
    # 1 January 2027: this asserted the call's shape, which a rename of the props would break
    # without changing the behaviour. It asserts the named checkpoint now - the behaviour is "the
    # position is written on every checked item, the last one included" - and the line above it
    # still refuses the older form that stopped one item early.
    if 'checkpointItem(i + 1, finalScore);' not in unit:
        fails.append('UnitExam.tsx: the checkpoint is not written after the last answer - the item '
                     'no longer goes through checkpointItem()')
    if 'function checkpointItem(' not in unit:
        fails.append('UnitExam.tsx: checkpointItem() is gone, so the checkpoint has no single home')
    if 'practice ?' not in unit:
        fails.append('UnitExam.tsx: a second sitting is not labelled as practice')
    if 'practice={!!(p.units && p.units[examUnit]' not in app:
        fails.append('App.tsx: the exam is not told whether the unit is already passed')
    # The second fix: scoring zeroes the record instead of deleting it, because save() unions the exam map
    # and a deleted key comes back from the stored copy. Deleting was the whole of the first fix.
    if 'delete exams[u]' in app:
        fails.append('App.tsx: scoring still deletes the exam record, which the save unions back')
    if app.count('[u]: { i: 0, score: 0, day: today(), v: SITTING_VERSION }') < 2:
        fails.append('App.tsx: scoring does not leave a zeroed record behind on both a pass and a fail')
    if 'if (!passed) {' not in app:
        fails.append('App.tsx: a failed sitting is not treated as finished, so its position survives')
    if 'v: SITTING_VERSION' not in app:
        fails.append('App.tsx: the positions it writes carry no version, so the next build resumes them')
    # A practice pass must not end on the celebration card: the unit closed days ago and no unit opened.
    if 'examClosedUnit.current' not in app:
        fails.append('App.tsx: a practice pass still celebrates closing a unit it did not close')
    if '!examClosedUnit.current' not in app:
        fails.append('App.tsx: the celebration card does not ask whether this sitting closed the unit')
    if 'SITTING_VERSION' not in unit and 'sittingStart' not in unit:
        fails.append('UnitExam.tsx: the sitting start does not come from src/examSitting.ts')
    # One version, in one place. The guard and every writer must read SITTING_VERSION: a bare number in
    # either is the silent half-failure this test exists for - widen the format and forget the guard and
    # every learner mid-exam loses his checkpoint with nothing on screen; bump the guard and miss a writer
    # and that path's records are always refused, which looks correct because the other writers behave.
    # So no file may carry a version number of its own, and only examSitting.ts may define the constant.
    import glob as _glob
    import re as _re
    lit = _re.compile(r'\bv:\s*\d')
    cmp = _re.compile(r'\.v\s*(?:!==|===|!=|==)\s*\d')
    for path in sorted(_glob.glob(os.path.join(ROOT, 'src', '**', '*.ts*'), recursive=True)):
        src = open(path, encoding='utf-8').read()
        rel = os.path.relpath(path, ROOT)
        if lit.search(src):
            fails.append('%s: writes a sitting version as a bare number; use SITTING_VERSION' % rel)
        if cmp.search(src):
            fails.append('%s: compares a record\'s version against a bare number; use SITTING_VERSION' % rel)
        if rel != os.path.join('src', 'examSitting.ts') and _re.search(r'SITTING_VERSION\s*=', src):
            fails.append('%s: defines a sitting version of its own; there is one in src/examSitting.ts' % rel)
    # A practice round has to say whether it reached the pass mark; saying only that the unit stays
    # complete answers a question nobody asked.
    if 'passCount(total)' not in unit:
        fails.append('UnitExam.tsx: a practice round does not report the pass mark it did or did not reach')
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
