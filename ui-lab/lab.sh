#!/usr/bin/env bash
# Administración del laboratorio UI (sandbox ui-lab/ dentro del worktree portfolio-ui-lab).
# Todo queda dentro del worktree: sin instalaciones globales, sin servicios permanentes.
set -euo pipefail

LAB_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WORKTREE="$(cd "$LAB_DIR/.." && pwd)"
BRANCH="experiment/ui-lab"
PORT="${LAB_PORT:-5180}"
PID_FILE="$LAB_DIR/.cache/dev.pid"
LOG_FILE="$LAB_DIR/.cache/dev.log"
SETTINGS="$LAB_DIR/.claude/settings.local.json"
export npm_config_cache="$LAB_DIR/.cache/npm"

running_pid() { [[ -f "$PID_FILE" ]] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null && cat "$PID_FILE"; }

case "${1:-help}" in
  claude)   # Abre Claude Code dentro del sandbox (carga .mcp.json del laboratorio)
    cd "$LAB_DIR" && exec claude ;;
  start)    # Inicia el servidor de desarrollo en segundo plano (solo 127.0.0.1)
    if pid=$(running_pid); then echo "Ya está corriendo (PID $pid): http://localhost:$PORT/"; exit 0; fi
    mkdir -p "$LAB_DIR/.cache"; cd "$LAB_DIR"
    nohup npx vite --host 127.0.0.1 --port "$PORT" --strictPort >"$LOG_FILE" 2>&1 &
    echo $! >"$PID_FILE"; sleep 2
    if running_pid >/dev/null; then echo "Servidor iniciado: http://localhost:$PORT/  (log: $LOG_FILE)"; else echo "No arrancó, ver $LOG_FILE"; exit 1; fi ;;
  stop)     # Detiene el servidor de desarrollo
    if pid=$(running_pid); then kill "$pid"; rm -f "$PID_FILE"; echo "Servidor detenido (PID $pid)."; else rm -f "$PID_FILE"; echo "No había servidor corriendo."; fi ;;
  mcp-off)  # Desactiva el MCP shadcn para este laboratorio (requiere reiniciar Claude Code)
    mkdir -p "$(dirname "$SETTINGS")"; printf '{\n  "disabledMcpjsonServers": ["shadcn"]\n}\n' >"$SETTINGS"
    echo "MCP shadcn desactivado. Reiniciá Claude Code para aplicarlo." ;;
  mcp-on)   # Reactiva el MCP shadcn (requiere reiniciar Claude Code)
    mkdir -p "$(dirname "$SETTINGS")"; printf '{\n  "enabledMcpjsonServers": ["shadcn"]\n}\n' >"$SETTINGS"
    echo "MCP shadcn activado. Reiniciá Claude Code para aplicarlo." ;;
  status)   # Estado del laboratorio
    echo "Worktree : $WORKTREE"
    echo "Rama     : $(git -C "$WORKTREE" branch --show-current)"
    echo "Repo     : $(git -C "$WORKTREE" rev-parse --path-format=absolute --git-common-dir)"
    echo "Cambios  : $(git -C "$WORKTREE" status --porcelain | wc -l | tr -d ' ') archivo(s) sin commitear"
    if pid=$(running_pid); then echo "Servidor : corriendo (PID $pid) http://localhost:$PORT/"; else echo "Servidor : detenido"; fi
    if grep -q disabledMcpjsonServers "$SETTINGS" 2>/dev/null; then echo "MCP      : desactivado"; elif grep -q enabledMcpjsonServers "$SETTINGS" 2>/dev/null; then echo "MCP      : activado"; else echo "MCP      : pendiente de aprobación en Claude Code"; fi
    echo "Motion   : $(node -p "require('$LAB_DIR/node_modules/motion/package.json').version" 2>/dev/null || echo 'no instalado')"
    echo "shadcn   : $(node -p "require('$LAB_DIR/node_modules/shadcn/package.json').version" 2>/dev/null || echo 'no instalado')"
    echo "Disco    : $(du -sh "$LAB_DIR" | cut -f1) (sandbox, incluye node_modules y caché)" ;;
  clean-cache) # Borra la caché npm/vite del sandbox (se regenera sola si hace falta)
    rm -rf "$LAB_DIR/.cache/npm" "$LAB_DIR/.cache/vite"; echo "Caché eliminada." ;;
  remove)   # Elimina el worktree y la rama experimental (irreversible para lo no commiteado)
    ORIG="$(dirname "$(git -C "$WORKTREE" rev-parse --path-format=absolute --git-common-dir)")"
    echo "Se eliminará el worktree $WORKTREE y la rama $BRANCH (repo: $ORIG)."
    read -r -p "Escribí ELIMINAR para confirmar: " ok; [[ "$ok" == "ELIMINAR" ]] || { echo "Cancelado."; exit 1; }
    "$0" stop || true
    cd "$ORIG"
    git worktree remove --force "$WORKTREE"
    git branch -D "$BRANCH"
    git worktree prune
    echo "Laboratorio eliminado. dev y main no se tocaron." ;;
  *)
    sed -n 's/^  \([a-z-]*\))[^#]*# \(.*\)/  \1\t\2/p' "$0" | expand -t 14 ;;
esac
