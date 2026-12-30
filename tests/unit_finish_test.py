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

The third: a LEVEL whose record says passed but whose units have no lesson records. That one cost the
walker the whole path - the bar counts a level done only when its record says passed and every unit of
it is finished, so A1..B2 passed with A1's lessons half recorded put the bar back on A1 and drew a
padlock on A2..C2. The migration carries those units too.

What it cannot see: a unit closed by a path that writes neither lesson records nor any of the four
signals - that unit is simply not finished, which is correct but silent, and no screen says why. And a
level whose units are not in the loaded bank at all: nothing can carry a lesson record for a unit the
app cannot see, so the bar stays where the migration left it until that bank loads.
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
import { levelState } from %(levelbar)s;
mergeLevelBank('C1', C1_BANK);
const u = 'C1U1';
const unit = D.units.find((x) => x.id === u);
const heard = {}; (unit.vocab_ids || []).forEach((id) => { heard[id] = true; });
const steps = {};
D.grammar.filter((g) => g.unit === u).forEach((g) => { steps[g.id] = true; });
const texts = UNIT_TEXTS[u] || (UNIT_DIALOGUE[u] ? [UNIT_DIALOGUE[u]] : []);
texts.forEach((d) => { steps['D:' + d] = true; });
const p = { lessons: {}, heard, steps, units: {}, levels: {}, xp: 0, streak: 0, lastDay: '2026-12-30' };
// The same store once the unit's exam has been passed: the record says the unit is behind the learner,
// and it stays behind them even if the step records it was earned on are lost - which is what the
// merge wipe did to unit 22, shutting unit 23 behind work the learner had done.
const passedRecord = { ...p, units: { [u]: { passed: true, day: '2026-12-30' } } };
const ls = buildLessons().filter((l) => l.unitId === u);
const mig = migrateClosedUnits(passedRecord);
const played = { ...passedRecord, lessons: {} };
ls.forEach((l) => { played.lessons[l.id] = { score: 8, total: 8, day: '2026-12-30' }; });
// Two stores. The first is a level passed by its paper with nothing else under it: the loose rule
// cannot close its units, so only the level clause can carry them. The second is the walker's own
// shape - A1 fully done but only some of its lessons recorded - and the bar's answer on it.
const paper = { lessons: {}, heard: {}, steps: {}, units: {},
  levels: { A1: { passed: true, route: 'paper', day: '2026-12-20' } }, xp: 0, streak: 0, lastDay: '2026-12-30' };
const a1ids = new Set(D.units.filter((x) => (x.level || 'A1') === 'A1').map((x) => x.id));
const a1ls = buildLessons().filter((l) => a1ids.has(l.unitId));
const paperMig = migrateClosedUnits(paper);
const paperCarried = Object.values(paperMig.lessons || {}).filter((r) => r.carried === true).length;
const a1u = {}; const a1h = {}; const a1s = {};
D.units.filter((x) => (x.level || 'A1') === 'A1').forEach((x) => {
  (x.vocab_ids || []).forEach((id) => { a1h[id] = true; });
  D.grammar.filter((g) => g.unit === x.id).forEach((g) => { a1s[g.id] = true; });
  (UNIT_TEXTS[x.id] || (UNIT_DIALOGUE[x.id] ? [UNIT_DIALOGUE[x.id]] : [])).forEach((d) => { a1s['D:' + d] = true; });
  a1u[x.id] = { passed: true };
});
const kept = {};
a1ls.slice(0, 10).forEach((l) => { kept[l.id] = { score: 8, total: 8, day: '2026-12-28' }; });
const walker = { lessons: kept, heard: a1h, steps: a1s, units: a1u,
  levels: { A1: { passed: true }, A2: { passed: true }, B1: { passed: true }, B2: { passed: true } },
  xp: 0, streak: 0, lastDay: '2026-12-30', placement: '', placed: false };
const barBefore = levelState(walker);
const walkerFixed = migrateClosedUnits(walker);
const barAfter = levelState(walkerFixed);
process.stdout.write(JSON.stringify({
  a1Lessons: a1ls.length,
  a1Recorded: Object.keys(kept).length,
  paperLessons: a1ls.length,
  paperCarried: paperCarried,
  paperLoose: unitFinishedLoose(paper, (a1ls[0] || {}).unitId || ''),
  barBeforeCurrent: barBefore.current,
  barBeforeDoneA1: barBefore.done.A1,
  barAfterCurrent: barAfter.current,
  barAfterDoneA1: barAfter.done.A1,
  lessons: ls.length,
  finishedNew: unitFinished(p, u),
  finishedByRecord: unitFinished(passedRecord, u),
  finishedLoose: unitFinishedLoose(passedRecord, u),
  migrated: Object.keys(mig.lessons || {}).length,
  finishedAfterMigration: unitFinished(mig, u),
  allCarried: Object.values(mig.lessons || {}).every((r) => r.carried === true),
  finishedWhenPlayed: unitFinished(played, u),
}));
"""


def main():
    files = {
        'data': 'src/data/index.ts', 'bank': 'src/data/levelC1.ts', 'finish': 'src/finish.ts',
        'chunk': 'src/chunk.ts', 'pathmap': 'src/pathmap.ts', 'levelbar': 'src/LevelBar.tsx',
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
    if got['finishedByRecord'] is not True:
        fails.append('a unit whose exam is recorded as passed is not finished, so losing its step '
                     'records shuts the next unit behind work the learner did')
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
    # The level clause. Nothing under this level closes by the loose rule, so if records appear they
    # came from the level's own record - and without the clause this count is zero.
    if got['paperLoose'] is not False:
        fails.append('the paper fixture closes its unit under the loose rule, so the level clause is '
                     'not what is being measured')
    if got['paperCarried'] != got['paperLessons']:
        fails.append('a level whose record says passed carried %d of its %d lesson records - the '
                     'learner was told they had the level and their units now say otherwise'
                     % (got['paperCarried'], got['paperLessons']))
    # The bar half: the walker's shape, A1 fully done with ten of its lessons recorded.
    if got['barBeforeCurrent'] != 'C1':
        fails.append('the walker fixture no longer reproduces the lock-out (bar said %s), so the '
                     'assertion below proves nothing' % got['barBeforeCurrent'])
    if got['barAfterDoneA1'] is not True:
        fails.append('a level whose units were all done is still not done after the migration')
    if got['barAfterCurrent'] != 'C1':
        fails.append('the bar sits on %s after the migration, so a learner whose record says A1..B2 '
                     'are passed is not standing on C1' % got['barAfterCurrent'])
    if fails:
        print('unit_finish_test: %d problem(s)' % len(fails))
        for f in fails:
            print('  ' + f)
        return 1
    print('unit_finish_test: %d lessons - not finished without them, finished with them, a unit the old '
          'rule closed is carried, and a passed level whose units have no records (%d of %d recorded) '
          'is carried too - the bar sits on %s, the level above the ones the record says he has'
          % (got['lessons'], got['a1Recorded'], got['a1Lessons'], got['barAfterCurrent']))
    return 0


if __name__ == '__main__':
    sys.exit(main())
