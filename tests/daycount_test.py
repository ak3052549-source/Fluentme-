#!/usr/bin/env python3
"""The day counter must count calendar days, and must refuse to guess.

Runs the real src/daycount.ts compiled to JS: a start of today is day 1, eight
days back is day 9, a future or malformed date is nothing at all.
"""
import json
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = '/tmp/daycount_build'

NODE = r'''
const m = require(process.argv[1] + '/daycount.js');
const now = new Date(2026, 11, 14, 9, 30, 0);   // 14 Dec 2026, local
const cases = [
  ['2026-12-14', 1],
  ['2026-12-13', 2],
  ['2026-12-06', 9],
  ['2026-11-14', 31],
  ['2026-12-15', null],   // tomorrow is not a start date
  ['', null],
  ['nope', null],
  ['2026-02-30', null],
  ['2026-13-01', null],
];
const out = cases.map(([s, want]) => ({ s, want, got: m.dayNumber(s, now) }));
out.push({ s: 'startLabel', got: m.startLabel('2026-12-06') });
// The field takes day/month/year, in either digit set, and refuses what is not a
// real day up to today. A wrong day one is worse than no day one. The key it
// returns is the same shape todayKey() writes, so a start day and a streak day
// are the same string when they are the same day.
const dmy = [
  ['06/12/2026', '2026-12-6'],
  ['\u0660\u0666/\u0661\u0662/\u0662\u0660\u0662\u0666', '2026-12-6'],
  ['6-12-2026', '2026-12-6'],
  ['06.12.2026', '2026-12-6'],
  ['31/02/2026', null],
  ['15/12/2026', null],
  ['06/12/26', null],
  ['', null],
  ['nope', null],
];
const dmyOut = dmy.map(([t, want]) => ({ t, want, got: m.parseDMY(t, now) }));
out.push({ s: 'todayKey', got: m.todayKey(now) });
console.log(JSON.stringify({ out, dmyOut }));
'''


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    tsc = subprocess.run(['npx', 'tsc', 'src/daycount.ts', 'src/progress.ts', '--ignoreConfig', '--outDir', OUT,
                          '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck'],
                         cwd=ROOT, capture_output=True, text=True)
    # progress.ts carries two long-standing type errors elsewhere in the file;
    # tsc still emits, so the check is that the files are there to run.
    if not os.path.exists(os.path.join(OUT, 'daycount.js')) or not os.path.exists(os.path.join(OUT, 'progress.js')):
        print(tsc.stdout + tsc.stderr)
        print('FAIL: daycount or progress did not compile')
        return 1
    base = OUT + '/daycount.js'
    r = subprocess.run(['node', '-e', NODE, OUT], capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr)
        print('FAIL: the check did not run')
        return 1
    # the start day has to survive in the address fragment, which is how the
    # place survives with storage blocked
    rt = subprocess.run(['node', '-e', '''
const P = require(process.argv[1] + '/progress.js');
const p = { xp: 5, streak: 2, lastDay: '2026-12-14', lessons: {}, weak: {}, seen: {}, placement: 'A1',
            days: {}, paid: {}, placed: true, srs: {}, units: {}, steps: {}, start: '2026-12-06' };
const token = P.packPlace(p, 1765000000000);
const back = P.unpackPlace(token);
console.log(JSON.stringify({ start: back && back.progress.start, xp: back && back.progress.xp, len: token.length }));
''', OUT], capture_output=True, text=True)
    if rt.returncode != 0:
        print(rt.stderr)
        print('FAIL: the fragment round trip did not run')
        return 1
    frag = json.loads(rt.stdout)
    payload = json.loads(r.stdout)
    rows = payload['out']
    fails = []
    for row in rows:
        if row['s'] == 'startLabel':
            if row['got'] != '06/12/2026':
                fails.append('startLabel gave %r, wanted 06/12/2026' % row['got'])
            continue
        if row['s'] == 'todayKey':
            if row['got'] != '2026-12-14':
                fails.append('todayKey gave %r' % row['got'])
            continue
        if row['got'] != row['want']:
            fails.append('%r gave %r, wanted %r' % (row['s'], row['got'], row['want']))
        else:
            print('%-12s -> %s' % (row['s'] or '(empty)', row['got']))
    for row in payload['dmyOut']:
        if row['got'] != row['want']:
            fails.append('parseDMY(%r) gave %r, wanted %r' % (row['t'], row['got'], row['want']))
        else:
            print('%-12s -> %s' % (row['t'] or '(empty)', row['got']))
    if frag['start'] != '2026-12-06' or frag['xp'] != 5:
        fails.append('the address fragment lost the start day: %r' % frag)
    else:
        print('fragment carries the start day (%d characters)' % frag['len'])
    if fails:
        for f in fails:
            print('FAIL: ' + f)
        return 1
    print('PASS: the counter counts calendar days and never invents a start.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
