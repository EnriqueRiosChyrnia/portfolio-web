// Contenido del HOME, tomado 1:1 de index.html + assets/i18n/index.dict.js del portfolio.
// No agregar experiencia, habilidades ni datos que no estén en el sitio publicado.
// Marcado liviano en los textos: **negrita** y ==resaltado==.

export type Lang = 'en' | 'es'

export const SITE = 'https://portfolio.fil-grama.com/'
export const EMAIL = 'www.enririos@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/enrique-rios4/'
// CV en HTML, sin fecha en la ruta (portfolio-web/cv/). Está en español.
export const CV = SITE + 'cv/'
export const LINKEDIN_LABEL = 'linkedin.com/in/enrique-rios4'
/** Carpeta de imágenes relativa a la base de la compilación (laboratorio en '/', home publicado en './') */
export const MEDIA = import.meta.env.BASE_URL + 'media/'

export const PORTRAIT = MEDIA + 'portrait.jpg'

export type Tone = 'amber' | 'green' | 'red'

export interface Project {
  id: 'filgrama' | 'ryguasu' | 'emurv'
  name: string
  role: string
  stamp: string
  tone: Tone
  note: string
  tags: string[]
  href: string
  shot: string
  shotAlt: string
  /** Cifras tal como aparecen en el texto publicado */
  figures: { value: string; label: string }[]
}

export interface Content {
  nav: { profile: string; stack: string; experience: string; projects: string; contact: string }
  hero: {
    job: string
    area: string
    date: string
    role: string
    lead: string
    photoAlt: string
    photoCaption: string
    facts: { k: string; v: string }[]
  }
  profile: {
    sheet: string
    title: string
    lede: string
    notes: [string, string]
    boxes: { t: string; d: string }[]
  }
  stack: {
    sheet: string
    title: string
    groups: { h: string; items: string[] }[]
    note: string
  }
  experience: {
    sheet: string
    title: string
    company: string
    role: string
    dates: string
    note: string
    tags: string[]
    disclaimer: string
    cta: string
    href: string
  }
  projects: { sheet: string; title: string; cta: string; items: Project[] }
  contact: { title: string; p: string; row: string }
}

const shared = {
  filgrama: {
    tags: ['Java · Spring Boot', 'React · TypeScript', 'PostgreSQL', 'TikTok API · Meta Graph API', 'Vultr · Cloudflare'],
    href: SITE + 'fil-grama-report.html',
    shot: MEDIA + 'filgrama.jpg',
  },
  ryguasu: {
    href: SITE + 'ryguasu.html',
    shot: MEDIA + 'ryguasu.jpg',
  },
  emurv: {
    tags: ['Rust · Tauri 2', 'Unicorn Engine', 'RV32IMAFDC · RV64IM', 'TypeScript · CodeMirror 6', 'RISCOF · riscv-tests'],
    href: SITE + 'emurv.html',
    shot: MEDIA + 'emurv.jpg',
  },
}

const en: Content = {
  nav: { profile: 'Profile', stack: 'Stack', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
  hero: {
    job: 'PORTFOLIO — COVER SHEET',
    area: 'AREA',
    date: 'DATE',
    role: 'Backend · APIs & Integration · Cloud systems',
    lead: 'I build backend for web systems: APIs, integration with external services, data, and cloud deployment. I work ==API-first== and write down technical decisions with their trade-offs.',
    photoAlt: 'Portrait of Enrique Chyrnia',
    photoCaption: 'ATTACHMENT · PHOTO 01',
    facts: [
      { k: 'Backend', v: 'APIs · integration · deployment' },
      { k: 'API-first', v: 'the contract as source of truth' },
      { k: 'Cloud', v: 'deployed and tested modules' },
    ],
  },
  profile: {
    sheet: 'PROFILE',
    title: 'Who I am and how I work',
    lede: 'Software developer focused on **backend, APIs, and integration**. I like being in the whole cycle, from modeling the data to seeing the system deployed and running.',
    notes: [
      'I work ==API-first==: contract first, code second, so frontend and backend can move forward in parallel without stepping on each other. Decisions get written down with their alternatives and trade-offs, so anyone on the team can pick them up later.',
      "I'm still studying computer engineering; what I know comes from building and running real systems.",
    ],
    boxes: [
      { t: 'From requirement to deploy', d: "I'm involved from technical analysis through deployment, collaborating on decisions with the team and documenting them." },
      { t: 'Backend & systems', d: 'Java/Spring backend modules in the cloud, contract-first REST APIs, and integrations with external services that support the product.' },
      { t: 'Technical honesty', d: "If something's missing or risky (security, tech debt), I say so before it becomes a problem — and it goes on record." },
    ],
  },
  stack: {
    sheet: 'STACK',
    title: 'Technologies I work with',
    groups: [
      { h: 'Backend & architecture', items: ['Java · Spring Boot', 'Modular architecture', 'REST APIs'] },
      { h: 'APIs, contracts & integration', items: ['OpenAPI · contract-first', 'Webhooks', 'Message queues'] },
      { h: 'Data & persistence', items: ['PostgreSQL', 'PostGIS · geospatial', 'Object storage · Redis'] },
      { h: 'Security & identity', items: ['JWT · roles', 'Spring Security', 'Federated authentication (OAuth/OIDC)'] },
      { h: 'Cloud, deployment & DevOps', items: ['AWS · Docker', 'Terraform', 'CI/CD'] },
      { h: 'Frontend (secondary)', items: ['TypeScript', 'React · Vite'] },
    ],
    note: "**About the frontend:** it's a secondary contribution; on several modules the interface was built by someone else on the team while my focus was the backend. **PostGIS** is PostgreSQL's geospatial extension (proximity search and location-based filters).",
  },
  experience: {
    sheet: 'EXPERIENCE',
    title: 'Work experience — Backend & infrastructure',
    company: 'Mas Que Bien Service · digital services',
    role: 'Backend Developer',
    dates: 'January 2026 – present',
    note: 'I work at **Mas Que Bien Service**, in charge of backend and technical infrastructure on an operational platform with applications for users, professionals, and the internal team. Three areas fell to me: backend architecture and cloud infrastructure, user registration, and the internal team\'s backoffice.',
    tags: ['Modular backend & cloud infrastructure', 'Onboarding & user registration', 'Operational backoffice'],
    disclaimer: 'The case is published without internal material: no source code, no screenshots, no real topology, no credentials and no internal product names. The diagrams were redrawn and simplified.',
    cta: 'View work experience →',
    href: SITE + 'experiencia-backend-plataforma.html',
  },
  projects: {
    sheet: 'PERSONAL PROJECTS',
    title: 'My own product, end to end',
    cta: 'View project →',
    items: [
      {
        id: 'ryguasu',
        name: 'Ryguasu',
        role: 'Personal project · backend & infrastructure',
        stamp: 'Backend in production',
        tone: 'green',
        note: 'Multi-tenant SaaS for inventory, sales, and point of sale, aimed at small retail in Paraguay: weighted-average costing, immutable sale snapshots, multi-currency, and an offline-first POS. ==I designed and built the backend and its infrastructure==: tenant isolation with PostgreSQL Row Level Security that fails closed, encrypted backups with a production-tested restore, and 49 documented technical decisions.',
        tags: ['Java 25 · Spring Boot', 'PostgreSQL · RLS', 'Multi-tenant SaaS', 'Fly.io · Cloudflare', 'Testcontainers'],
        ...shared.ryguasu,
        shotAlt: 'Ryguasu point-of-sale screen',
        figures: [{ value: '49', label: 'documented technical decisions' }],
      },
      {
        id: 'emurv',
        name: 'EmuRV',
        role: 'Undergraduate thesis · whole system',
        stamp: 'Compliance verified',
        tone: 'green',
        note: 'A desktop environment for learning RISC-V assembly. I wrote the assembler with line-and-column diagnostics, emulated devices (320×240 screen and MMIO keyboard), a headless CLI and a GDB stub. Validation: 78/78 official riscv-tests, 72/72 results matching the official RISC-V reference model, and 28–120× RARS in the benchmark. **Browser demo available.**',
        ...shared.emurv,
        shotAlt: 'EmuRV desktop app, retro CRT theme',
        figures: [
          { value: '78/78', label: 'official riscv-tests' },
          { value: '72/72', label: 'match the RISC-V reference model' },
          { value: '28–120×', label: 'RARS, benchmark' },
        ],
      },
      {
        id: 'filgrama',
        name: 'Fil-Grama',
        role: 'Personal project · founder & developer',
        stamp: 'In development',
        tone: 'amber',
        note: 'Social media analytics platform for marketing agencies: it centralizes Instagram, Facebook, and TikTok metrics, keeps its own day-by-day history, and builds reports per client. ==I designed, built, and deployed it myself==: backend, frontend, integrations, and the infrastructure on Vultr and Cloudflare.',
        ...shared.filgrama,
        shotAlt: 'Fil-Grama client dashboard',
        figures: [],
      },
    ],
  },
  contact: {
    title: 'Contact',
    p: "I'm open to backend, API, and integration work. Write me about jobs, projects, or anything technical.",
    row: 'Enrique Chyrnia · Backend · APIs · Architecture',
  },
}

const es: Content = {
  nav: { profile: 'Perfil', stack: 'Stack', experience: 'Experiencia', projects: 'Proyectos', contact: 'Contacto' },
  hero: {
    job: 'PORTFOLIO — CARÁTULA',
    area: 'ÁREA',
    date: 'FECHA',
    role: 'Backend · APIs & Integración · Sistemas cloud',
    lead: 'Hago backend para sistemas web: APIs, integración con servicios externos, datos y despliegue en cloud. Trabajo ==API-first== y dejo anotadas las decisiones técnicas con sus trade-offs.',
    photoAlt: 'Retrato de Enrique Chyrnia',
    photoCaption: 'ADJUNTO · FOTO 01',
    facts: [
      { k: 'Backend', v: 'APIs · integración · despliegue' },
      { k: 'API-first', v: 'el contrato como fuente de verdad' },
      { k: 'Cloud', v: 'módulos desplegados y probados' },
    ],
  },
  profile: {
    sheet: 'PERFIL',
    title: 'Quién soy y cómo trabajo',
    lede: 'Desarrollador de software con foco en **backend, APIs e integración**. Me gusta estar en todo el ciclo, desde modelar los datos hasta ver el sistema desplegado y andando.',
    notes: [
      'Trabajo ==API-first==: primero el contrato, después el código, para que frontend y backend avancen en paralelo sin pisarse. Las decisiones quedan escritas con sus alternativas y trade-offs, para que cualquiera del equipo pueda retomarlas después.',
      'Sigo estudiando ingeniería informática; lo que sé viene de construir y operar sistemas reales.',
    ],
    boxes: [
      { t: 'Del requerimiento al deploy', d: 'Participo desde el análisis técnico hasta el despliegue, colaborando en las decisiones junto al equipo y dejándolas documentadas.' },
      { t: 'Backend & sistemas', d: 'Módulos backend Java/Spring en cloud, APIs REST contract-first e integraciones con servicios externos que sostienen el producto.' },
      { t: 'Honestidad técnica', d: 'Si algo falta o es un riesgo (seguridad, deuda), lo digo antes de que sea un problema — y queda por escrito.' },
    ],
  },
  stack: {
    sheet: 'STACK',
    title: 'Tecnologías que manejo',
    groups: [
      { h: 'Backend & arquitectura', items: ['Java · Spring Boot', 'Arquitectura modular', 'APIs REST'] },
      { h: 'APIs, contratos & integración', items: ['OpenAPI · contract-first', 'Webhooks', 'Colas de mensajería'] },
      { h: 'Datos & persistencia', items: ['PostgreSQL', 'PostGIS · geoespacial', 'Almacenamiento de objetos · Redis'] },
      { h: 'Seguridad & identidad', items: ['JWT · roles', 'Spring Security', 'Autenticación federada (OAuth/OIDC)'] },
      { h: 'Cloud, despliegue & DevOps', items: ['AWS · Docker', 'Terraform', 'CI/CD'] },
      { h: 'Frontend (secundario)', items: ['TypeScript', 'React · Vite'] },
    ],
    note: '**Sobre el frontend:** es un aporte secundario; en varios módulos la interfaz la desarrolló otra persona del equipo y mi foco fue el backend. **PostGIS** es la extensión geoespacial de PostgreSQL (búsquedas por cercanía y filtros por ubicación).',
  },
  experience: {
    sheet: 'EXPERIENCIA',
    title: 'Experiencia laboral — Backend e infraestructura',
    company: 'Mas Que Bien Service · servicios digitales',
    role: 'Desarrollador Backend',
    dates: 'enero 2026 – actualidad',
    note: 'Trabajo en **Mas Que Bien Service**, como encargado del backend y la infraestructura técnica de una plataforma operativa con aplicaciones para usuarios, profesionales y equipo interno. Me tocaron tres áreas: la arquitectura backend e infraestructura cloud, el registro de usuarios y el backoffice del equipo interno.',
    tags: ['Backend modular e infraestructura cloud', 'Onboarding y registro de usuarios', 'Backoffice operativo'],
    disclaimer: 'El caso se publica sin material interno: sin código fuente, sin capturas, sin la topología real, sin credenciales y sin los nombres de los productos internos. Los diagramas están redibujados y simplificados.',
    cta: 'Ver experiencia laboral →',
    href: SITE + 'experiencia-backend-plataforma.html',
  },
  projects: {
    sheet: 'PROYECTOS PROPIOS',
    title: 'Producto propio, de punta a punta',
    cta: 'Ver proyecto →',
    items: [
      {
        id: 'ryguasu',
        name: 'Ryguasu',
        role: 'Proyecto propio · backend e infraestructura',
        stamp: 'Backend en producción',
        tone: 'green',
        note: 'SaaS multi-tenant de inventario, ventas y punto de venta, apuntado a comercios chicos de Paraguay: costo promedio ponderado, snapshots de venta inmutables, multi-moneda y un POS offline-first. ==Diseñé y construí el backend y su infraestructura==: aislamiento de tenants con Row Level Security de PostgreSQL que falla cerrado, backups cifrados con restore probado en producción y 49 decisiones técnicas documentadas.',
        tags: ['Java 25 · Spring Boot', 'PostgreSQL · RLS', 'SaaS multi-tenant', 'Fly.io · Cloudflare', 'Testcontainers'],
        ...shared.ryguasu,
        shotAlt: 'Pantalla del punto de venta de Ryguasu',
        figures: [{ value: '49', label: 'decisiones técnicas documentadas' }],
      },
      {
        id: 'emurv',
        name: 'EmuRV',
        role: 'Trabajo final de grado · sistema completo',
        stamp: 'Compliance verificado',
        tone: 'green',
        note: 'Un entorno de escritorio para aprender ensamblador RISC-V. Escribí el ensamblador con diagnósticos por línea y columna, los dispositivos emulados (pantalla de 320×240 y teclado MMIO), un CLI sin interfaz y un servidor GDB. Validación: 78/78 riscv-tests oficiales, 72/72 resultados idénticos al modelo de referencia oficial de RISC-V y 28–120× la velocidad de RARS en el benchmark. **Demo disponible en el navegador.**',
        ...shared.emurv,
        shotAlt: 'App de escritorio EmuRV, tema CRT retro',
        figures: [
          { value: '78/78', label: 'riscv-tests oficiales' },
          { value: '72/72', label: 'idénticos al modelo de referencia' },
          { value: '28–120×', label: 'RARS, benchmark' },
        ],
      },
      {
        id: 'filgrama',
        name: 'Fil-Grama',
        role: 'Proyecto propio · fundador y desarrollador',
        stamp: 'En desarrollo',
        tone: 'amber',
        note: 'Plataforma de analytics de redes sociales para agencias de marketing: centraliza métricas de Instagram, Facebook y TikTok, guarda historial propio día a día y arma reportes por cliente. ==Lo diseñé, construí y desplegué yo==: backend, frontend, integraciones y la infraestructura en Vultr y Cloudflare.',
        ...shared.filgrama,
        shotAlt: 'Dashboard de cliente de Fil-Grama',
        figures: [],
      },
    ],
  },
  contact: {
    title: 'Contacto',
    p: 'Estoy abierto a trabajo de backend, APIs e integraciones. Escribime nomás — por trabajo, proyectos o lo que sea técnico.',
    row: 'Enrique Chyrnia · Backend · APIs · Arquitectura',
  },
}

export const CONTENT: Record<Lang, Content> = { en, es }
