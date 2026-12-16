#!/usr/bin/env bash
# Run after dependency installation. Keep the production build for deployment.
set -euo pipefail

npm run lint
npm run typecheck
npm test
python3 --version
python3 -B -m unittest discover -s scripts -p test_pubmed.py
source_hash=$(node scripts/check-voice.mjs --source-hash)
npm run build
VOICE_SOURCE_HASH="$source_hash" npm run check:voice

# Verify actual HTTP responses, including redirects and missing routes.
node_modules/.bin/next start --hostname 127.0.0.1 --port 3951 &
server=$!
trap 'kill "$server" 2>/dev/null || true; wait "$server" 2>/dev/null || true' EXIT
curl --fail --silent --show-error --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:3951/trust -o /dev/null
kill -0 "$server"
python3 scripts/test_seo.py
