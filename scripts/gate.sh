#!/usr/bin/env bash
# The one gate. Content checks, then the type checker, then the build, in that
# order, with one exit status.
#
# This exists because "check_content; npx tsc && git commit" ran the check and
# threw its exit status away three times in one night: the && bound to tsc, not to
# the check. One script means one status and nothing to bind wrongly.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "== check_content"
bash scripts/check_content.sh

echo "== tsc"
npx tsc --noEmit

echo "== build"
npx vite build > /tmp/gate-build.log 2>&1 || { tail -20 /tmp/gate-build.log; exit 1; }
grep -q "built in" /tmp/gate-build.log || { tail -20 /tmp/gate-build.log; exit 1; }

echo "== gate: all three passed"
