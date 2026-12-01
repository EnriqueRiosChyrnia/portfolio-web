// Ficha «Experiencia en Chambito» del HOME 06. Textos acordados por el dueño (2026-12-01).
// El español es el texto aprobado; el inglés es traducción, pendiente de su revisión.

import type { Lang } from '@/content'

type L = Record<Lang, string>

export const CHAMBITO = {
  title: { en: 'Experience at Chambito', es: 'Experiencia en Chambito' } as L,
  company: 'Mas Que Bien Service',
  role: { en: 'Backend Developer and Solutions Architect on AWS', es: 'Desarrollador Backend y Solutions Architect en AWS' } as L,
  dates: { en: 'January 2026 – present', es: 'Enero de 2026 – actualidad' } as L,
  product: {
    en: 'Chambito is an app available in Argentina and Paraguay that connects customers and businesses with service providers, for example, to hire someone to do the cleaning or look after the kids.',
    es: 'Chambito es una app disponible en Argentina y Paraguay que conecta a clientes y comercios con prestadores de servicios, por ejemplo, para contratar a alguien que haga la limpieza o cuide a los chicos.',
  } as L,
  contribution: {
    en: "I work on the app's microservices, deploy the infrastructure on AWS with Terraform and set up access to resources through IAM.",
    es: 'Trabajo en los microservicios de la app, despliego la infraestructura en AWS con Terraform y configuro el acceso a los recursos a través de IAM.',
  } as L,
  cta: { en: 'See the Chambito case', es: 'Ver el caso de Chambito' } as L,
  diagramsTitle: { en: 'About the diagrams', es: 'Sobre los diagramas' } as L,
  diagrams: {
    en: "I redrew the case's diagrams to explain the technical decisions without showing the company's internal details.",
    es: 'Redibujé los diagramas del caso para explicar las decisiones técnicas sin mostrar detalles internos de la empresa.',
  } as L,
  stores: {
    appStore: 'https://apps.apple.com/py/app/chambito/id6793927577',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.masquebienservice.chambito',
  },
}
