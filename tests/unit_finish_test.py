"""A unit cannot be finished without its lessons, and a unit already finished stays finished.

src/finish.ts computed `lessonsOk` and did not use it: commit 3f634c7d on 28 December replaced
`return lessonsOk && grammarOk && convOk` with a return that left the lessons out, so a unit closed on
words heard, grammar answered, conversations answered and exam passed whatever its lessons said. The
walker's store held five C1 units marked «تم» with no lesson record at all, and the «ابدأ» marker -
which reads lesson records - stayed on their first unplayed lesson.

Two things are pinned here, and they pull in opposite directions on purpose:

  - a unit with everything but its lessons is NOT finished, and is finished once they are played;
  - a unit that the OLD rule closed is not re-opened: migrateClosedUnits writes its lesson records
    once, marked `carried`, the way migrateLessons marks a carried lesson.

It runs the real module against the real data (the C1 bank merged in), so the counts are the tree's
own. Proved to bite by restoring the old return: the first assertion fails and names the unit.

What it cannot see: a unit closed by a path that writes neither lesson records nor any of the four
signals - that unit is simply not finished, which is correct but silent, and no screen says why.
"""
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT = '/tmp/unit_finish_probe.mjs'
BUNDLE = '/tmp/unit_finish_bundle.mjs'

PROBE = r"""
import { D, mergeLevelBank } from %(data)s;
import { C1_BANK } from %(bank)s;
import { unitFinished, unitFinishedLoose, migrateClosedUnits } from %(finish)s;
import { buildLessons } from %(chunk)s;
import { UNIT_TEXTS, UNIT_DIALOGUE } from %(pathmap)s;
mergeLevelBank('C1', C1_BANK);
const u = 'C1U1';
const unit = D.units.find((x) => x.id === u);
const heard = {}; (unit.vocab_ids || []).forEach((id) => { heard[id] = true; });
const steps = {};
D.grammar.filter((g) => g.unit === u).forEach((g) => { steps[g.id] = true; });
const texts = UNIT_TEXTS[u] || (UNIT_DIALOGUE[u] ? [UNIT_DIALOGUE[u]] : []);
texts.forEach((d) => { steps['D:' + d] = true; });
const p = { lessons: {}, heard, steps, units: { [u]: { passed: true } }, levels: {}, xp: 0, streak: 0, lastDay: '2026-12-30' };
const ls = buildLessons().filter((l) => l.unitId === u);
const mig = migrateClosedUnits(p);
const played = { ...p, lessons: {} };
ls.forEach((l) => { played.lessons[l.id] = { score: 8, total: 8, day: '2026-12-30' }; });
process.stdout.write(JSON.stringify({
  lessons: ls.length,
  finishedNew: unitFinished(p, u),
  finishedLoose: unitFinishedLoose(p, u),
  migrated: Object.keys(mig.lessons || {}).length,
  finishedAfterMigration: unitFinished(mig, u),
  allCarried: Object.values(mig.lessons || {}).every((r) => r.carried === true),
  finishedWhenPlayed: unitFinished(played, u),
}));
"""


def main():
    files = {
        'data': 'src/data/index.ts', 'bank': 'src/data/levelC1.ts', 'finish': 'src/finish.ts',
        'chunk': 'src/chunk.ts', 'pathmap': 'src/pathmap.ts',
    }
    probe = PROBE % {k: json.dumps(os.path.join(ROOT, v)) for k, v in files.items()}
    open(SCRIPT, 'w', encoding='utf-8').write(probe)
    build = subprocess.run(['npx', 'esbuild', SCRIPT, '--bundle', '--format=esm', '--platform=node',
                            '--loader:.mp3=empty', '--loader:.png=empty', '--loader:.woff2=empty',
                            '--define:import.meta.env={"BASE_URL":"/"}', '--outfile=' + BUNDLE],
                           cwd=ROOT, capture_output=True, text=True)
    if build.returncode != 0:
        print('unit_finish_test: could not bundle\n' + build.stderr[-900:])
        return 1
    run = subprocess.run(['node', BUNDLE], cwd=ROOT, capture_output=True, text=True)
    if run.returncode != 0:
        print('unit_finish_test: node failed\n' + run.stderr[-900:])
        return 1
    got = json.loads(run.stdout)
    fails = []
    if got['finishedLoose'] is not True:
        fails.append('the fixture does not close the unit under the old rule, so the rest proves nothing')
    if got['finishedNew'] is not False:
        fails.append('a unit with its words, grammar, conversations and exam done but no lesson played '
                     'is reported FINISHED - the lessons are not in the rule')
    if got['finishedWhenPlayed'] is not True:
        fails.append('the unit is not finished after its %d lessons are played' % got['lessons'])
    if got['migrated'] != got['lessons']:
        fails.append('the migration wrote %d of %d lesson records for a unit the old rule closed'
                     % (got['migrated'], got['lessons']))
    if not got['allCarried']:
        fails.append('a migrated lesson record is not marked carried, so it looks like work the learner did')
    if got['finishedAfterMigration'] is not True:
        fails.append('the unit is not finished after the migration, so a learner was told they had it '
                     'and the app now disagrees')
    if fails:
        print('unit_finish_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('unit_finish_test: %d lessons - not finished without them, finished with them, and a unit the '
          'old rule closed is carried, not re-opened' % got['lessons'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
