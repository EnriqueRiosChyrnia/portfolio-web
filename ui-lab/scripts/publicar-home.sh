#!/usr/bin/env bash
# Compila el HOME 06 y lo copia a la raíz de un checkout del sitio (por ejemplo, el worktree de main).
# Uso: scripts/publicar-home.sh <raíz-del-sitio>
# Escribe: index.html (reemplaza al anterior), app/ (JS, CSS, fuentes) y media/ (imágenes del home).
# No toca las páginas de proyectos ni assets/. Revisar con `git status` y commitear a mano.
set -euo pipefail
dest="${1:?Indicá la raíz del sitio}"
here="$(cd "$(dirname "$0")/.." && pwd)"
[ -f "$dest/emurv.html" ] || { echo "No parece la raíz del sitio: $dest" >&2; exit 1; }
cd "$here"
npm run build:home
rm -rf "$dest/app" "$dest/media"
cp -R dist-home/app "$dest/app"
cp dist-home/home.html "$dest/index.html"
mkdir -p "$dest/media"
cp -R public/media/. "$dest/media/"
echo "Home copiado a $dest"
