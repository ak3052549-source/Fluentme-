#!/usr/bin/env bash
# Run a slice of the gate's content checks, same invocation as check_content.sh.
# The gate is split into four slices of content checks plus tsc+build, because one
# process runs past the shell call limit. Every check in scripts/check_content.sh
# appears in exactly one slice: the slices are index ranges over its own list.
# Usage: bash scripts/gate_half.sh START END   (1-based, inclusive)
set -u
cd /downloads/fluentme-a1 || exit 1
start=$1; end=$2
# The slice comes from check_content.sh itself, so the list has one home.
# Every run keeps its own log directory. These used to be one file per test,
# overwritten on every run: when the 166-227 slice failed once on 29 December and
# passed on the next two runs, the failing log had already been replaced and there
# was nothing left to read. A failure is only diagnosable if its log outlives the
# next run, so the log is kept per run and the ten newest runs are kept.
LOGDIR="/tmp/content-logs/$(date +%Y%m%d-%H%M%S)-$$-$start-$end"
mkdir -p "$LOGDIR" || exit 1
ls -1dt /tmp/content-logs/*/ 2>/dev/null | tail -n +41 | xargs -r rm -rf
mapfile -t tests < <(bash scripts/check_content.sh --list)
# One gate run at a time, same reason as check_content.sh. Taken after the list is
# read so that reading the list is never blocked.
exec 9>/tmp/gate-run.lock
flock -w 600 9 || { printf 'gate_half: another gate run still holds /tmp/gate-run.lock\n' >&2; exit 1; }
fail=0
i=0
for t in "${tests[@]}"; do
  i=$((i+1))
  [ $i -lt $start ] && continue
  [ $i -gt $end ] && break
  name="${t%@*}"; args=""
  [ "$t" != "$name" ] && args="--runs 20 --units ${t#*@}"
  if python3 "tests/$name.py" $args >"$LOGDIR/$t.log" 2>&1; then
    printf 'ok   %s\n' "$t"
  else
    printf 'FAIL %s\n' "$t"
    # The problem first, then the tail. A failing test prints its problems before
    # its summary lines, and eight lines of summary is enough to push a one-line
    # problem out of the window entirely - level_exam_test once failed with
    # "1 problem(s)" and no problem text anywhere in the log, which sent me looking
    # for a flake that did not exist. The indented lines are the problems.
    grep -E '^  ' "$LOGDIR/$t.log" | head -12
    tail -8 "$LOGDIR/$t.log"
    printf 'log: %s\n' "$LOGDIR/$t.log"
    fail=1
  fi
done
echo "half $start-$end: $([ $fail -eq 0 ] && echo GREEN || echo FAILED) of ${#tests[@]} tests total"
exit $fail
