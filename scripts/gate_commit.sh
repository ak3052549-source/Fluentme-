#!/bin/sh
# The gate must gate. Commit through this, not through git commit.
#
# `bash scripts/gate.sh | tail` reports tail's status, not the gate's, and that is
# how B2U1 was committed with 70 drifted clip sets while the gate had failed. Git
# hooks are disabled in this environment (core.hooksPath is pinned to /dev/null on
# the command line), so a pre-commit hook cannot enforce it. This script does: it
# runs the gate, keeps its status, prints the end of the log, and commits only when
# the gate passed.
#
# Usage: scripts/gate_commit.sh -m "message" [-a] [paths...]
set -u
log=$(mktemp)
if ! bash scripts/gate.sh > "$log" 2>&1; then
    echo "gate FAILED - nothing committed. The end of the gate log:" >&2
    tail -30 "$log" >&2
    rm -f "$log"
    exit 1
fi
tail -3 "$log"
rm -f "$log"
git add -A
exec git commit "$@"
