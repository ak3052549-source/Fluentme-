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

# Every staged path has to be named in the message. Twice a slice from an earlier run was still staged
# when the next slice was staged, and it rode along under a message that did not mention it - the second
# time a report said the typed-row fixes had landed when they had not. The message is written before the
# staged list is read, so the check has to live here: print what is staged, and refuse to commit a path
# the message does not name. A rule that depends on remembering the staged list is a rule that fails on
# the day it matters.
staged="$(git diff --cached --name-only)"
unnamed=""
while IFS= read -r f; do
    [ -n "$f" ] || continue
    if ! grep -qF -- "$f" "$msg_file" && ! grep -qF -- "$(basename "$f")" "$msg_file"; then
        unnamed="$unnamed $f"
    fi
done <<EOF_STAGED
$staged
EOF_STAGED
if [ -n "$unnamed" ]; then
    echo "commit.sh: staged and not named in the message:$unnamed" >&2
    echo "commit.sh: name every staged path in the message, or unstage it - nothing committed" >&2
    exit 2
fi
echo "commit.sh: staged, and every path is named in the message:"
printf '%s\n' "$staged" | sed 's/^/  /'

tree="$(git write-tree)" || exit 1
state_dir="/tmp/commit-gate"
mkdir -p "$state_dir"
state="$state_dir/$tree.passed"
if [ -f "$state_dir/current" ] && [ "$(cat "$state_dir/current")" != "$tree" ]; then
    rm -f "$state_dir"/*.passed
fi
printf '%s\n' "$tree" > "$state_dir/current"
touch "$state"

# Slices of at most ten tests. A fifty-five test slice stopped fitting inside one
# shell call on 29 December, once the box was at its storage cap and the build-heavy tests
# cost a minute each; a slice that cannot finish gets skipped, and a record assembled from
# two smaller runs is not a record of the slice. More rows, each one true.
RANGES="1-10 11-20 21-30 31-40 41-50 51-60 61-70 71-80 81-90 91-100 101-110 111-120 121-130 131-140 141-150 151-160 161-170 171-180 181-190 191-200 201-210 211-220 221-230 231-240 241-281"

# The harness asserts its own coverage before it runs anything. RANGES is written by
# hand and the test list is not, so the table falls behind: on 28 December it ended at
# 220 while the list had reached 222, and a full commit would have reported green
# without ever running the newest test. That is the fault this gate exists to prevent,
# one level up, and it is worse there because every future test would be skipped the
# same way. So: ask check_content.sh how many tests it has, and refuse to commit
# unless the ranges cover 1..n exactly.
total="$(bash scripts/check_content.sh --count 2>/dev/null)"
case "$total" in
    ''|*[!0-9]*)
        echo "commit.sh: could not read the test count from check_content.sh - nothing committed" >&2
        exit 1;;
esac
cov="$(printf '%s\n' $RANGES | awk -v n="$total" '
    { split($0, p, "-"); for (i = p[1]; i <= p[2]; i++) c[i] = 1; if (p[2] > m) m = p[2] }
    END { miss = ""; for (i = 1; i <= n; i++) if (!(i in c)) miss = miss " " i
          printf "%s|%d\n", miss, m }')"
missing="${cov%%|*}"
covered_to="${cov##*|}"
if [ -n "$missing" ]; then
    echo "commit.sh: RANGES does not cover test index(es):$missing - the list has $total tests. Add them to RANGES; nothing committed" >&2
    exit 1
fi
if [ "$covered_to" != "$total" ]; then
    echo "commit.sh: RANGES covers up to $covered_to but the list has $total tests - the range table is stale, nothing committed" >&2
    exit 1
fi
echo "commit.sh: coverage ok - RANGES cover all $total tests in the list"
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
# Three steps, not one. The whole walk outgrew a single shell call, and a gate that cannot
# finish inside one gets skipped - which is the fault this file exists to prevent. The build is
# done once and both seeds walk the same copy, and each step is recorded so an interrupted
# commit resumes at the step it stopped on.
for step in walk-full walk-build walk-done walk-day1; do
    if grep -qx "$step" "$state"; then
        echo "commit.sh: $step already green on this tree"
        continue
    fi
    bash scripts/gate_walk.sh "${step#walk-}"
    rc=$?
    if [ "$rc" -ne 0 ]; then
        rm -f "$state"
        echo "commit.sh: $step exited $rc - nothing committed" >&2
        exit 1
    fi
    printf '%s\n' "$step" >> "$state"
    # The full seed ends by clearing the walker's work directory, so a build that
    # was recorded before it is a build that no longer exists. Keeping its marker
    # made an interrupted commit resume at walk-done with no dist to walk and fail
    # on a missing directory - a step recorded green on work that had been deleted.
    if [ "$step" = walk-full ]; then
        grep -v -e '^walk-build$' -e '^walk-done$' "$state" > "$state.tmp" || true
        mv "$state.tmp" "$state"
    fi
done

git commit -F "$msg_file" "$@"
rc=$?
rm -f "$state"
exit $rc
