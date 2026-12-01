#!/bin/sh
# Rebuild the code graph, community names and agent wiki in graphify-out/.
# Usage: npm run graph   (or: sh scripts/graph-refresh.sh)
set -e
cd "$(dirname "$0")/.."

if ! command -v graphify >/dev/null 2>&1; then
  echo "graphify is not installed. Install it with: uv tool install graphifyy" >&2
  exit 1
fi

# Use the Python interpreter graphify itself runs on, so its modules import.
PYTHON=$(head -n 1 "$(command -v graphify)" | sed 's/^#!//')
exec "$PYTHON" scripts/graph-refresh.py
