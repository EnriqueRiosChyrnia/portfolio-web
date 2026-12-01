// Pantallas reales de cada proyecto, con los textos publicados en el sitio:
// - Ryguasu: ryguasu.html + assets/i18n/ryguasu.dict.js (s00.fig*, infra.diagram.*)
// - EmuRV: emurv.html + assets/i18n/emurv.dict.js (s08.f1, f2, f6, f7)
// - Fil-Grama: fil-grama-report.html + assets/i18n/fil-grama-report.dict.js (s08.fig1, fig3, fig4, infra.diagram.*)
// No agregar pantallas ni textos que no estén publicados.

import { MEDIA, type Lang, type Project } from '@/content'

type L = Record<Lang, string>

export interface Screen {
  /** Imagen grande para el visor */
  src: L
  /** Miniatura para las hojas de la carpeta */
  thumb: L
  /** Diagrama vectorial (se muestra entero, sobre papel) o captura de pantalla */
  kind: 'shot' | 'diagram'
  title: L
  caption: L
  alt: L
}

const same = (s: string): L => ({ en: s, es: s })
const shot = (name: string) => ({ src: same(`${MEDIA}v6/${name}.jpg`), thumb: same(`${MEDIA}v6/${name}-t.jpg`), kind: 'shot' as const })
const diagram = (name: string) => {
  const src = { en: `${MEDIA}v6/${name}-en.svg`, es: `${MEDIA}v6/${name}-es.svg` }
  return { src, thumb: src, kind: 'diagram' as const }
}

export const SCREENS: Record<Project['id'], Screen[]> = {
  ryguasu: [
    {
      ...shot('ryguasu-pos'),
      title: { en: 'POS in use, sale in progress', es: 'POS en uso, venta en curso' },
      caption: {
        en: 'A ticket with products by code and by weight (scale), total in Gs. — and top right, “Offline — 3 sales queued”: the till keeps selling without internet.',
        es: 'Ticket con productos por código y por peso (balanza), total en Gs. — y arriba a la derecha, “Sin conexión — 3 ventas en cola”: la caja sigue vendiendo sin internet.',
      },
      alt: {
        en: 'Ryguasu POS: quick-sale screen with a ticket loaded, total in Guaraníes and an offline indicator with queued sales',
        es: 'POS de Ryguasu: pantalla de venta rápida con un ticket cargado, total en Guaraníes e indicador de sin conexión con ventas en cola',
      },
    },
    {
      ...diagram('ryguasu-infra'),
      title: { en: 'Infrastructure', es: 'Infraestructura' },
      caption: {
        en: 'Ryguasu infrastructure: Cloudflare Pages and API ingress, Fly Machines, managed Postgres, and encrypted R2 backups.',
        es: 'Infraestructura de Ryguasu: Cloudflare Pages y entrada de la API, Fly Machines, Postgres administrado y backups cifrados en R2.',
      },
      alt: {
        en: 'Ryguasu infrastructure: Cloudflare Pages and API ingress, Fly Machines, managed Postgres, and encrypted R2 backups.',
        es: 'Infraestructura de Ryguasu: Cloudflare Pages y entrada de la API, Fly Machines, Postgres administrado y backups cifrados en R2.',
      },
    },
  ],
  emurv: [
    {
      ...shot('emurv-principal'),
      title: { en: 'Main view', es: 'Vista principal' },
      caption: {
        en: 'Editor on the left, machine on the right. Registers are always visible and come first; Memory folds; Debug starts collapsed and reveals itself the moment you set your first breakpoint.',
        es: 'Editor a la izquierda, máquina a la derecha. Registros está siempre a la vista y va primero; Memoria se pliega; Depuración arranca plegada y se revela sola apenas ponés el primer breakpoint.',
      },
      alt: {
        en: 'EmuRV main window: toolbar, file tabs, editor with the executing line highlighted and a breakpoint, and the Screen, Registers, Memory and Debug panels, console and status bar',
        es: 'Ventana principal de EmuRV: barra de herramientas, pestañas de archivos, editor con la línea en ejecución resaltada y un breakpoint, y los paneles de Pantalla, Registros, Memoria y Depuración, consola y barra de estado',
      },
    },
    {
      ...shot('emurv-crt'),
      title: same('Retro-CRT'),
      caption: {
        en: "Amber phosphor and scanlines. The editor's syntax colours follow the theme tokens too — CodeMirror reads the same variables.",
        es: 'Fósforo ámbar y líneas de barrido. Los colores de sintaxis del editor también siguen los tokens del tema — CodeMirror lee las mismas variables.',
      },
      alt: {
        en: 'EmuRV with the Retro-CRT theme: amber phosphor on black with scanlines',
        es: 'EmuRV con el tema Retro-CRT: fósforo ámbar sobre negro con líneas de barrido',
      },
    },
    {
      ...shot('emurv-lecciones'),
      title: { en: 'Ten lessons', es: 'Diez lecciones' },
      caption: {
        en: 'Registers → arithmetic → memory → conditionals → loops → functions and the stack → syscalls → multi-file → MMIO and real time → traps, your first mini-kernel. Opening one loads its code into the editor.',
        es: 'Registros → aritmética → memoria → condicionales → bucles → funciones y pila → syscalls → multi-archivo → MMIO y tiempo real → traps, tu primer mini-kernel. Abrir una carga su código en el editor.',
      },
      alt: {
        en: "EmuRV lessons modal: two-column curriculum with the lesson list and progress bar on the left and the selected lesson's objectives on the right",
        es: 'Modal de lecciones de EmuRV: currículo a dos columnas con la lista y la barra de progreso a la izquierda y los objetivos de la lección elegida a la derecha',
      },
    },
    {
      ...shot('emurv-temas'),
      title: { en: 'Build your own', es: 'Armá el tuyo' },
      caption: {
        en: 'One colour control per token — surfaces, text, accent, states and editor syntax — with live preview, export/import as JSON, and a contrast warning that informs without blocking: it is your theme.',
        es: 'Un control de color por token — superficies, texto, acento, estados y sintaxis del editor — con preview en vivo, exportar e importar como JSON, y un aviso de contraste que informa sin bloquear: es tu tema.',
      },
      alt: {
        en: 'EmuRV theme editor: a colour control per design token, with a live preview and a WCAG AA contrast warning',
        es: 'Editor de temas de EmuRV: un control de color por design token, con preview en vivo y un aviso de contraste WCAG AA',
      },
    },
  ],
  filgrama: [
    {
      ...shot('filgrama-dashboard'),
      title: { en: 'Client dashboard', es: 'Dashboard del cliente' },
      caption: {
        en: 'Reach, interactions, engagement and followers, over the history the daily job built.',
        es: 'Alcance, interacciones, engagement y seguidores, sobre el historial que armó el job diario.',
      },
      alt: {
        en: 'Client dashboard in Fil-Grama with reach, interactions, engagement and follower metrics',
        es: 'Dashboard de cliente en Fil-Grama con métricas de alcance, interacciones, engagement y seguidores',
      },
    },
    {
      ...shot('filgrama-comparar'),
      title: { en: 'Compare accounts', es: 'Comparar cuentas' },
      caption: {
        en: 'Reach, followers, interactions and engagement side by side, as a table or bars.',
        es: 'Alcance, seguidores, interacciones y engagement lado a lado, en tabla o en barras.',
      },
      alt: {
        en: "Reach and follower comparison between a client's connected accounts, in a bar chart",
        es: 'Comparación de alcance y seguidores entre las cuentas conectadas de un cliente, en barras',
      },
    },
    {
      ...shot('filgrama-reporte'),
      title: { en: 'Automated report', es: 'Reporte automático' },
      caption: {
        en: 'KPIs by network with the change against the previous period, exported to PDF or Markdown.',
        es: 'KPIs por red con la variación contra el período anterior, exportado a PDF o Markdown.',
      },
      alt: {
        en: 'Automated per-client report generator with KPIs by social network, exportable to PDF or Markdown',
        es: 'Generador de reporte automático por cliente con KPIs por red, exportable a PDF o Markdown',
      },
    },
    {
      ...diagram('filgrama-infra'),
      title: { en: 'Infrastructure', es: 'Infraestructura' },
      caption: {
        en: 'Fil-grama infrastructure: Cloudflare Pages and R2, a Vultr VPS with Caddy, Spring Boot and PostgreSQL, and the TikTok and Meta APIs.',
        es: 'Infraestructura de Fil-grama: Cloudflare Pages y R2, un VPS de Vultr con Caddy, Spring Boot y PostgreSQL, y las APIs de TikTok y Meta.',
      },
      alt: {
        en: 'Fil-grama infrastructure: Cloudflare Pages and R2, a Vultr VPS with Caddy, Spring Boot and PostgreSQL, and the TikTok and Meta APIs.',
        es: 'Infraestructura de Fil-grama: Cloudflare Pages y R2, un VPS de Vultr con Caddy, Spring Boot y PostgreSQL, y las APIs de TikTok y Meta.',
      },
    },
  ],
}
