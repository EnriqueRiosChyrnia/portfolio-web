// «Proyectos personales» del HOME 06. Texto aprobado por el dueño (2026-12-01), ES y EN.
// Fuente: Descargas/Portafolio - Mesa/proyectos-personales-mesa.md. Los destinos de «Ver proyecto» siguen en content.ts.

import type { Lang, Project } from '@/content'

type L = Record<Lang, string>

export const PROJECTS_TITLE: L = { en: 'Personal projects', es: 'Proyectos personales' }
export const PROJECTS_INTRO: L = {
  en: 'I designed and built all three projects myself.',
  es: 'Diseñé y desarrollé estos tres proyectos por mi cuenta.',
}

/** Etiqueta (estado o contexto) y descripción de cada ficha */
export const PROJECT_CARD: Record<Project['id'], { kind: 'paused' | 'thesis'; label: L; desc: L }> = {
  ryguasu: {
    kind: 'paused',
    label: { en: 'Service paused', es: 'Servicio pausado' },
    desc: {
      en: 'A point-of-sale and inventory app for shops. It records sales offline and syncs them when the connection comes back.',
      es: 'Punto de venta e inventario para comercios. Registra ventas sin conexión y las sincroniza cuando vuelve internet.',
    },
  },
  emurv: {
    kind: 'thesis',
    label: { en: 'Thesis project', es: 'Proyecto de tesis' },
    desc: {
      en: 'A RISC-V emulator for stepping through code and seeing how registers and memory change.',
      es: 'Emulador de RISC-V para ejecutar código paso a paso y ver cómo cambian los registros y la memoria.',
    },
  },
  filgrama: {
    kind: 'paused',
    label: { en: 'Service paused', es: 'Servicio pausado' },
    desc: {
      en: 'A dashboard for agencies that stores social media metrics and generates reports for each client.',
      es: 'Panel para agencias que guarda métricas de redes sociales y genera reportes por cliente.',
    },
  },
}
