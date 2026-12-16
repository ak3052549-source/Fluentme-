# The shape of a B2 unit exam: 13 items, 6 word / 2 grammar / 2 pattern / 3 listen

Decided 16 Dec 2026, with the evidence below. Recorded because the count probe's
old expectation table said every unit except B2U1 should be 5 word / 3 grammar,
and that table was wrong about B2 rather than B2 being wrong about itself.

## The evidence

Three builds of one commit (14fe5d85): build A and build B are two runs against
one compiled build, build C is after deleting the build directory and compiling
again. Across all 66 units, 0 units differed and every one of the 198 readings was
13 items. So the count is deterministic; nothing about it moves between builds.

What differed was the mix, and only inside B2: 34 units held 6 word / 2 grammar /
2 pattern / 3 listen, and six (u19 to u24) held 7 word / 2 grammar / 1 pattern /
3 listen.

## Why 6/2/2/3 for B2

A B2 unit carries 33 to 36 cards, more than the levels below it, so it asks six
vocabulary items where A2 and B1 ask five. The unit pilot tests assert that mix
per unit, which is why the shape is a property of the level and not of a draw.

## Why the six were not a design

They were a content gap, not a builder fault. A B2 unit's exam is served from its
stored `src/data/b2uNNexam.ts`; `buildItems` returns that array directly and the
assembly code never runs for B2. Those six files simply held one pattern item
instead of two, and an extra word item in its place. Each now has a second pattern
item written against that unit's own frame (go back over, light up, go away,
throw out, get up, go in), and one word item was dropped to keep thirteen.

## What now holds it

`tests/exam_count_test.py` reads each unit's expected shape from its own exam file
and fails when the built exam differs, or when the count moves between builds. It
runs in the content gate at twenty builds, with `--runs 200` for the long sweep.
A stored exam that drifts from its level's shape is exactly the fault this file
records, and a probe with a hardcoded table would go on missing it.
