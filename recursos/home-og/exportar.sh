#!/usr/bin/env bash
# Exporta og-home-mesa-v1.html a JPG 1200 × 627 y deja una vista a 320 px para revisar.
# Uso: recursos/home-og/exportar.sh [carpeta-de-salida]
# Por defecto: ui-lab/public/media en la rama de trabajo (experiment/ui-lab) o media/ en la raíz del sitio (main).
# Requiere chrome-headless-shell (Playwright) o Google Chrome, y Python con Pillow.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
if [ -n "${1:-}" ]; then out="$1"
elif [ -d "$here/../../ui-lab/public/media" ]; then out="$here/../../ui-lab/public/media"
else out="$here/../../media"; fi
chrome="${CHROME:-$(ls -d "$HOME"/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-mac-arm64/chrome-headless-shell 2>/dev/null | tail -1)}"
[ -x "$chrome" ] || chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
tmp="$(mktemp -d)"
"$chrome" --headless --hide-scrollbars --force-device-scale-factor=1 --allow-file-access-from-files \
  --window-size=1200,627 --virtual-time-budget=3000 \
  --screenshot="$tmp/og.png" "file://$here/og-home-mesa-v1.html" >/dev/null 2>&1
python3 - "$tmp/og.png" "$out/og-home-mesa-v1.jpg" "$here/og-home-mesa-v1-320.png" <<'PY'
import sys
from PIL import Image
src, jpg, small = sys.argv[1:4]
im = Image.open(src).convert("RGB")
assert im.size == (1200, 627), im.size
im.save(jpg, "JPEG", quality=88, optimize=True, progressive=True)
im.resize((320, round(627 * 320 / 1200)), Image.LANCZOS).save(small)
print(jpg, Image.open(jpg).size)
PY
rm -rf "$tmp"
