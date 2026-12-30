"""The carry writes nothing for a unit whose words are only partly here.

A level's words arrive as a chunk. If the carry runs while that chunk is half merged - or against a
store whose bank loaded with some words missing - buildLessons builds a different set of lessons for the
unit than the catalogue has: fewer of them, or the same count split differently by the fallback
chunking. The records written then carry ids nothing else knows, which is how one store reached 366
lesson records against a course of 170 lessons.

So the carry compares the number of lessons it built for a unit with the number that unit has when its
whole word list is present, and writes nothing when they disagree.

This removes three of one unit's words from the bank and asks the carry to run: that unit gets no
records, and the units beside it still get theirs. Proved to bite by removing the count guard - the
first case fails and names the unit that was written from a half-merged bank.

What it cannot see: a bank that arrives complete but split into different stretches than the catalogue
has. The count would agree and the ids would not, and nothing here looks at that.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/carry_partial_probe.mjs'
BUNDLE = '/tmp/carry_partial_bundle.mjs'

PROBE = r"""
import { D, mergeLevelBank } from %(data)s;
import { C1_BANK } from %(bank)s;
import { migrateClosedUnits } from %(finish)s;
import { buildLessons } from %(chunk)s;
mergeLevelBank('C1', C1_BANK);
const unit = 'C1U5';
const before = buildLessons().filter((l) => l.unitId === unit).map((l) => l.id);
// Take three of the unit's words out of the bank: this is what a half-merged chunk looks like to
// buildLessons, which resolves ids against the words it can see.
const gone = new Set(((D.units || []).find((u) => u.id === unit) || {}).vocab_ids.slice(0, 3));
for (let i = D.vocab.length - 1; i >= 0; i--) { if (gone.has(D.vocab[i].id)) D.vocab.splice(i, 1); }
const store = () => ({ lessons: {}, heard: {}, steps: {}, units: {},
  levels: { C1: { passed: true, day: '2026-12-20', route: 'exam' } }, xp: 0, streak: 0, lastDay: '2026-12-30' });
const carried = migrateClosedUnits(store());
const ids = Object.keys(carried.lessons || {});
process.stdout.write(JSON.stringify({
  catalogueBefore: before.length,
  writtenForUnit: ids.filter((id) => id.indexOf(unit + '-L') === 0).length,
  writtenElsewhere: ids.filter((id) => id.indexOf(unit + '-L') !== 0).length,
}));
"""


def main():
    files = {'data': 'src/data/index.ts', 'bank': 'src/data/levelC1.ts', 'finish': 'src/finish.ts',
             'chunk': 'src/chunk.ts'}
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('carry_partial_bank_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('carry_partial_bank_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['catalogueBefore'] == 0:
        fails.append('the fixture unit has no lessons even before its words are removed, so the case '
                     'proves nothing')
    if got['writtenForUnit']:
        fails.append('the carry wrote %d records for a unit whose words were only partly in the bank'
                     % got['writtenForUnit'])
    if got['writtenElsewhere'] == 0:
        fails.append('the carry wrote nothing for any other unit, so the guard is refusing the whole '
                     'level rather than the unit it cannot build')
    if fails:
        print('carry_partial_bank_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('carry_partial_bank_test: a unit with three words missing from the bank gets no records, and '
          'the %d units beside it still get theirs' % got['writtenElsewhere'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
