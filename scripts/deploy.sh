#!/usr/bin/env bash
# Deploy, but only from a clean tree.
#
# Twice on 28 December a build carried an uncommitted change to production: the
# say-item work rode out on the font deploy, and listen chaining rode out on the
# error-boundary deploy. Both times "it is not committed" was reported as "it is
# not live", and both times that was false - the deploy built the working tree,
# not the last commit. The lesson is not "remember to commit": it is that the
# deploy must refuse to run from a tree that does not match a commit.
#
# Anything modified, staged, or untracked stops it. Untracked files count because
# the build reads the working directory, so a file nobody committed is a file
# nobody reviewed that is about to ship.
#
#   scripts/deploy.sh "commit message for the built state"
#
# The token is read from the vault file the caller names in CLOUDFLARE_TOKEN_FILE.
set -uo pipefail
cd "$(dirname "$0")/.." || exit 1

if [ -n "$(git status --porcelain)" ]; then
    echo "deploy.sh: the tree is not clean. Commit or stash this first:" >&2
    git status --short >&2
    exit 3
fi

if [ -z "${CLOUDFLARE_API_TOKEN:-}" ]; then
    echo "deploy.sh: CLOUDFLARE_API_TOKEN is not set" >&2
    exit 4
fi

echo "tree is clean at $(git rev-parse --short HEAD)"
npx vite build || exit 5
npx -y wrangler@4 pages deploy dist --project-name=fluentme --commit-dirty=true
