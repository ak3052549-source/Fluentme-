#!/usr/bin/env bash
# Refuses a commit that would ship a seeded review build, or one whose build is
# broken. Two faults this catches, both of which have already happened once:
# committing while devseed.ts still has SEED_ON true from a screenshot run, and
# committing content that does not compile.
set -u
cd "$(dirname "$0")/.." || exit 1

fail() { printf 'precommit: %s\n' "$1" >&2; exit 1; }

# 1. The seed must be off and unset in the file that ships.
on=$(grep -c '^const SEED_ON = false;' src/devseed.ts || true)
[ "$on" = "1" ] || fail "src/devseed.ts is not a shipping build: SEED_ON is not false"
state=$(grep -c '^const SEED_STATE: SeedState | null = null;' src/devseed.ts || true)
[ "$state" = "1" ] || fail "src/devseed.ts is not a shipping build: SEED_STATE is set"

# 2. The seed test that reads the module the same way the app does.
python3 tests/seed_test.py >/tmp/precommit-seed.log 2>&1 || { cat /tmp/precommit-seed.log >&2; fail "tests/seed_test.py failed"; }

# 3. Gloss uniqueness across every unit, because a duplicate gloss shipped in
#    B2U1 and this test was not on any path that ran. It costs about a second.
python3 tests/gloss_unique_test.py >/tmp/precommit-gloss.log 2>&1 || { cat /tmp/precommit-gloss.log >&2; fail "tests/gloss_unique_test.py failed"; }

# 4. The build has to succeed, because that is what the learner loads.
npm run build >/tmp/precommit-build.log 2>&1 || { tail -30 /tmp/precommit-build.log >&2; fail "npm run build failed"; }

printf 'precommit: shipping build clean\n'
