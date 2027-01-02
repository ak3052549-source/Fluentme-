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

## Why it was not the gate's check, and what that diagnosis got wrong

On 1 January the reload assertion did not hold. After an in-session reload the store on disk was
the smaller one: `localStorage` worked in the run (a write and a delete both succeeded), so the
reading was that the seed had never reached disk or that a memory fallback had taken over, and that
the store at load was already the smaller one.

That diagnosis was wrong, and the wrong part is worth naming because it points at the app. The
harness's own seed wrapper writes `fm3` on every page load, inside `ensureLevel(level).then(...)`.
A reload therefore re-seeded the store over the answers, and the paper reopened at item one because
the store had been replaced, not because the app lost it. The evidence that looked like a
memory-fallback signature was a store the harness had just rewritten.

Corrected 2 January, by reading the wrapper rather than by running it again: the seeding call has no
guard, so every load seeds. The fix, if the walk ever needs a reload inside a seeded run, is to seed
by identity - a `sessionStorage` key holding the seed parameters, re-seeded only when they differ -
and not by a boolean, because the walk reuses one tab with different seed parameters and a boolean
would silently stop seeding the second run, which would look like a pass.

## The proof, in the gate as of 2 January

`tests/paper_reload_proof.py` measures the assertion without the wrapper: it takes the state the
walk harness produces once (`?level=C2&seed=done`), writes that state into the plain build where
nothing rewrites it on load, answers twenty items by clicking the first option, then reloads and
comes back in the way a learner would - dashboard, the mission button - and reads both the store and
the item counter.

Result on the build of 2 January: the paper opens at ١ / ٤٠, the store records `i = 20` with twenty
answers, and after the reload the store still records `i = 20` with twenty answers and the paper
reopens at ٢١ / ٤٠. PASS. The app-side fix that makes it hold is `LevelSitting` with its version
guard in `src/LevelExam.tsx`, `onStep` on every pick, and `src/App.tsx` reading and writing
`p.exams['level:' + levelExam]` (commit b0add282).

What the proof may not conclude: that a phone's storage behaves like this browser's, or that a
sitting survives the browser being closed and reopened. It is a reload in one tab. The twenty
answers are the first option every time, so the score it produces means nothing and is not asserted.
