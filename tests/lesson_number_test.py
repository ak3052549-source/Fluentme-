"""A lesson's number does not depend on what has loaded.

buildLessons numbered lessons with a running counter over the units whose words were in the bank, so
the number a lesson carried changed the moment another level's bank landed: C1 unit 23 read «درس ٣٩٢»
where three levels had arrived and would have read ١٣٣ on a device where they had not. A number that
moves is a number the learner cannot use to find a lesson again.

The number is now counted from the units' own authored word lists, which are in the eager unit lists.
This checks that a lesson's number is the same before and after two more levels' banks land, and that
the numbers only ever go up through the book.

Proved to bite by putting the running counter back: the first case fails and names the unit whose
numbers moved. What it cannot see: a unit whose authored word list is edited - the numbers after it
shift on purpose, because the book changed, and nothing here would tell you it did.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/lesson_number_probe.mjs'
BUNDLE = '/tmp/lesson_number_bundle.mjs'

PROBE = r"""
import { D, mergeLevelBank } from %(data)s;
import { A2_BANK } from %(a2)s;
import { C1_BANK } from %(c1)s;
import { buildLessons } from %(chunk)s;
const first = buildLessons().map((l) => l.unitId + ':' + l.n);
mergeLevelBank('A2', A2_BANK);
mergeLevelBank('C1', C1_BANK);
const after = buildLessons().map((l) => l.unitId + ':' + l.n);
const kept = first.filter((x) => after.indexOf(x) >= 0).length;
const moved = after.filter((x) => { const u = x.split(':')[0]; return first.some((y) => y.split(':')[0] === u) && first.indexOf(x) < 0; });
const all = buildLessons();
const monotonic = all.every((l, i) => i === 0 || l.n > all[i - 1].n);
const c22 = all.filter((l) => l.unitId === 'C1U22').map((l) => l.n);
const c23 = all.filter((l) => l.unitId === 'C1U23').map((l) => l.n);
process.stdout.write(JSON.stringify({ before: first.length, kept, moved: moved.slice(0, 5), monotonic, c22, c23 }));
"""


def main():
    files = {'data': 'src/data/index.ts', 'a2': 'src/data/levelA2.ts', 'c1': 'src/data/levelC1.ts',
             'chunk': 'src/chunk.ts'}
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('lesson_number_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('lesson_number_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['moved']:
        fails.append('a lesson changed its number when another level loaded: %s' % ', '.join(got['moved']))
    if not got['monotonic']:
        fails.append('the numbers do not only go up through the book')
    if got['c23'] and got['c22'] and got['c23'][0] != got['c22'][-1] + 1:
        fails.append('C1 unit 23 starts at %d and unit 22 ends at %d, so the numbers have a gap where a '
                     'lesson was skipped' % (got['c23'][0], got['c22'][-1]))
    if fails:
        print('lesson_number_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('lesson_number_test: %d lessons keep their numbers when two more banks land, the numbers only '
          'go up, and C1 unit 23 follows unit 22 at %d' % (got['before'], got['c23'][0] if got['c23'] else 0))
    return 0


if __name__ == '__main__':
    sys.exit(main())
