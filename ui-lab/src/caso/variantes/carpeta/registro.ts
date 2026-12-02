// Hoja 02 de la carpeta: «Registro de prestadores». Textos acordados el 02/12/2026.
// Propio de la carpeta: las otras variantes siguen usando SIGNUP de ../content.

import type { L } from '../content'

export type State = 'draft' | 'submitted' | 'verifying' | 'approved' | 'back'
export type Actor = 'provider' | 'system' | 'staff'

export const REGISTRO = {
  title: { en: 'Provider sign-up', es: 'Registro de prestadores' } as L,
  lede: {
    en: 'I built the sign-up endpoints and rules. A teammate built the screens, and we worked in parallel using the same OpenAPI contract.',
    es: 'Hice los endpoints y las reglas del registro. Otra persona del equipo hizo las pantallas y trabajamos en paralelo con el mismo contrato OpenAPI.',
  } as L,
  states: {
    draft: { en: 'Draft', es: 'Borrador' },
    submitted: { en: 'Submitted', es: 'Enviado' },
    verifying: { en: 'Verifying', es: 'En verificación' },
    approved: { en: 'Approved', es: 'Aprobado' },
    back: { en: 'Sent back', es: 'Devuelto' },
  } as Record<State, L>,
  backNote: { en: 'returns to Draft to fix and resubmit', es: 'vuelve a Borrador para corregir y reenviar' } as L,
  sendBack: { en: 'sends back', es: 'devuelve' } as L,
  resubmit: { en: 'fix and resubmit', es: 'corregir y reenviar' } as L,
  flowLabel: { en: 'Sign-up states', es: 'Estados del registro' } as L,
  flowText: {
    en: 'Main path: Draft, Submitted, Verifying, Approved. From Verifying a record can also be sent back; from Sent back it returns to Draft to be fixed and resubmitted.',
    es: 'Recorrido principal: Borrador, Enviado, En verificación, Aprobado. Desde En verificación un registro también puede pasar a Devuelto; desde Devuelto vuelve a Borrador para corregirlo y reenviarlo.',
  } as L,
  now: { en: 'now', es: 'ahora' } as L,
  actors: {
    provider: { en: 'provider', es: 'prestador' },
    system: { en: 'system', es: 'sistema' },
    staff: { en: 'staff', es: 'staff' },
  } as Record<Actor, L>,
  logTitle: { en: 'State history', es: 'Historial de estados' } as L,
  illustrative: { en: 'Illustrative example', es: 'Ejemplo ilustrativo' } as L,
  logCap: { en: 'Each state change records who made it and when.', es: 'Cada cambio de estado guarda quién lo hizo y cuándo.' } as L,
  nextDay: { en: 'Next day', es: 'Día siguiente' } as L,
  play: { en: 'Play example', es: 'Reproducir ejemplo' } as L,
  pause: { en: 'Pause', es: 'Pausar' } as L,
  replay: { en: 'Play again', es: 'Reproducir de nuevo' } as L,
  cols: { at: { en: 'Time', es: 'Hora' }, change: { en: 'Change', es: 'Cambio' }, by: { en: 'By', es: 'Quién' } } as Record<'at' | 'change' | 'by', L>,
  points: [
    {
      t: { en: 'Professional documents', es: 'Documentos profesionales' },
      d: {
        en: 'Sign-up asks for the documents required for each profession. When a professional license is required, I use Amazon Textract to read the document and extract the registration number.',
        es: 'El registro pide los documentos que requiere cada profesión. Cuando corresponde presentar una matrícula profesional, uso Amazon Textract para leer el documento y extraer el número de registro.',
      },
    },
    {
      t: { en: 'Identity verification (KYC)', es: 'Verificación de identidad (KYC)' },
      d: {
        en: 'To verify the provider’s identity, the system compares their face with the photo on their ID.',
        es: 'Para verificar la identidad del prestador, el sistema compara su rostro con la foto de su documento.',
      },
    },
  ] as { t: L; d: L }[],
}

/** El ejemplo existente: se devuelve una vez, se corrige y se aprueba al día siguiente. */
export const RUN: { from: State; to: State; by: Actor; at: string; nextDay?: boolean }[] = [
  { from: 'draft', to: 'submitted', by: 'provider', at: '09:12' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '09:12' },
  { from: 'verifying', to: 'back', by: 'staff', at: '11:40' },
  { from: 'back', to: 'draft', by: 'provider', at: '18:03' },
  { from: 'draft', to: 'submitted', by: 'provider', at: '18:05' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '18:05' },
  { from: 'verifying', to: 'approved', by: 'staff', at: '10:21', nextDay: true },
]
