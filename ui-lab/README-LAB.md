# Laboratorio UI (`ui-lab/`)

Sandbox aislado para probar shadcn/ui, Magic UI, React Bits y Motion sin tocar el portfolio
estático (HTML/CSS/JS puros en la raíz del repo). Vive en la rama `experiment/ui-lab`, dentro del
worktree `portfolio-ui-lab`. Nada de esto se publica: el deploy sale de `main`.

## Stack

| Pieza | Versión | Notas |
|---|---|---|
| Vite | 8.4.0 | `npm run dev` / `npm run build` |
| React | 19.3.1 | |
| TypeScript | 7.0.2 | TS 7 no admite `baseUrl`; el alias `@/*` usa solo `paths` |
| Tailwind CSS | 4.3.5 | vía `@tailwindcss/vite`, sin `tailwind.config` |
| shadcn (CLI + MCP) | 4.23.1 | devDependency local, estilo `radix-nova`, base color `neutral` |
| Motion | 14.14.0 | `motion/react` para React, `motion` para JS puro |

Registros en `components.json`: `@shadcn` (implícito), `@magicui`, `@react-bits`.

## Aislamiento

- `.npmrc` apunta la caché npm a `ui-lab/.cache/npm`; Vite usa `ui-lab/.cache/vite`. Ambas están
  en `.gitignore`. `npx shadcn@latest ...` también usa esa caché.
- `node_modules` propio, no compartido con ningún otro checkout.
- MCP declarado en `ui-lab/.mcp.json` (alcance de proyecto). Solo se carga si Claude Code se abre
  dentro de `ui-lab/`. No hay MCP global.
- `.claude/settings.local.json` (ignorado por git) guarda si el MCP está activado o no.

## Comandos (`./lab.sh <comando>`, desde `ui-lab/`)

| Comando | Qué hace | ¿Reiniciar Claude Code? |
|---|---|---|
| `claude` | Abre Claude Code dentro del sandbox | — |
| `start` | Servidor de desarrollo en `http://localhost:5180/` (solo 127.0.0.1) | No |
| `stop` | Detiene ese servidor | No |
| `mcp-off` | Desactiva el MCP shadcn | **Sí** |
| `mcp-on` | Reactiva el MCP shadcn | **Sí** |
| `status` | Rama, servidor, MCP, versiones, disco | No |
| `clean-cache` | Borra la caché npm/vite del sandbox | No |
| `remove` | Elimina worktree y rama (pide escribir `ELIMINAR`) | Cerrar Claude antes |

También requieren reiniciar Claude Code: editar `.mcp.json` y cambiar los registros de
`components.json` si querés que el MCP los vea en una sesión ya abierta.

La primera vez que abras Claude Code en `ui-lab/`, va a pedir confiar en la carpeta. Eso lo
guarda Claude Code en `~/.claude.json` (no lo podemos evitar desde el proyecto).

## Pasar a 21st.dev más adelante

Los componentes que se agreguen quedan como código propio en `src/components/`, y Motion es una
dependencia normal. Para cambiar de integración: `./lab.sh mcp-off` (o borrar la entrada
`shadcn` de `.mcp.json`), agregar el MCP de 21st.dev en ese mismo `.mcp.json` con su clave en una
variable de entorno (nunca en git) y reiniciar Claude Code. Los componentes y Motion no se tocan.
