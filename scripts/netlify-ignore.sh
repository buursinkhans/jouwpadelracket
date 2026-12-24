#!/usr/bin/env bash
# Netlify "ignore" command (netlify.toml). Exit 0 = skip the build, exit 1 = build. When in doubt: build.
# Saves Netlify credits, which are shared with the hockey site.
set -u

build() { echo "netlify-ignore: bouwen ($1)"; exit 1; }
skip() { echo "netlify-ignore: overslaan ($1)"; exit 0; }

if [ -n "${INCOMING_HOOK_TITLE:-}" ] || [ -n "${INCOMING_HOOK_URL:-}" ]; then
  build "build hook"
fi

# With DAILY_BUILD_ONLY=1 in Netlify a push to main does not build production; the workflow
# "Geplande publicatie" builds at most once a day through the build hook. Previews are not affected.
if [ "${DAILY_BUILD_ONLY:-}" = "1" ] && [ "${CONTEXT:-}" = "production" ]; then
  skip "productie bouwt via de build hook"
fi

base="${CACHED_COMMIT_REF:-}"
head="${COMMIT_REF:-}"
if [ -z "$base" ] || [ -z "$head" ] || [ "$base" = "$head" ]; then
  build "geen vorige build om mee te vergelijken"
fi
if ! changed=$(git diff --name-only --no-renames "$base" "$head" 2>/dev/null) || [ -z "$changed" ]; then
  build "geen vergelijking mogelijk"
fi

while IFS= read -r file; do
  case "$file" in
    docs/* | .github/* | README.md | AGENTS.md | CLAUDE.md | *.test.ts | *.test.tsx) ;;
    *) build "$file raakt de site" ;;
  esac
done <<< "$changed"

skip "alleen docs, workflows of tests gewijzigd"
