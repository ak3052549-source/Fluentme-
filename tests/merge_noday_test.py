"""A record with no day survives a merge.

The merge that landed with the two-tab work assigned an object record only when the INCOMING copy
carried a `day`: `if (nd && (!cd || laterDay(cd, nd) === nd)) m[key] = nxt`. Every record in steps,
heard, srs, weak, seen and lessonsRunning has no day, so merging a store with a copy of itself
deleted all of them - silently, because the key was omitted rather than overwritten. A walker's
store went from 113,016 bytes to 8,771 that way: 530 step records to none, every heard word gone,
with the level records, lessons and units surviving because those records do carry a day.

This checks the shape that was lost, in both directions, and that merging a store with itself
returns it unchanged:

  - a store whose records carry no day, merged with itself, keeps every key;
  - the same store merged with an empty one keeps every key (the incoming side has nothing);
  - an empty store merged with it keeps every key (the stored side has nothing);
  - a dated record still resolves to the newer of the two, and a tie keeps the incoming copy.

Proved to bite by putting the one-line condition back: every no-day assertion fails and names the
map. What it cannot see: a record that is neither a boolean nor an object - a number, say - has no
rule of its own and falls through the dated branch with no day on either side, which the first case
then keeps as the incoming copy. Nothing in the store is written that way today.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/merge_noday_probe.mjs'
BUNDLE = '/tmp/merge_noday_bundle.mjs'

PROBE = r"""
import { mergeProgress } from %(progress)s;
const noday = () => ({
  xp: 10, streak: 3, lastDay: '2026-12-30', placement: '', placed: false, start: '2026-12-01',
  lessons: { 'U1-L1': { score: 8, total: 8, day: '2026-12-28' } },
  units: { U1: { passed: true, day: '2026-12-28' } },
  levels: { A1: { passed: true, day: '2026-12-20', route: 'exam' } },
  steps: { 'G1': true, 'G2': true, 'D:x': true },
  heard: { W1: true, W2: true, W3: true },
  seen: { W1: 2, W2: 1 },
  weak: { W3: true },
  srs: { W1: { due: '2026-12-31', n: 2 }, W2: { due: '2026-12-30', n: 1 } },
  days: { '2026-12-29': { xp: 5 } },
  exams: {}, left: {}, paid: {}, lessonsRunning: {},
});
const a = noday();
const empty = { xp: 0, streak: 0, lastDay: '', placement: '', placed: false, start: '',
  lessons: {}, units: {}, levels: {}, steps: {}, heard: {}, seen: {}, weak: {}, srs: {},
  days: {}, exams: {}, left: {}, paid: {}, lessonsRunning: {} };
const self = mergeProgress(a, JSON.parse(JSON.stringify(a)));
const withEmpty = mergeProgress(a, empty);
const fromEmpty = mergeProgress(empty, a);
const dated = mergeProgress(
  { ...empty, steps: { G1: { day: '2026-12-28' } } },
  { ...empty, steps: { G1: { day: '2026-12-29' } } });
const tie = mergeProgress(
  { ...empty, steps: { G1: { day: '2026-12-29', from: 'stored' } } },
  { ...empty, steps: { G1: { day: '2026-12-29', from: 'incoming' } } });
const counts = (p) => ({ steps: Object.keys(p.steps || {}).length, heard: Object.keys(p.heard || {}).length,
  srs: Object.keys(p.srs || {}).length, seen: Object.keys(p.seen || {}).length,
  weak: Object.keys(p.weak || {}).length, lessons: Object.keys(p.lessons || {}).length });
process.stdout.write(JSON.stringify({
  before: counts(a), self: counts(self), withEmpty: counts(withEmpty), fromEmpty: counts(fromEmpty),
  datedKept: (dated.steps.G1 || {}).day, tieKept: (tie.steps.G1 || {}).from,
}));
"""


def main():
    probe = PROBE % {'progress': json.dumps(os.path.join(ROOT, 'src/progress.ts'))}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('merge_noday_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('merge_noday_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    for case in ('self', 'withEmpty', 'fromEmpty'):
        for k, n in got['before'].items():
            if got[case][k] != n:
                fails.append('%s: %s kept %d of %d records - a record with no day was dropped'
                             % (case, k, got[case][k], n))
    if got['datedKept'] != '2026-12-29':
        fails.append('a dated record resolved to %s instead of the newer day' % got['datedKept'])
    if got['tieKept'] != 'incoming':
        fails.append('a same-day tie kept %s instead of the incoming copy' % got['tieKept'])
    if fails:
        print('merge_noday_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('merge_noday_test: %d step, %d heard, %d srs, %d seen and %d weak records survive a merge '
          'with itself and with an empty store; a dated record takes the newer day and a tie takes the '
          'incoming copy' % (got['before']['steps'], got['before']['heard'], got['before']['srs'],
                             got['before']['seen'], got['before']['weak']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
