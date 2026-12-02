#!/usr/bin/env bash
# Compila el HOME 06 y la experiencia laboral (Chambito) y los copia a la raíz de un checkout del sitio (por ejemplo, el worktree de main).
# Uso: scripts/publicar-home.sh <raíz-del-sitio>
# Escribe: index.html y experiencia-backend-plataforma.html (reemplazan a los anteriores), app/ (JS, CSS, fuentes, textura kraft) y media/.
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
cp dist-home/experiencia-backend-plataforma.html "$dest/experiencia-backend-plataforma.html"
mkdir -p "$dest/media"
cp -R public/media/. "$dest/media/"
echo "Home y experiencia copiados a $dest"
