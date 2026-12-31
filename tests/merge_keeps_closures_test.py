"""A closure record survives a save.

31 December, live: every level's percentage read ٠٪ while the lesson counts and the unit ticks were
right. The percentage reads nothing but the closure records, and the records were being written away by
the multi-tab merge: `save()` merges the incoming store with the one on disk, and a key that is not in
UNIONED is taken from the stored copy alone. `closed` was not in that list, so the first save after the
records were computed in memory replaced them with the empty map the disk still had. Nothing on screen
said so, and the gate was green - no test was rendering a percentage.

What this asserts:
  - a closure the incoming copy carries is still there after the merge, whichever side it came from;
  - the record keeps its day and its rows, not just the unit id;
  - a unit closed in one copy and absent from the other is kept;
  - `closed` is in UNIONED, because a record outside that list is dropped by the merge and no unit test
    of the record itself would notice.

What it cannot conclude: that the screen prints the number this merge makes possible. That is a rendered
question and it was answered on a build, with the six levels in front of me, before this shipped.

Run: python3 tests/merge_keeps_closures_test.py
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'progress.ts')

DRIVER = r"""
import { mergeProgress } from './progress.js';

let fails = 0;
function eq(name, got, want) {
    const g = JSON.stringify(got), w = JSON.stringify(want);
    if (g !== w) { fails++; console.log('FAIL ' + name + ': got ' + g + ', wanted ' + w); }
    else { console.log('ok   ' + name); }
}
const blankish = (extra) => Object.assign({
    xp: 0, streak: 0, lastDay: '', lessons: {}, weak: {}, seen: {}, left: {}, placement: '', days: {},
    paid: {}, placed: true, srs: {}, units: {}, steps: {}, levels: {}, start: '', lessonsRunning: {},
    exams: {}, closed: {},
}, extra);

const rec = { day: '2026-12-20', rows: { 'W:A1U1': 1, 'R:A1U1': 1 }, loaded: true };

// 1. The fault itself: the disk copy has no records, the incoming copy has them. The merge is what
// save() writes, and the records must be in it.
const onDisk = blankish({});
const incoming = blankish({ closed: { A1U1: rec } });
eq('1: a closure in the incoming copy survives the merge',
   mergeProgress(onDisk, incoming).closed, { A1U1: rec });

// 2. The other order, because save() can be called from either tab.
eq('2: a closure only on disk survives the merge',
   mergeProgress(incoming, onDisk).closed, { A1U1: rec });

// 3. The record keeps what it is for: the day and the rows, not just the key.
const merged = mergeProgress(onDisk, incoming).closed.A1U1;
eq('3: the day is kept', merged.day, '2026-12-20');
eq('3: the rows are kept', merged.rows, { 'W:A1U1': 1, 'R:A1U1': 1 });
eq('3: the loaded mark is kept', merged.loaded, true);

// 4. Two units, one closed in each copy: both survive.
const a = blankish({ closed: { A1U1: rec } });
const b = blankish({ closed: { A1U2: { day: '2026-12-21', rows: { 'W:A1U2': 1 }, loaded: true } } });
eq('4: a unit closed in either copy is kept',
   Object.keys(mergeProgress(a, b).closed).sort(), ['A1U1', 'A1U2']);

// 5. Merging twice changes nothing.
const once = mergeProgress(a, b);
eq('5: the merge is idempotent', mergeProgress(once, once).closed, once.closed);

// 6. A key the merge does not know is reported, not silently taken from one side. A test that only
// covers the keys I remembered is a test written by the person who forgot one.
globalThis.__FM_STRICT_MERGE = true;
let threw = '';
try { mergeProgress(blankish({}), blankish({ aFieldNobodyAddedToTheList: { day: '2026-12-31' } })); }
catch (e) { threw = String(e && e.message); }
eq('6: an unknown key throws under the strict flag', /unknown key/.test(threw), true);
let threwKnown = '';
try { mergeProgress(onDisk, incoming); } catch (e) { threwKnown = String(e && e.message); }
eq('6: the keys the merge knows do not throw', threwKnown, '');
globalThis.__FM_STRICT_MERGE = false;

console.log(fails === 0 ? 'PASS: a closure record survives the save that follows it'
                        : 'FAIL: ' + fails + ' assertion(s)');
process.exit(fails === 0 ? 0 : 1);
"""


def main():
    prog = open(SRC, encoding='utf-8').read()
    fails = []
    if "'lessonsRunning', 'closed']" not in prog:
        fails.append('progress.ts: closed is not in UNIONED, so the merge drops it')
    if 'unknownMergeKey' not in prog:
        fails.append('progress.ts: a key the merge does not know is not reported')
    out = tempfile.mkdtemp(prefix='merge-')
    try:
        r = subprocess.run(['npx', 'tsc', SRC, '--ignoreConfig', '--module', 'esnext', '--target',
                            'es2020', '--moduleResolution', 'bundler', '--outDir', out],
                           cwd=ROOT, capture_output=True, text=True)
        js = os.path.join(out, 'progress.js')
        if r.returncode != 0 or not os.path.exists(js):
            print(r.stdout[-2000:])
            print(r.stderr[-2000:])
            sys.exit('merge_keeps_closures_test: progress.ts did not compile')
        # tsc emits `from './cardkeys'` and node's ESM loader wants the extension. Rewritten here so
        # the test drives the compiled module rather than a copy of its logic.
        import glob as _glob
        import re as _re
        for f in _glob.glob(os.path.join(out, '*.js')):
            src = open(f, encoding='utf-8').read()
            src = _re.sub(r"(from '\./[^']+?)'", lambda m: m.group(1) + ('' if m.group(1).endswith('.js') else '.js') + "'", src)
            open(f, 'w', encoding='utf-8').write(src)
        open(os.path.join(out, 'package.json'), 'w').write('{"type":"module"}')
        open(os.path.join(out, 'driver.mjs'), 'w').write(DRIVER)
        d = subprocess.run(['node', os.path.join(out, 'driver.mjs')], capture_output=True, text=True)
        print(d.stdout.strip())
        if d.returncode != 0:
            print(d.stderr[-2000:])
            fails.append('the merge dropped a closure record')
    finally:
        shutil.rmtree(out, ignore_errors=True)
    for f in fails:
        print('FAIL ' + f)
    if fails:
        return 1
    print('PASS: and closed is in the union list that makes it survive')
    return 0


if __name__ == '__main__':
    sys.exit(main())
