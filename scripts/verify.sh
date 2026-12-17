#!/usr/bin/env bash
# setup-testing: two-tier
set -euo pipefail
cd "$(dirname "$0")/.."
export NEXT_TELEMETRY_DISABLED=1
# Call local binaries directly: npx can fall back to an unrelated package named "tsc".
BIN=node_modules/.bin

# Fast tier (Stop hook, every turn): typecheck + lint. There are no quick tests yet.
"$BIN/tsc" --noEmit
"$BIN/eslint" --ext .ts,.tsx .

if [ "${VERIFY_LEVEL:-full}" != "fast" ]; then   # unknown values run full
  # Writes to .next, so stop `npm run dev` first.
  "$BIN/next" build
  PORT=$(node -e 'const s=require("net").createServer().listen(0,()=>{console.log(s.address().port);s.close()})')
  export PORT
  "$BIN/playwright" test
fi
