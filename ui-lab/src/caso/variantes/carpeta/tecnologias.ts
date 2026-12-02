// Hoja 04 de la carpeta: «Tecnologías». Textos acordados el 02/12/2026.
// Backend, Datos y AWS son los mismos de STACK (../content); Entrega cambia solo acá.
// Las otras variantes siguen usando STACK y SHIP sin cambios.

import { STACK, type L } from '../content'

export const TECNOLOGIAS = {
  title: { en: 'Technologies', es: 'Tecnologías' } as L,
  groups: [
    ...STACK.groups.slice(0, 3),
    { t: { en: 'Delivery', es: 'Entrega' }, items: ['Terraform', 'Docker'], use: { en: 'Infrastructure as code', es: 'Infraestructura como código' } },
  ] as { t: L; items: (string | L)[]; use: L }[],
  note: {
    en: 'The diagrams are simplified. The state history and review queue are illustrative examples.',
    es: 'Los diagramas están simplificados. El historial y la cola son ejemplos ilustrativos.',
  } as L,
  back: { en: 'Back to the blueprint', es: 'Volver al plano' } as L,
}
