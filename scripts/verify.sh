#!/usr/bin/env bash
# Run after installing dependencies. Use the standard Next.js server output.
set -euo pipefail

# Hosting adapters can move prerendered HTML out of .next before checks
# can read it. Scope this to verification, leaving the deploy build untouched.
unset NEXT_ADAPTER_PATH
# Next.js uses preview hostnames for social images. Test production URLs
# against metadataBase, then let the deploy build use its own preview host.
unset VERCEL_BRANCH_URL VERCEL_URL

npm run lint
npm run typecheck
npm test
npm run check:evidence
npm run check:coverage
python3 -B -m unittest discover -s scripts -p test_pubmed.py
npm run build
npm run check:voice

# Verify actual HTTP responses, including redirects and missing routes.
node_modules/.bin/next start --hostname 127.0.0.1 --port 3951 &
server=$!
trap 'kill "$server" 2>/dev/null || true; wait "$server" 2>/dev/null || true' EXIT
curl --fail --silent --show-error --retry 10 --retry-connrefused --retry-delay 1 http://127.0.0.1:3951/trust -o /dev/null
kill -0 "$server"
python3 scripts/test_seo.py
