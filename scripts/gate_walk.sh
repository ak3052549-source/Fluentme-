#!/usr/bin/env bash
# The seeded walk, both seeds, for every commit - in three steps.
#
# The deep screens are split across two seeds and neither seed can reach all three: a lesson
# circle is walkable only while a lesson is undone, and a unit exam is enabled only when every
# lesson, grammar point and conversation in the unit is done. So the full seed walks a lesson
# and the level paper, and the done seed walks the unit exam and the level paper. A failure in
# the lesson path shows up only in the first and a failure in the exam path only in the second,
# which is why running one of them by choice would leave half the app unwatched.
#
# 27 December 2026: until today the walk ran its deep screens only in the 'full' seed and the
# other seeds printed NOT OPENED and passed, so this was not being checked at all.
#
# 29 December 2026: the walk is three steps, not one - build, then the full seed, then the done
# seed - because the whole thing outgrew one shell call and a gate that cannot finish gets
# skipped. commit.sh records each step against the tree, so an interrupted commit resumes at the
# step it stopped on. Each seed builds its own copy: the walker clears its work directory when a
# run finishes, so a build shared between two seeds is gone by the time the second one starts
# (found the hard way at 10:39, when walk-done failed on a missing dist).
#
#   bash scripts/gate_walk.sh build|full|done|all
set -u
cd "$(dirname "$0")/.." || exit 1
step="${1:-all}"
rc=0
if [ "$step" = build ] || [ "$step" = all ]; then
    echo 'walk: building the copy for the done seed'
    python3 tests/walk_nav.py --depth --build-only || { echo 'gate_walk.sh: the build failed' >&2; exit 1; }
fi
if [ "$step" = full ] || [ "$step" = all ]; then
    echo 'walk: full seed (lesson and level paper)'
    python3 tests/walk_nav.py --depth --seeded A1 || rc=1
    [ "$rc" -ne 0 ] && { echo 'gate_walk.sh: the full seed failed' >&2; exit 1; }
fi
if [ "$step" = done ] || [ "$step" = all ]; then
    echo 'walk: done seed (unit exam and level paper)'
    python3 tests/walk_nav.py --depth --seeded --done --no-build A1 || rc=1
    [ "$rc" -ne 0 ] && { echo 'gate_walk.sh: the done seed failed' >&2; exit 1; }
fi
[ "$step" = all ] && echo 'walk: both seeds walked their screens'
exit 0
