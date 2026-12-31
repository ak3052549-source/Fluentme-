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

What this cannot conclude: that App.tsx writes the record on every commit and that the percentage
reads it. Those are one line each in App.tsx, and a test over a pure module cannot see them. What it
does settle is the record's behaviour, which is where the two numbers used to disagree.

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
    finally:
        shutil.rmtree(out, ignore_errors=True)


if __name__ == '__main__':
    main()
