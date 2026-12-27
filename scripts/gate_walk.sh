#!/usr/bin/env bash
# The seeded walk, both seeds, for every commit.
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
set -u
cd "$(dirname "$0")/.." || exit 1
rc=0
echo 'walk: full seed (lesson and level paper)'
python3 tests/walk_nav.py --depth --seeded A1 || rc=1
if [ "$rc" -ne 0 ]; then
    echo 'gate_walk.sh: the full seed failed' >&2
    exit 1
fi
echo 'walk: done seed (unit exam and level paper)'
# No --no-build: the walker clears its work directory when it finishes, so the second run
# builds its own copy rather than reading a dist that is no longer there.
python3 tests/walk_nav.py --depth --seeded --done A1 || rc=1
if [ "$rc" -ne 0 ]; then
    echo 'gate_walk.sh: the done seed failed' >&2
    exit 1
fi
echo 'walk: both seeds walked their screens'
exit 0
