#!/usr/bin/env bash
# Extracts the KawanHuni logo (binary assets are not committed via the GitHub
# content API; they live inside the design archive in the repository root).
# Usage: bash scripts/extract-logo.sh   (run from kawanhuni-app/)
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

ARCHIVE=$(ls ../stitch_complete_project_build_under_20MB.tar.xz 2>/dev/null || true)
if [ -z "$ARCHIVE" ]; then
  echo "Design archive not found at repo root. Place it next to this directory and re-run." >&2
  exit 1
fi
TMP=$(mktemp -d)
tar -xJf "$ARCHIVE" -C "$TMP" stitch_complete_project_build/logo_kawanhuni/screen.jpeg
mkdir -p public app
cp "$TMP/stitch_complete_project_build/logo_kawanhuni/screen.jpeg" public/logo.jpg
cp "$TMP/stitch_complete_project_build/logo_kawanhuni/screen.jpeg" app/icon.jpg
rm -rf "$TMP"
echo "✓ public/logo.jpg + app/icon.jpg extracted from the design archive."
