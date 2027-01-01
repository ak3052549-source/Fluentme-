"""A unit is closed once, and both numbers read the record.

On 31 December the header said B1 was 11 per cent done while all nine of its unit cards were ticked,
each with six to eight rows outstanding. The percentage counted units with no steps left from the step
records; the tick came from the passed exam record. A wipe of the step records and not the passed ones
produced exactly that screen, and no single fix could reach both numbers because they were derived
twice from facts that can arrive independently.

src/closed.ts holds the record as pure functions; this asserts them. What it settles:

  1  the rows a unit has are named in the order the path draws them
  2  a unit with a record gets no second one - the migration writes once
  3  a row named in the record is done whatever the store says (the repair)
  4  a row added after the closure is new, and the unit stays closed for it
  5  a closed unit has nothing outstanding, so the card and the percentage agree
  6  an open unit still counts its undone rows

The module's behaviour is asserted above. The wiring is read as text in wiring(): that a commit
records the closure it causes, that the card count and the level percentage read the record, that a
repaired closure is dated the day the exam passed, and that the dashboard offers the new work and marks
the row. What a text read cannot conclude: that the screen looks right, that the line fits on a phone,
or that the marker lands on the row it names. Those are a walker's questions.

Run: python3 tests/progress_record_test.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'closed.ts')

DRIVER = r"""
import { rowKeys, closureFor, rowDone, newRowKeys, isClosed, outstandingCount } from './closed.js';

let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}

// 1. The rows of a unit, in the order the path draws them.
const keys = rowKeys('C2U5', ['C2G12', 'C2G13'], ['D331', 'D332'], true);
eq('1: the row keys, in path order',
   keys, ['W:C2U5', 'C2G12', 'C2G13', 'R:C2U5', 'D:D331', 'D:D332', 'EXAM']);

// 2. The record, written once. The second attempt returns null, which is what makes the migration
// idempotent: a store that already has the record is left alone, day and rows together.
const rec = closureFor({}, 'C2U5', '2026-12-31', keys);
eq('2: the record names the day and every row it closed with',
   rec, { day: '2026-12-31', rows: { 'W:C2U5': 1, C2G12: 1, C2G13: 1, 'R:C2U5': 1, 'D:D331': 1, 'D:D332': 1, EXAM: 1 } });
const closed = { C2U5: rec };
eq('2: a second run writes nothing', closureFor(closed, 'C2U5', '2027-01-09', keys), null);
eq('2: and the record still says the day it closed', closed.C2U5.day, '2026-12-31');

// 3. The repair. The walker's stores kept the passed exam and lost the step records: every row reads
// undone in the store, and the unit still closed. The record is what closes it.
eq('3: a row in the record is done though the store says not',
   rowDone(closed, 'C2U5', 'D:D332', false), true);
eq('3: a row the record does not name falls back to the store',
   rowDone(closed, 'C2U5', 'D:D999', true), true);
eq('3: an open unit reads the store alone', rowDone(closed, 'C2U6', 'D:D332', false), false);

// 4. A row added after the closure is new, not outstanding, and the unit does not reopen for it.
const later = rowKeys('C2U5', ['C2G12', 'C2G13', 'C2G14'], ['D331', 'D332'], true);
eq('4: the added row is the new one', newRowKeys(closed, 'C2U5', later), ['C2G14']);
eq('4: the unit is still closed', isClosed(closed, 'C2U5'), true);
eq('4: a unit with no record has no new rows', newRowKeys(closed, 'C2U6', later), []);

// 5 and 6. The two numbers, from one fact. The card asks how many rows are outstanding, the level
// percentage asks how many units are closed; a closed unit answers 0 however its store reads.
const noneDone = () => false;
eq('5: a closed unit has nothing outstanding', outstandingCount(closed, 'C2U5', later, noneDone), 0);
const other = rowKeys('C2U6', ['C2G15'], ['D333'], true);
eq('6: an open unit counts its undone rows', outstandingCount(closed, 'C2U6', other, noneDone), 5);
eq('6: and counts a done row out', outstandingCount(closed, 'C2U6', other, (k) => k === 'W:C2U6'), 4);

console.log(fails === 0 ? 'PASS: closure is recorded once and both numbers read it'
                        : 'FAIL: ' + fails + ' assertion(s)');
process.exit(fails === 0 ? 0 : 1);
"""


def wiring():
    """The four lines the module cannot see: the write, the two readers, and the surface."""
    app = open(os.path.join(ROOT, 'src', 'App.tsx'), encoding='utf-8').read()
    fin = open(os.path.join(ROOT, 'src', 'finish.ts'), encoding='utf-8').read()
    fails = []
    # 1 January 2027: this asserted the literal `next = recordClosures(next);`, which is a line of
    # code and not the behaviour. It now asserts that the commit goes through the named step, so a
    # rewrite that keeps the behaviour keeps the name and the check survives it.
    if 'recordOnWrite(' not in app:
        fails.append('App.tsx: a commit does not record the closure it causes - the write no longer '
                     'goes through recordOnWrite()')
    if 'return recordClosures(next);' not in app:
        fails.append('App.tsx: recordOnWrite() no longer records the closure')
    if 'if (isClosed(p.closed, uId)) return 0;' not in app:
        fails.append('App.tsx: the card count still derives closure instead of reading the record')
    if 'levelUnitIds.filter((u) => isClosed(p.closed, u))' not in app:
        fails.append('App.tsx: the level percentage still counts units by their step records')
    if 'if (!loaded.has(u.id)) continue;' not in fin:
        fails.append('finish.ts: a record is written for a unit whose rows cannot be seen yet')
    if 'old && !old.loaded' not in fin:
        fails.append('finish.ts: a record written before the guard is not repaired')
    if 'passed.day' not in fin:
        fails.append('finish.ts: a closure repaired from a passed record is not dated the day it passed')
    # The surface: a record nobody can see is half a feature. The line under the mission button is
    # where the learner is told, and the marker is on the row he opens from it.
    if 'في وحدات أتممتها عمل جديد' not in app:
        fails.append('App.tsx: nothing on the dashboard offers the new work')
    if 'openNewRow(newWork[0])' not in app:
        fails.append('App.tsx: the new-work line has no way into the first new row')
    if 'fm-newtag' not in app:
        fails.append('App.tsx: a new row is not marked where the learner meets it')
    for f in fails:
        print('FAIL ' + f)
    return fails


def main():
    out = tempfile.mkdtemp(prefix='pr-')
    try:
        r = subprocess.run(['npx', 'tsc', SRC, '--ignoreConfig', '--module', 'esnext', '--target',
                            'es2020', '--moduleResolution', 'bundler', '--outDir', out],
                           cwd=ROOT, capture_output=True, text=True)
        js = os.path.join(out, 'closed.js')
        if r.returncode != 0 or not os.path.exists(js):
            print(r.stdout[-2000:])
            print(r.stderr[-2000:])
            sys.exit('progress_record_test: the record module did not compile')
        open(os.path.join(out, 'package.json'), 'w').write('{"type":"module"}')
        open(os.path.join(out, 'driver.mjs'), 'w').write(DRIVER)
        d = subprocess.run(['node', os.path.join(out, 'driver.mjs')], capture_output=True, text=True)
        print(d.stdout.strip())
        if d.returncode != 0:
            print(d.stderr[-2000:])
            sys.exit(1)
        fails = wiring()
        if fails:
            sys.exit(1)
        print('PASS: and the app writes the record, reads it for both numbers, and offers the new work')
    finally:
        shutil.rmtree(out, ignore_errors=True)


if __name__ == '__main__':
    main()
