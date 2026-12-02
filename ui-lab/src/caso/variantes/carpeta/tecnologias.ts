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
  checks: {
    title: { en: 'What I check before deploying', es: 'Qué reviso antes de desplegar' } as L,
    rows: [
      {
        t: { en: 'The service configuration is set at startup.', es: 'La configuración del servicio se define al arrancar.' },
        d: { en: 'Credentials and endpoints come from environment variables; the image doesn’t pin a profile.', es: 'Credenciales y endpoints entran por variables de entorno; la imagen no fija un perfil.' },
      },
      {
        t: { en: 'The health check responds.', es: 'El chequeo de salud responde.' },
        d: { en: '200 without credentials.', es: '200 sin credenciales.' },
      },
      {
        t: { en: 'The back office requires authentication.', es: 'El panel interno exige autenticación.' },
        d: { en: '401 without credentials or with wrong ones · 200 with the right ones.', es: '401 sin credenciales o con las incorrectas · 200 con las correctas.' },
      },
    ] as { t: L; d: L }[],
  },
  note: {
    en: 'The diagrams are simplified. The state history and review queue are illustrative examples.',
    es: 'Los diagramas están simplificados. El historial y la cola son ejemplos ilustrativos.',
  } as L,
  back: { en: 'Back to the blueprint', es: 'Volver al plano' } as L,
}
