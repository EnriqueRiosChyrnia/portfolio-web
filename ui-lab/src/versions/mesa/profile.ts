// «Quién soy y cómo trabajo» del HOME 06. Textos definidos por el dueño (2026-11-30).
// El español es el texto aprobado; el inglés es traducción, pendiente de su revisión.
// No convertir responsabilidades o estudios en curso en títulos, cargos o logros.

import type { Lang } from '@/content'

type L = Record<Lang, string>

export interface ProfileCard {
  id: 'chambito' | 'learning' | 'thesis'
  title: L
  text: L
  /** Enlace opcional: ancla del home o página del proyecto */
  link?: { label: L; to: 'experience' | 'emurv' }
}

export const PROFILE_INTRO: L = {
  en: "Hi, I'm 25 and I'm passionate about technology. I especially enjoy backend work and the cloud. I also take part in solution design and requirements gathering.",
  es: 'Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También participo en el diseño de soluciones y el relevamiento de requisitos.',
}

export const PROFILE_TEAM: L = {
  en: "When I work in a team, I write OpenAPI contracts and specifications to split up the tasks. I'm most efficient when I own complete modules, though I adapt to however the team is organized.",
  es: 'Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para repartir las tareas. Soy más eficiente cuando me encargo de módulos completos, aunque me adapto a cómo se organiza el equipo.',
}

/** Orden = orden de lectura (izquierda a derecha en escritorio, arriba a abajo en móvil) */
export const PROFILE_CARDS: ProfileCard[] = [
  {
    id: 'chambito',
    title: { en: 'My work at Chambito', es: 'Mi trabajo en Chambito' },
    text: {
      en: 'I work on backend and solution architecture on AWS.',
      es: 'Trabajo en backend y arquitectura de soluciones en AWS.',
    },
    link: { label: { en: 'See my experience', es: 'Ver mi experiencia' }, to: 'experience' },
  },
  {
    id: 'learning',
    title: { en: "What I'm learning", es: 'Lo que estoy aprendiendo' },
    text: {
      en: "I'm preparing for AWS certifications to back up what I've been learning on the job.",
      es: 'Estoy preparando certificaciones de AWS para respaldar lo que vengo aprendiendo en el trabajo.',
    },
  },
  {
    id: 'thesis',
    title: { en: 'My thesis: EmuRV', es: 'Mi tesis: EmuRV' },
    text: {
      en: "I'm finishing my Computer Engineering degree. My thesis is EmuRV, an educational RISC-V emulator.",
      es: 'Estoy terminando Ingeniería Informática. Mi tesis es EmuRV, un emulador educativo de RISC-V.',
    },
    link: { label: { en: 'See the project', es: 'Ver el proyecto' }, to: 'emurv' },
  },
]
