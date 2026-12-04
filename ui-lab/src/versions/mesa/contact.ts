// «Contacto» del HOME 06. Textos aprobados por el dueño (2026-12-01), ES y EN.
// Fuente: Descargas/Portafolio - Mesa/auditoria-contacto-mesa.md. Email, LinkedIn y CV salen de content.ts.

import type { Lang } from '@/content'

type L = Record<Lang, string>

export const CONTACT = {
  title: { en: 'Contact', es: 'Contacto' } as L,
  invite: {
    en: "If you're looking for someone to work on your backend or AWS architecture, get in touch.",
    es: 'Si estás buscando a alguien para trabajar en backend o arquitectura en AWS, escribime.',
  } as L,
  linkedin: { en: 'View profile', es: 'Ver perfil' } as L,
  cvTab: { en: 'CV', es: 'CV' } as L,
  cv: { en: 'View CV (Spanish)', es: 'Ver CV' } as L,
  cvAria: { en: 'View CV, in Spanish, with PDF export', es: 'Ver CV, con exportación a PDF' } as L,
  linkedinAria: { en: 'View LinkedIn profile', es: 'Ver perfil de LinkedIn' } as L,
  pass: { en: 'Contact pass', es: 'Pase · contacto' } as L,
  name: 'Enrique Emmanuel Rios Chyrnia',
  copy: { en: 'Copy email', es: 'Copiar email' } as L,
  hint: { en: 'Drag to tear', es: 'Arrastrá para rasgar' } as L,
  copied: { en: 'Email copied', es: 'Email copiado' } as L,
  failed: { en: "Couldn't copy. You can select the email.", es: 'No se pudo copiar. Podés seleccionar el email.' } as L,
  again: { en: 'New ticket', es: 'Otro ticket' } as L,
  top: { en: 'Back to top', es: 'Volver arriba' } as L,
}
