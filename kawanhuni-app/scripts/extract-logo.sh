#!/usr/bin/env bash
# Extracts the KawanHuni logo + generates PWA icons (binary assets are not
# committed via the GitHub content API; they live inside the design archive
# in the repository root).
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
mkdir -p public app public/icons
cp "$TMP/stitch_complete_project_build/logo_kawanhuni/screen.jpeg" public/logo.jpg
cp "$TMP/stitch_complete_project_build/logo_kawanhuni/screen.jpeg" app/icon.jpg
rm -rf "$TMP"

# PWA icons (192/512 + maskable) from the logo — requires Python + Pillow.
if command -v python3 >/dev/null 2>&1 && python3 -c "import PIL" 2>/dev/null; then
  python3 - <<'PYEOF'
from PIL import Image

logo = Image.open("public/logo.jpg").convert("RGB")

def make(size, maskable=False):
    if maskable:
        bg = Image.new("RGB", (size, size), (9, 36, 92))  # #09245C deep navy
        inner = logo.resize((int(size * 0.78), int(size * 0.78)), Image.LANCZOS)
        bg.paste(inner, ((size - inner.width) // 2, (size - inner.height) // 2))
        return bg
    return logo.resize((size, size), Image.LANCZOS)

make(192).save("public/icons/icon-192.png", optimize=True)
make(512).save("public/icons/icon-512.png", optimize=True)
make(512, maskable=True).save("public/icons/maskable-512.png", optimize=True)
PYEOF
  echo "✓ public/logo.jpg + app/icon.jpg extracted; PWA icons generated."
else
  echo "⚠ Logo extracted, but Pillow not found — run 'pip install Pillow' and re-run to generate PWA icons." >&2
fi
