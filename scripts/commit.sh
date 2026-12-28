#!/usr/bin/env bash
# Commit, but only after the gate passes.
#
#   scripts/commit.sh "the message"           # or: scripts/commit.sh --file MSGFILE
#
# The rule this replaces was discipline: run the gate, then commit if it is green.
# Twice in two days a commit went in red anyway - once because the gate's output
# was grepped and its exit status thrown away, once because the commit ran after a
# loop over the ranges instead of being conditional on it. A rule that depends on
# remembering is a rule that fails on the day it matters, so the condition lives
# here: every range must exit zero, and the commit is the last thing that happens.
#
# Nothing is grepped. A range's exit status is the only thing consulted, because a
# slice counts only when its own summary line says it passed, and gate_half.sh
# already decides that.
#
# Hooks cannot do this job in this sandbox: git runs here with
# core.hooksPath=/dev/null, the same reason scripts/push.sh exists. This script is
# the guard, and it is the only way a commit should be made.
#
# The eight ranges take longer than one shell call, and a killed call must not be
# mistaken for a pass, so progress is recorded per staged tree: a run that is
# interrupted picks up at the next range, and the record is thrown away the moment
# the staged content changes or a range fails. A commit is only ever made with all
# eight ranges recorded green against the exact tree being committed.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

if [ $# -eq 0 ]; then
    echo "usage: scripts/commit.sh \"message\" | scripts/commit.sh --file PATH" >&2
    exit 2
fi

if [ "$1" = "--file" ]; then
    [ $# -ge 2 ] || { echo "commit.sh: --file needs a path" >&2; exit 2; }
    msg_file="$2"
    [ -f "$msg_file" ] || { echo "commit.sh: no such file $msg_file" >&2; exit 2; }
    shift 2
else
    msg_file="$(mktemp)"
    printf '%s\n' "$1" > "$msg_file"
    shift
fi

if git diff --cached --quiet; then
    echo "commit.sh: nothing staged, refusing to make an empty commit" >&2
    exit 2
fi

tree="$(git write-tree)" || exit 1
state_dir="/tmp/commit-gate"
mkdir -p "$state_dir"
state="$state_dir/$tree.passed"
if [ -f "$state_dir/current" ] && [ "$(cat "$state_dir/current")" != "$tree" ]; then
    rm -f "$state_dir"/*.passed
fi
printf '%s\n' "$tree" > "$state_dir/current"
touch "$state"

RANGES="1-5 6-10 11-18 19-19 20-55 56-110 111-165 166-222"
for r in $RANGES; do
    if grep -qx "$r" "$state"; then
        echo "commit.sh: range $r already green on this tree"
        continue
    fi
    a="${r%%-*}"
    b="${r##*-}"
    bash scripts/gate_half.sh "$a" "$b"
    rc=$?
    if [ "$rc" -ne 0 ]; then
        rm -f "$state"
        echo "commit.sh: gate range $a-$b exited $rc - nothing committed" >&2
        exit 1
    fi
    printf '%s\n' "$r" >> "$state"
done

# The walk, both seeds, on every commit. The deep screens are split across the two seeds and
# neither can reach all three, so a lesson-path failure shows only in the full seed and an
# exam-path failure only in the done seed; running one of them by choice would leave half the
# app unwatched. 27 December 2026, after the walk turned out to have skipped its deep screens
# in two of its three modes while reporting a pass.
if ! grep -qx walk "$state"; then
    bash scripts/gate_walk.sh
    rc=$?
    if [ "$rc" -ne 0 ]; then
        rm -f "$state"
        echo "commit.sh: the walk exited $rc - nothing committed" >&2
        exit 1
    fi
    printf 'walk\n' >> "$state"
fi

git commit -F "$msg_file" "$@"
rc=$?
rm -f "$state"
exit $rc
