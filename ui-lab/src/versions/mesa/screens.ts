// Pantallas reales de cada proyecto. Títulos y pies aprobados por el dueño el 2026-12-01
// (Descargas/Portafolio - Mesa/auditoria-visores-proyectos.md); los alt vienen del sitio publicado:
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
      title: { en: 'Offline sale', es: 'Venta sin conexión' },
      caption: {
        en: 'Sales are queued and sync when the connection comes back.',
        es: 'Las ventas quedan en cola y se sincronizan cuando vuelve internet.',
      },
      alt: {
        en: 'Ryguasu POS: quick-sale screen with a ticket loaded, total in Guaraníes and an offline indicator with queued sales',
        es: 'POS de Ryguasu: pantalla de venta rápida con un ticket cargado, total en Guaraníes e indicador de sin conexión con ventas en cola',
      },
    },
    {
      ...diagram('ryguasu-infra'),
      title: { en: 'How I deployed Ryguasu', es: 'Cómo desplegué Ryguasu' },
      caption: {
        en: 'The site ran on Cloudflare Pages, the backend on Fly.io, and encrypted backups were stored in R2.',
        es: 'La web estaba en Cloudflare Pages, con el backend en Fly.io y copias cifradas en R2.',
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
      title: { en: 'Step through a program', es: 'Ejecución paso a paso' },
      caption: {
        en: 'Pause on a line and watch registers and memory change as you step through the code.',
        es: 'Podés detener el programa en una línea y ver cómo cambian los registros y la memoria al avanzar.',
      },
      alt: {
        en: 'EmuRV main window: toolbar, file tabs, editor with the executing line highlighted and a breakpoint, and the Screen, Registers, Memory and Debug panels, console and status bar',
        es: 'Ventana principal de EmuRV: barra de herramientas, pestañas de archivos, editor con la línea en ejecución resaltada y un breakpoint, y los paneles de Pantalla, Registros, Memoria y Depuración, consola y barra de estado',
      },
    },
    {
      ...shot('emurv-lecciones'),
      title: { en: 'Ten lessons', es: 'Diez lecciones' },
      caption: {
        en: 'Open a lesson to load its code into the editor and run it.',
        es: 'Al abrir una lección, su código se carga en el editor para que puedas ejecutarlo.',
      },
      alt: {
        en: "EmuRV lessons modal: two-column curriculum with the lesson list and progress bar on the left and the selected lesson's objectives on the right",
        es: 'Modal de lecciones de EmuRV: currículo a dos columnas con la lista y la barra de progreso a la izquierda y los objetivos de la lección elegida a la derecha',
      },
    },
    {
      ...shot('emurv-temas'),
      title: { en: 'Theme editor', es: 'Editor de temas' },
      caption: {
        en: 'Adjust the colours, preview them live, and get a warning if contrast is too low.',
        es: 'Podés ajustar los colores, ver el resultado al instante y recibir un aviso si el contraste es bajo.',
      },
      alt: {
        en: 'EmuRV theme editor: a colour control per design token, with a live preview and a WCAG AA contrast warning',
        es: 'Editor de temas de EmuRV: un control de color por design token, con preview en vivo y un aviso de contraste WCAG AA',
      },
    },
    {
      ...shot('emurv-crt'),
      title: { en: 'Retro-CRT theme', es: 'Tema Retro-CRT' },
      caption: {
        en: 'The theme also changes the code colours in the editor.',
        es: 'El tema cambia también los colores del código en el editor.',
      },
      alt: {
        en: 'EmuRV with the Retro-CRT theme: amber phosphor on black with scanlines',
        es: 'EmuRV con el tema Retro-CRT: fósforo ámbar sobre negro con líneas de barrido',
      },
    },
  ],
  filgrama: [
    {
      ...shot('filgrama-dashboard'),
      title: { en: 'Client history', es: 'Historial por cliente' },
      caption: {
        en: 'The dashboard shows the metrics Fil-Grama collected day by day.',
        es: 'El panel muestra las métricas que Fil-Grama fue guardando día a día.',
      },
      alt: {
        en: 'Client dashboard in Fil-Grama with reach, interactions, engagement and follower metrics',
        es: 'Dashboard de cliente en Fil-Grama con métricas de alcance, interacciones, engagement y seguidores',
      },
    },
    {
      ...shot('filgrama-comparar'),
      title: { en: 'Compare accounts', es: 'Comparación de cuentas' },
      caption: {
        en: "Compare a client's accounts in a table or a bar chart.",
        es: 'Podés comparar las cuentas de un cliente en una tabla o en un gráfico de barras.',
      },
      alt: {
        en: "Reach and follower comparison between a client's connected accounts, in a bar chart",
        es: 'Comparación de alcance y seguidores entre las cuentas conectadas de un cliente, en barras',
      },
    },
    {
      ...shot('filgrama-reporte'),
      title: { en: 'Client report', es: 'Reporte por cliente' },
      caption: {
        en: 'Compare periods and export the results as PDF or Markdown.',
        es: 'Compara períodos y exporta el resultado a PDF o Markdown.',
      },
      alt: {
        en: 'Automated per-client report generator with KPIs by social network, exportable to PDF or Markdown',
        es: 'Generador de reporte automático por cliente con KPIs por red, exportable a PDF o Markdown',
      },
    },
    {
      ...diagram('filgrama-infra'),
      title: { en: 'How I deployed Fil-Grama', es: 'Cómo desplegué Fil-Grama' },
      caption: {
        en: 'The site ran on Cloudflare Pages and the backend on a Vultr VPS.',
        es: 'La web estaba en Cloudflare Pages y el backend, en un VPS de Vultr.',
      },
      alt: {
        en: 'Fil-grama infrastructure: Cloudflare Pages and R2, a Vultr VPS with Caddy, Spring Boot and PostgreSQL, and the TikTok and Meta APIs.',
        es: 'Infraestructura de Fil-grama: Cloudflare Pages y R2, un VPS de Vultr con Caddy, Spring Boot y PostgreSQL, y las APIs de TikTok y Meta.',
      },
    },
  ],
}
