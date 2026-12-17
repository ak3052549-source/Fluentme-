#!/bin/bash
# Is a launched gate still unaccounted for? Read this before new work.
set -u
marker=/tmp/gate-marker
root="$(cd "$(dirname "$0")/.." && pwd)"
if [ ! -f "$marker" ]; then
  echo "gate_check: no launch outstanding"
  exit 0
fi
log=$(sed -n 's/^log=//p' "$marker")
echo "gate_check: a gate was launched and is unaccounted for"
cat "$marker"
if [ -f "$log" ]; then
  echo "--- last lines of $log"
  tail -5 "$log"
fi
echo "--- HEAD"
git -C "$root" log -1 --format='%h %s'
echo "--- working tree"
git -C "$root" status --short | head -10
echo "Delete $marker once the commit lands or the failure is understood."
