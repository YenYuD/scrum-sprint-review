#!/usr/bin/env bash
# Pull your PRs into raw/prs.json via the gh CLI, then rebuild the dashboard.
# Adapt REPO / AUTHOR / SINCE to your own setup.
set -euo pipefail
cd "$(dirname "$0")/.."

REPO="your-org/your-app"
AUTHOR="your-github-handle"
SINCE="2024-01-01"

gh search prs \
  --author="$AUTHOR" --repo="$REPO" --created=">=$SINCE" \
  --json number,title,state,createdAt,closedAt,url,repository --limit 100 > raw/prs.json

node scripts/build-data.js
echo "Updated raw/prs.json and rebuilt data/data.js"

# Two-account tip: if the repo is only searchable with a different gh account than the one you
# normally use, fetch that account's token for the search without switching your active account:
#   GH_TOKEN=$(gh auth token -u <other-account>) gh search prs ...
