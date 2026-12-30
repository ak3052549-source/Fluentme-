"""Two tabs on one store: neither may overwrite the other's work.

The store is a single localStorage object and save() used to write the whole of it from the copy the
tab had loaded. With two tabs open the older one won its next write and replaced everything the other
had done - silently, because both writes succeed, so no banner appears. On 30 December the walker lost
twenty lesson records it had played and been paid for exactly that way, and the loss looked like a
migration because the surviving keys all began after the moment the stale tab last wrote.

This runs the real module: a fake localStorage, save() from two different copies, then the store is
read back. What it pins:

  - both tabs' lessons survive the second write,
  - xp is the MAX of the two, not the sum (the merge rule, and the comment in progress.ts says why),
  - merging A into B and B into A give the same store,
  - merging twice gives the same store as merging once.

What it cannot see: a merge that is right for these fields and wrong for one nobody writes here - the
check names the fields it touches, and a new accumulating field added to Progress without being added
to UNIONED would pass this and still be lost between tabs.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUNDLE = '/tmp/two_tab_bundle.mjs'
SCRIPT = '/tmp/two_tab_probe.mjs'

PROBE = r"""
const store = new Map();
globalThis.window = {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
  },
  addEventListener: () => {}, removeEventListener: () => {},
  location: { pathname: '/', search: '' }, history: { replaceState: () => {} },
};
const P = await import(%(module)s);
const blank = () => ({ xp: 0, streak: 0, lastDay: '', lessons: {}, weak: {}, seen: {}, left: {},
  placement: '', days: {}, paid: {}, placed: false, srs: {}, units: {}, steps: {}, levels: {},
  start: '', lessonsRunning: {}, exams: {} });
const a = blank(); a.lessons['C1U2-L1'] = { score: 8, total: 8, day: '2026-12-30' }; a.xp = 90;
P.save(a);
const b = blank(); b.lessons['C1U3-L1'] = { score: 8, total: 8, day: '2026-12-30' }; b.xp = 90;
P.save(b);
const disk = JSON.parse(store.get('fm3')).p;
const m1 = P.mergeProgress(a, b);
const m2 = P.mergeProgress(b, a);
const m3 = P.mergeProgress(m1, b);
process.stdout.write(JSON.stringify({
  lessons: Object.keys(disk.lessons).sort(),
  xp: disk.xp,
  commutative: JSON.stringify(m1) === JSON.stringify(m2),
  idempotent: JSON.stringify(m3) === JSON.stringify(m1),
}));
"""


def main():
    open(SCRIPT, 'w', encoding='utf-8').write(PROBE % {'module': json.dumps(os.path.join(ROOT, 'src', 'progress.ts'))})
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--outfile=' + BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('two_tab_test: could not bundle\n' + build.stderr[-800:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('two_tab_test: node failed\n' + run.stderr[-800:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['lessons'] != ['C1U2-L1', 'C1U3-L1']:
        fails.append('the second tab\'s write left %s in the store; both tabs\' lessons must survive'
                     % (', '.join(got['lessons']) or 'nothing'))
    if got['xp'] != 90:
        fails.append('xp on disk is %r; the rule is the max of the two copies (90), never the sum'
                     % (got['xp'],))
    if not got['commutative']:
        fails.append('merging A into B and B into A give different stores')
    if not got['idempotent']:
        fails.append('merging twice gives a different store from merging once')
    if fails:
        print('two_tab_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('two_tab_test: both tabs\' lessons survive, xp is the max, merge is order-independent and '
          'idempotent')
    return 0


if __name__ == '__main__':
    sys.exit(main())
