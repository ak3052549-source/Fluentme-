# The paper proof in the walk harness: what it proved and why it is not in the gate

1 January 2027. The four faults from the independent code review were fixed one commit each. The
first of them - a level paper's pass written by «تم» instead of by the last item, so tapping X on
the result screen threw it away - needed a proof that the fix holds, and a proof that bites: one
that fails on the pre-fix build.

## What was built

A step in the walk harness (`tests/walk_nav.py --proof paper`) that drives the C2 paper, reads
localStorage `fm3` rather than the screen, and asserts three things: the pass is in the store
before «تم» is tapped; tapping X leaves the store unchanged; a reload at twenty answers comes back
at item twenty-one with its answers.

## What it proved

Two of the three, on the current build: all forty items answered 40 of 40, `levels.C2.passed` in
the store before «تم», and the store byte-identical after X. The twenty-answer pass also holds:
the record carries position 20 and its answers.

And one real fault in the instrument, worth keeping: the paper shuffles its item pools and its
options with `Math.random`, so a second build of the paper is a different paper. The first version
of the proof rebuilt the paper to learn which option was the key and then clicked by index - it
scored 8 to 11 of 40 and reported that as an app fault. A deterministic seed in the harness
wrapper, plus an assertion that the stem on screen is the stem the build says it is, fixed it. The
lesson is the one this week kept teaching: an instrument that assumes it shares the app's state
measures something next to the thing.

## Why it is not the gate's check

The reload assertion does not hold. After an in-session reload the store on disk is a store the app
wrote from a blank read - `localStorage` works in the run (a write and delete succeed), the seed is
not a memory fallback, and the store at load is already the smaller one, so the pre-reload writes
did not survive the navigation in this harness. The walker's own run on the live build resumed at
٢١ / ٤٠ with the answers intact, so the app is not the suspect - but "someone else's run says so" is
not evidence I will put in a gate.

Six run cycles produced one finding, and the same proof already exists from the walker's own
sitting. The step is therefore not registered in `scripts/check_content.sh` and the harness change
is reverted. If it is picked up again, start from the store's raw length at load in both passes,
and seed through `localStorage` directly rather than through the app's own dev seed.
