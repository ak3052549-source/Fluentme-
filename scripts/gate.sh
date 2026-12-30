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
# --noUnusedLocals is on because this codebase's signature bug is a value that is computed and never
# read: finish.ts computed lessonsOk and did not use it, so units closed without their lessons; App.tsx
# computed cOk for the conversation row and no row read it; UnitExam filtered a "fair" distractor pool
# nothing then used. Each one read like part of a rule that was not there. The flag turns that class
# into a build failure. It was 148 errors when the cleanup started on 30 December and none now.
npx tsc --noEmit --noUnusedLocals

echo "== build"
npx vite build > /tmp/gate-build.log 2>&1 || { tail -20 /tmp/gate-build.log; exit 1; }
grep -q "built in" /tmp/gate-build.log || { tail -20 /tmp/gate-build.log; exit 1; }

echo "== gate: all three passed"
