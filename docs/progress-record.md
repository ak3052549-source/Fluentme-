# What "closed" means, and why it is stored

31 December 2026. A design note, written before any code, for the shape the parent chose: **A, with the
new-work addition.**

## The fault this exists to prevent

Two numbers on one screen disagreed. The header said B1 was 11 per cent done; all nine of B1's unit cards
were ticked, each with six to eight rows still outstanding. Both numbers came from the same facts and
neither could see the other:

- the tick comes from `unitFinished` (`src/finish.ts`), which returns true the moment the unit's **passed
  record** is set, whatever its rows now read;
- the percentage counts units with no steps left (`src/App.tsx:934`), read from the **step records**.

A wipe of the step records and not the passed records produces exactly that screen. The deeper fault is
not the wipe: it is that closure is *derived twice, by two rules, from facts that can arrive
independently*. Two derivations of one truth drift. The same shape appeared six hours earlier when the
level counter counted one unit as done and unfinished at once.

So closure stops being derived. It is recorded once, and everything reads the record.

## The record

```
p.closed[unitId] = {
  day: '2026-12-31',            // the day the unit was closed
  rows: { 'W:C2U5': 1, ... },   // the rows the unit had that day
}
```

Written once, by the same place that closes a unit today (the unit exam passing, or the last row being
done, whichever the rule already uses). Never rewritten by a content change.

Each row carries the day it entered the course:

```
grammar point, card, dialogue, exam  ->  since: '2026-12-31'
```

Rows that predate the field are read as `since` = the course's start, so nothing that already exists
becomes new the day this ships.

## What each number reads

- **The tick on a unit card**: `p.closed[unitId]` exists.
- **The level percentage**: closed units / units in the level, from `p.closed`.
- **The lesson count line**: unchanged — it counts current lesson records against current lessons, and it
  is labelled as lessons, so it can move without the level number moving.
- **Outstanding rows**: rows not done that are not newer than the unit's closure day. A row newer than the
  closure is **new**, not outstanding.

The tick and the percentage now read one fact, so they cannot disagree.

## Where «جديد» surfaces

A marker inside a unit card is invisible to a learner who has no reason to open a unit he has finished, so
the new work has to be offered where he already looks:

- **the dashboard**, under the mission button, as one line: «في وحدات أتممتها عمل جديد» with the count and
  a button that opens the first new row. This is the same place the app already tells him what to do next,
  which is the only place he is guaranteed to meet.
- **the unit card**, the row itself marked «جديد» with the day it arrived, so that opening it from the
  dashboard lands somewhere that explains itself.

Nothing else changes: the level percentage does not move, the unit does not reopen, and the line is not a
task - it can be ignored, and it disappears when the new rows are done.

## The migration's two conditions

- **Idempotent**: it writes a record only for a unit that has none, so a second run changes nothing.
- **Conservative**: it closes only a unit that is finished under the current rule (`unitFinished`). A
  repair that can close a unit a learner has not finished is worse than the fault it repairs.

## The repair, and why `rows` carries the fix

The walker's evidence dates the fault: every level walked before 29 December lost its step records and kept
its passed records - A1 all 9 units, A2 all 8, B1 all 9, B2 all 40 - while C1 and C2, walked on 31
December, are clean. Inside a unit the pattern is identical: the words row is unwritten, every grammar,
review and listen row is locked behind it, and the unit exam carries its done mark and is enabled. The exam
survived; the rows did not. That is what a migration which cannot carry a level with no records leaves
behind.

So the closure record's `rows` is not bookkeeping, it is the repair. A unit closed from a surviving passed
record has its rows unwritten, and those rows are neither done nor newer than the closure day - so without
`rows` the card would go on saying «٦ خطوات فاضلة» after the repair. With it, the unit closed **with those
keys**, and **a row in that list is done whatever the store says about it.** The card closes because the
record says it closed, which is the whole point of storing the fact.

## The three cases

**1. A row is added to a closed unit.** The unit stays closed. The percentage does not move. The new row
appears on the unit's card marked «جديد» with the day it arrived, and opens like any other row. It is
offered, not imposed: it is not counted as outstanding, it does not gate the next unit, and the learner is
never asked to redo anything to clear it.

**2. A unit's word list changes.** Its lesson ids change. The unit stays closed, because closure is a
record and not a count of current lessons. The old lesson records are kept rather than deleted, marked
superseded, so a later migration can still carry them by their words. The lesson count line may fall —
that is honest, it is counting lessons — but the level percentage does not.

**3. A lesson id changes entirely (re-chunking).** Same as 2. The closure record keeps the row keys it
closed with, which is what lets a future migration answer "was this unit closed?" without re-deriving it
from a chunking that no longer exists.

## Migration, once

On first read after this ships, for every unit that is finished under the current rule, write
`closed[unitId] = { day: p.lastDay || today, rows: <current row keys> }`. That freezes today's truth
instead of re-deriving it tomorrow. A unit that is not finished gets no record, because there is nothing
to preserve.

For the walker's B1: the passed records survived and the step records did not, so units 1-8 can be closed
from their passed records in the same pass — `unitFinished` already treats a passed record as closure, so
the migration will write them without asking anyone to redo work. Unit 9 is closed tonight and gets its
record the same way. **This is a repair of a store, not of a rule, and it is a separate decision from this
note.**

## What this does not fix

- It does not make a lost record reappear. It makes the *next* content change unable to take work away.
- It does not decide what a learner sees for a row that was **removed** from a unit he had closed. Nothing
  in the tree removes rows today; when something does, that is its own question.
- It does not touch the exam rule. A paper authored after a unit was finished already does not reopen it
  (`finish.ts`, the exam clause), which is this same idea applied to one row.

## Why stored rather than derived

The reason is in the fault: two derivations of one truth will drift, and each will be confident. A stored
fact can be wrong once, in one place, and be repaired; a derived one is wrong in every place that reads
it, in different ways, and no single fix reaches all of them.
