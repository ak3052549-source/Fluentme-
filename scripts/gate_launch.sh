#!/bin/bash
# Launch the gate detached and leave a marker the next run cannot miss.
#
# The gate's full suite runs past two minutes, so it cannot be waited on inside
# one command call. Running it detached works, but a run that ends between the
# launch and the log leaves an uncommitted tree and nothing says so. This script
# writes the marker before it launches, so the next run sees the marker first and
# reads the log before touching new work.
#
#   scripts/gate_launch.sh <message-file> [log-file]
#   scripts/gate_check.sh        # at the start of a run: read the marker, or say there is none
set -u
msg="${1:?usage: gate_launch.sh <message-file> [log-file]}"
log="${2:-/tmp/gate.log}"
marker=/tmp/gate-marker
root="$(cd "$(dirname "$0")/.." && pwd)"
printf 'log=%s\nstarted=%s\nmsg=%s\nroot=%s\n' "$log" "$(date -Is)" "$msg" "$root" > "$marker"
setsid bash -c "cd '$root' && bash scripts/gate_commit.sh -F '$msg' > '$log' 2>&1" < /dev/null > /dev/null 2>&1 &
disown
echo "launched; marker at $marker, log at $log"
