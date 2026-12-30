"""Every unit can fill an exam's five word items fairly, or the build says so.

pickWordItems refuses a word that cannot supply three distinct, differently-glossed distractors, and it
throws when a unit has fewer than the five it was asked for: "exam: word pool holds N words that can be
asked fairly, and the exam needs 5". That throw is a guard, and a guard that can fire reaches a learner
as «حدث خطأ» on the way into an exam - a content problem surfacing as a crash.

So the guard is made unreachable in a shipped build: this asks every unit's pool for five items, exactly
the way the exam screen does, and fails the build when a unit cannot supply them. The smallest pool in
the tree today is 16 words with 3 that the fairness filter excludes, so there is room; the check exists
so there is never less.

Proved to bite by shrinking every pool to its first four words: all 124 units are reported short and the
test fails. A unit with no words at all is skipped, because an exam is not built for a unit the bank does
not have. What it cannot see: whether the distractors are good ones - it asks only
that three exist, which is the same question the builder asks.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/exam_pool_probe.mjs'
BUNDLE = '/tmp/exam_pool_bundle.mjs'

PROBE = r"""
import { D, mergeLevelBank } from %(data)s;
import { A2_BANK } from %(a2)s;
import { B1_BANK } from %(b1)s;
import { B2_BANK } from %(b2)s;
import { C1_BANK } from %(c1)s;
import { C2_BANK } from %(c2)s;
import { pickWordItems } from %(exam)s;
import { metBefore } from %(types)s;
[['A2',A2_BANK],['B1',B1_BANK],['B2',B2_BANK],['C1',C1_BANK],['C2',C2_BANK]].forEach(([l,b])=>mergeLevelBank(l,b));
const short = [];
let units = 0;
for (const u of D.units) {
    const pool = (D.vocab || []).filter((w) => w.unit === u.id && w.en && w.ar);
    if (!pool.length) continue;
    units++;
    try {
        pickWordItems(pool, metBefore(u.id), new Set(), 5);
    } catch (e) {
        short.push(u.id + ': ' + String(e.message || e).slice(0, 90));
    }
}
process.stdout.write(JSON.stringify({ units, short: short.slice(0, 6), shortCount: short.length }));
"""


def main():
    files = {'data': 'src/data/index.ts', 'a2': 'src/data/levelA2.ts', 'b1': 'src/data/levelB1.ts',
             'b2': 'src/data/levelB2.ts', 'c1': 'src/data/levelC1.ts', 'c2': 'src/data/levelC2.ts',
             'exam': 'src/UnitExam.tsx', 'types': 'src/types.ts'}
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--loader:.css=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('exam_pool_test: could not bundle\n' + build.stderr[-1200:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('exam_pool_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    if got['shortCount']:
        print('exam_pool_test: %d unit(s) cannot fill five word items fairly, so an exam on them would '
              'throw:' % got['shortCount'])
        for s in got['short']:
            print('  ' + s)
        return 1
    print('exam_pool_test: all %d units can fill five word items fairly, so pickWordItems\' throw cannot '
          'be reached in a shipped build' % got['units'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
