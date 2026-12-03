#!/usr/bin/env bash
# Demo fallback when GitHub Actions is slow: cut the next release candidate
# from origin/main by hand. CircleCI builds the tag and Flux rolls it out, as
# with auto-release. If auto-release tags first, the push fails and nothing
# changes.
set -euo pipefail
git fetch -q --tags origin main
last=$(git tag --list 'v*.*.*-rc.*' | sort -V | tail -n 1)
next="${last%.*}.$(( ${last##*.} + 1 ))"
git tag "$next" origin/main
git push origin "$next"
echo "pushed $next at $(git rev-parse --short origin/main)"
