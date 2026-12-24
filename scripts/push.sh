#!/usr/bin/env bash
# Push, but only after the navigation walk passes.
#
# The same guard as .githooks/pre-push, as a command, because this sandbox runs every git command
# with `-c core.hooksPath=/dev/null` - hooks are disabled here no matter what .git/config says. So on
# this machine the guard has to be the command, and on a normal checkout the hook does the same job.
#
#   scripts/push.sh <remote> <refspec>
set -euo pipefail
cd "$(dirname "$0")/.." || exit 1
echo "push: walking the navigation first - build plus six levels, about 3.5 minutes"
log=/tmp/walk-nav-push.log
python3 tests/walk_nav.py | tee "$log"
# The push record carries its own proof: one line per level, and the total.
echo "push: walk record"
grep -E '^(A1|A2|B1|B2|C1|C2): ' "$log" || true
echo "push: the walk passed, pushing"
git push "$@"
