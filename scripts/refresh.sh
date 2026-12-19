#!/usr/bin/env bash
# Update-Pipeline: aktuellen Stand vom Remote holen (Branch `static`).
# Server (Core) pusht nie zu GitHub — alle Änderungen kommen von hier.
set -euo pipefail

cd "$(dirname "$0")/.."

git fetch origin
git merge --ff-only origin/static

echo "✓ Stand aktuell (origin/static). Für neue Daten: npm run refresh:github · Service-Status: npm run probe"