#!/usr/bin/env bash
# Run a slice of the gate's content checks, same invocation as check_content.sh.
# The gate is split into four slices of content checks plus tsc+build, because one
# process runs past the shell call limit. Every check in scripts/check_content.sh
# appears in exactly one slice: the slices are index ranges over its own list.
# Usage: bash scripts/gate_half.sh START END   (1-based, inclusive)
set -u
cd /downloads/fluentme-a1 || exit 1
start=$1; end=$2
mapfile -t tests < <(python3 - <<'PY'
import re
s=open('scripts/check_content.sh',encoding='utf-8').read()
block=s[s.find('for t in \\'):s.find('\ndo\n')]
names=[n.strip().rstrip('\\').strip() for n in block.split('\n')[1:]]
print('\n'.join(n for n in names if n))
PY
)
fail=0
i=0
for t in "${tests[@]}"; do
  i=$((i+1))
  [ $i -lt $start ] && continue
  [ $i -gt $end ] && break
  name="${t%@*}"; args=""
  [ "$t" != "$name" ] && args="--runs 20 --units ${t#*@}"
  if python3 "tests/$name.py" $args >"/tmp/content-$t.log" 2>&1; then
    printf 'ok   %s\n' "$t"
  else
    printf 'FAIL %s\n' "$t"
    # The problem first, then the tail. A failing test prints its problems before
    # its summary lines, and eight lines of summary is enough to push a one-line
    # problem out of the window entirely - level_exam_test once failed with
    # "1 problem(s)" and no problem text anywhere in the log, which sent me looking
    # for a flake that did not exist. The indented lines are the problems.
    grep -E '^  ' "/tmp/content-$t.log" | head -12
    tail -8 "/tmp/content-$t.log"; fail=1
  fi
done
echo "half $start-$end: $([ $fail -eq 0 ] && echo GREEN || echo FAILED) of ${#tests[@]} tests total"
exit $fail
