"""A reload must not take work away, and an exam in progress must survive one.

Two faults, both found by the walk on 30 December.

C1 unit 5: five lesson nodes finished, header 25 of 170, xp 34185; a plain reload gave 20 of 170
and 12%. The records were in the store - the words and grammar rows still read done - but
migrateLessons() called every record for a unit whose vocabulary had not loaded yet stale, and
the next save wrote the loss down. A level's words are fetched on demand, so at boot only the
learner's own level is loaded.

The unit exam: a reload mid-exam sent the learner home with the position gone. The item order is
stable per unit now, so a saved position is a saved question.

This reads the wiring, not the browser: it cannot prove a phone's storage behaves, only that the
guards and the field are where the fix put them.
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding='utf-8') as f:
        return f.read()


def main():
    fails = []
    chunk = read('src', 'chunk.ts')
    progress = read('src', 'progress.ts')
    exam = read('src', 'UnitExam.tsx')
    app = read('src', 'App.tsx')

    if 'export function unitsWithWords' not in chunk:
        fails.append('chunk.ts: nothing asks which units have their words before calling a record stale')
    if 'loaded.has(unitOf(id))' not in chunk:
        fails.append('chunk.ts: migrateLessons can still drop a record for a unit that has not loaded')
    if '!loaded.has(unitOf(id))' not in chunk:
        fails.append('chunk.ts: a record for an unloaded unit is not kept')

    if 'exams: Record<string, { i: number; score: number; day: string; v?: number }>' not in progress:
        fails.append('progress.ts: no field for an exam in progress')
    # The blank record, read as a set of fields rather than as a sentence. This was anchored to
    # 'exams: {} };' - the end of the literal - and adding a field after it failed the check for a
    # reason that had nothing to do with exams. A fresh record has an exams map; that is the fact.
    blank = progress[progress.find('const blank: Progress = {'):]
    blank = blank[:blank.find('};') + 2]
    if 'exams: {}' not in blank:
        fails.append('progress.ts: a fresh record has no exams map')
    if 'closed: {}' not in blank:
        fails.append('progress.ts: a fresh record has no closure record')
    if progress.count('next.exams = next.exams || {};') != 2:
        fails.append('progress.ts: an old snapshot is not given an exams map on load')

    if 'resume?: { i: number; score: number }' not in exam:
        fails.append('UnitExam.tsx: the exam cannot be given a position')
    # The position is written on every checked item except the last: there is nothing left to resume
    # there, and a position written at the end is one the save's union keeps after the scoring deletes
    # it - which is how a re-sit came back at «١٣ / ١٣» and scored «١٤ من ١٣». 31 December.
    # 31 December: the checkpoint is written after every answered item now, the last one included, so a
    # finished sitting never leaves a position one answer behind the score on the screen.
    # 1 January 2027: this asserted the call's shape. It asserts the named checkpoint now, so a
    # rewrite that keeps the behaviour - a position written on every checked item - keeps this.
    if 'checkpointItem(i + 1, finalScore);' not in exam:
        fails.append('UnitExam.tsx: the position is not written when an item is checked - the item '
                     'no longer goes through checkpointItem()')
    if 'deal = seedFrom(unitId);' not in exam:
        fails.append('UnitExam.tsx: the deal is not seeded by the unit, so a position means nothing')

    if 'resume={(p.exams || {})[examUnit]}' not in app:
        fails.append('App.tsx: the exam is not given its saved position')
    # 31 December: a finished exam no longer deletes its record. save() unions the exams map, so a deleted
    # key came back from the stored copy and the next sitting resumed at the last item. It zeroes the record
    # instead, which the union can keep and which src/examSitting.ts reads as "start at item one".
    if 'delete exams[u];' in app:
        fails.append('App.tsx: a finished exam deletes its position, which the save unions back')
    if app.count('[u]: { i: 0, score: 0, day: today(), v: SITTING_VERSION }') < 2:
        fails.append('App.tsx: a finished exam leaves its position behind, on a pass and on a fail')

    for f in fails:
        print('  ' + f)
    print('reload_keeps_work_test: %d fault(s). It reads the wiring: whether a browser keeps the '
          'store is a walker\'s question, not this one.' % len(fails))
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
