"""The progress figure counts lessons in the book, not records in the store.

ProgressScreen read `Object.keys(p.lessons).length` against the catalogue's length, so every record
whose id is not a lesson in the book was counted as a lesson done. A store can hold those: ids written
by an older chunking, and ids the carry wrote from a bank that had only half loaded. One store held 366
records against a course of 170 lessons, and the screen read «٣٦٦ من ١٧٠».

This asks the screen's own lessonsDone() about a store that holds one real record and one stray: the
count is one, not two. Proved to bite by counting the keys again - the case fails and names the number
it read.

What it cannot see: the catalogue itself being wrong. It compares the screen's count against the
lessons it is handed, so a lesson missing from the catalogue is missing from both.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/progress_count_probe.mjs'
BUNDLE = '/tmp/progress_count_bundle.mjs'

PROBE = r"""
import { buildLessons, lessonsDone } from %(chunk)s;
const catalogue = buildLessons();
const real = catalogue[0] ? catalogue[0].id : 'A1U1-L1';
const p = { lessons: { [real]: { score: 8, total: 8, day: '2026-12-30' }, 'C1U9-L9': { score: 8, total: 8, day: '2026-12-30' } } };
process.stdout.write(JSON.stringify({
  records: Object.keys(p.lessons).length,
  counted: lessonsDone(p, catalogue),
  catalogue: catalogue.length,
}));
"""


def main():
    files = {'chunk': 'src/chunk.ts'}
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('progress_count_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('progress_count_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['counted'] != 1:
        fails.append('the figure counted %d of the store\'s %d records as lessons done; only the one '
                     'that is in the book should count' % (got['counted'], got['records']))
    if fails:
        print('progress_count_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('progress_count_test: %d record of %d is a lesson in the book of %d, and the figure says %d'
          % (got['counted'], got['records'], got['catalogue'], got['counted']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
