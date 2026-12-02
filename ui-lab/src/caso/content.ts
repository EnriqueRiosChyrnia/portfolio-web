// Caso Chambito: textos de la página de experiencia laboral, en inglés y español.
// Fuentes: la ficha aprobada del home (versions/mesa/chambito.ts) y la página publicada
// experiencia-backend-plataforma.html (assets/i18n/experiencia.dict.js), resumidas. Nada nuevo sin respaldo ahí.

import type { Lang } from '@/content'
import { CHAMBITO } from '@/versions/mesa/chambito'

export type L = Record<Lang, string>

export { CHAMBITO }

export const META = {
  title: { en: 'Chambito case · Enrique Chyrnia', es: 'Caso Chambito · Enrique Chyrnia' } as L,
}

export const NAV: { id: string; label: L }[] = [
  { id: 'arquitectura', label: { en: 'Architecture', es: 'Arquitectura' } },
  { id: 'registro', label: { en: 'Sign-up', es: 'Registro' } },
  { id: 'panel', label: { en: 'Back office', es: 'Panel interno' } },
  { id: 'entrega', label: { en: 'Shipping', es: 'Entrega' } },
  { id: 'contacto', label: { en: 'Contact', es: 'Contacto' } },
]

export const HERO = {
  kicker: { en: 'Work experience · Case file', es: 'Experiencia laboral · Expediente' } as L,
  facts: [
    { k: { en: 'Company', es: 'Empresa' }, v: { en: 'Mas Que Bien Service', es: 'Mas Que Bien Service' } },
    { k: { en: 'Period', es: 'Período' }, v: CHAMBITO.dates },
    { k: { en: 'Contract', es: 'Contrato' }, v: { en: 'Employee', es: 'Empleado' } },
    { k: { en: 'Cloud', es: 'Nube' }, v: { en: 'AWS · Terraform', es: 'AWS · Terraform' } },
  ] as { k: L; v: L }[],
  stamp: { en: 'Redrawn diagrams', es: 'Diagramas redibujados' } as L,
}

export const ARCH = {
  no: 'DWG. 01',
  title: { en: 'How a request travels', es: 'Cómo viaja un pedido' } as L,
  aside: { en: 'Redrawn and simplified', es: 'Redibujado y simplificado' } as L,
  hint: {
    en: 'Point at a decision to see where it lives in the diagram.',
    es: 'Pasá el cursor o tocá una decisión para ver dónde vive en el diagrama.',
  } as L,
  nodes: {
    client: { en: 'Customer app', es: 'App de clientes' },
    provider: { en: 'Provider app', es: 'App de prestadores' },
    staff: { en: 'Staff panel', es: 'Panel de staff' },
    gateway: { en: 'Gateway', es: 'Puerta de entrada' },
    gatewaySub: { en: 'checks the token and routes', es: 'verifica el token y reparte' },
    services: { en: '7 services', es: '7 servicios' },
    servicesSub: { en: 'ECS Fargate · one IAM role each', es: 'ECS Fargate · un rol de IAM cada uno' },
    rds: { en: 'RDS', es: 'RDS' },
    rdsSub: { en: 'one instance · one database per service', es: 'una instancia · una base por servicio' },
    s3: { en: 'S3', es: 'S3' },
    s3Sub: { en: 'files · the database keeps only the key', es: 'archivos · en la base va solo la clave' },
    secrets: { en: 'Secrets Manager', es: 'Secrets Manager' },
    secretsSub: { en: 'temporary credentials via STS', es: 'credenciales temporales vía STS' },
    region: { en: 'Second region', es: 'Segunda región' },
    regionSub: { en: 'vision and OCR · ~150 ms', es: 'visión y OCR · ~150 ms' },
    tf: { en: 'All of it written in Terraform', es: 'Todo escrito en Terraform' },
  } satisfies Record<string, L>,
  decisions: [
    {
      id: 'door',
      title: { en: 'Seven services, one door', es: 'Siete servicios, una sola puerta' },
      body: {
        en: 'Each service runs as its own ECS Fargate task and owns its database, all on a single RDS instance so the isolation doesn’t multiply the bill. Every app comes in through one gateway.',
        es: 'Cada servicio corre como su propia tarea de ECS Fargate y es dueño de su base, todas sobre una sola instancia de RDS para que el aislamiento no multiplique la factura. Todas las apps entran por una única puerta.',
      },
    },
    {
      id: 'iam',
      title: { en: 'One role per service', es: 'Un rol por servicio' },
      body: {
        en: 'Every service assumes its own IAM role with only the permissions it needs. Only the one that checks documents reaches vision and OCR. If one is compromised, the damage stays inside it.',
        es: 'Cada servicio asume su propio rol de IAM con los permisos justos. Solo el que verifica documentos llega a visión y OCR. Si uno se compromete, el daño queda adentro de ese.',
      },
    },
    {
      id: 'secrets',
      title: { en: 'No keys in the repository', es: 'Ninguna clave en el repositorio' },
      body: {
        en: 'Secrets live in Secrets Manager and each task gets temporary credentials at runtime through STS. The same image runs in every environment without a rebuild.',
        es: 'Los secretos viven en Secrets Manager y cada tarea recibe credenciales temporales en tiempo de ejecución vía STS. La misma imagen corre en todos los entornos sin reconstruirse.',
      },
    },
    {
      id: 'region',
      title: { en: 'Two regions, on purpose', es: 'Dos regiones, a propósito' },
      body: {
        en: 'Everything runs in the region closest to users. Only document and face checks cross to a second region, where the managed services exist: about 150 ms, paid by that call alone.',
        es: 'Todo corre en la región más cercana a los usuarios. Solo las verificaciones de documento y rostro cruzan a una segunda región, donde existen esos servicios: unos 150 ms que paga esa llamada sola.',
      },
    },
  ] as { id: string; title: L; body: L }[],
  note: {
    title: { en: 'Matching by distance, and a price that stops moving', es: 'Emparejar por distancia, y un precio que deja de moverse' } as L,
    body: {
      en: 'One service matches requests to nearby providers with geospatial queries and offers the job in small waves, each with a deadline. Once confirmed, price, tax and commission are frozen in an immutable copy. I took part in defining that structure and its flow.',
      es: 'Un servicio empareja pedidos con prestadores cercanos con consultas geoespaciales y ofrece el trabajo en oleadas chicas, cada una con plazo. Al confirmarse, precio, impuesto y comisión quedan congelados en una copia inmutable. Participé en la definición de esa estructura y de su flujo.',
    } as L,
  },
}

export const INSIDE = {
  no: 'DWG. 02',
  title: { en: 'Inside one service', es: 'Adentro de un servicio' } as L,
  aside: { en: 'Illustrative structure', es: 'Estructura ilustrativa' } as L,
  p1: {
    en: 'I split each service by context, not by technical layer. Every context has the same three folders, so moving it to its own service is mechanical.',
    es: 'Partí cada servicio por contexto y no por capa técnica. Todos los contextos tienen las mismas tres carpetas, así pasarlo a su propio servicio es mecánico.',
  } as L,
  p2: {
    en: 'Files go in through one interface. In production they live in S3; on my machine MinIO runs in Docker behind the same interface. Three config properties change and the code doesn’t.',
    es: 'Los archivos entran por una sola interfaz. En producción viven en S3; en mi máquina corre MinIO en Docker detrás de la misma interfaz. Cambian tres propiedades de configuración y el código no.',
  } as L,
  tree: {
    context: { en: 'one-context', es: 'un-contexto' },
    web: { en: 'web', es: 'web' },
    webFiles: [
      { en: 'controllers', es: 'controllers' },
      { en: 'dtos', es: 'dtos' },
      { en: 'errors', es: 'errores' },
    ],
    app: { en: 'application', es: 'application' },
    appFiles: [
      { en: 'use-cases', es: 'casos-de-uso' },
      { en: 'business-rules', es: 'reglas-de-negocio' },
    ],
    infra: { en: 'infrastructure', es: 'infrastructure' },
    infraFiles: [
      { en: 'persistence', es: 'persistencia' },
      { en: 'config', es: 'config' },
    ],
    storage: { en: 'storage', es: 'storage' },
    storageFiles: [
      { en: 'FileStorage (interface)', es: 'FileStorage (interfaz)' },
      { en: 'S3Adapter · production', es: 'S3Adapter · producción' },
      { en: 'MinioAdapter · my machine', es: 'MinioAdapter · mi máquina' },
    ],
  },
  legend: [
    { k: 'web', v: { en: 'doesn’t know the database exists', es: 'no sabe que existe la base' } },
    { k: 'application', v: { en: 'use cases and rules', es: 'casos de uso y reglas' } },
    { k: 'infrastructure', v: { en: 'persistence, adapters, config', es: 'persistencia, adaptadores, config' } },
  ] as { k: string; v: L }[],
}

export const SIGNUP = {
  no: 'DOC. 03',
  title: { en: 'Provider sign-up', es: 'Registro de prestadores' } as L,
  aside: { en: 'APIs, states and files', es: 'APIs, estados y archivos' } as L,
  lede: {
    en: 'A guided sign-up that saves progress, validates on the server and takes documents. I built the endpoints and rules; a teammate built the screens on the same OpenAPI contract, so we worked in parallel.',
    es: 'Un registro guiado que guarda el avance, valida en el servidor y recibe documentos. Hice los endpoints y las reglas; una persona del equipo hizo las pantallas sobre el mismo contrato OpenAPI, así trabajamos en paralelo.',
  } as L,
  states: {
    draft: { en: 'Draft', es: 'Borrador' },
    submitted: { en: 'Submitted', es: 'Enviado' },
    verifying: { en: 'Verifying', es: 'En verificación' },
    approved: { en: 'Approved', es: 'Aprobado' },
    back: { en: 'Sent back', es: 'Devuelto' },
  } satisfies Record<string, L>,
  actors: {
    provider: { en: 'provider', es: 'prestador' },
    system: { en: 'system', es: 'sistema' },
    staff: { en: 'staff', es: 'staff' },
  } satisfies Record<string, L>,
  logTitle: { en: 'State history · example', es: 'Historial de estados · ejemplo' } as L,
  stateCap: {
    en: 'Every jump is recorded with who caused it and when. Nothing changes state without a trace.',
    es: 'Cada salto queda escrito con quién lo provocó y cuándo. Nada cambia de estado sin dejar rastro.',
  } as L,
  points: [
    {
      t: { en: 'A draft that survives a closed tab', es: 'Un borrador que sobrevive a cerrar la pestaña' },
      d: { en: 'Required documents are worked out from the professions the person picks.', es: 'Los documentos exigidos se calculan según las profesiones que elige la persona.' },
    },
    {
      t: { en: 'Identity, behind a wall', es: 'La identidad, del otro lado de una pared' },
      d: { en: 'An external provider answers by signed webhook; a bad signature doesn’t get in. Its files are copied in two steps, so a half copy rolls back.', es: 'Un proveedor externo responde por webhook firmado; si la firma no cierra, no entra. Sus archivos se copian en dos pasos, así una copia a medias se revierte.' },
    },
    {
      t: { en: 'Errors with a name', es: 'Errores con nombre' },
      d: { en: 'A duplicate email comes back as a business error with its own code, not as a 500.', es: 'Un email repetido vuelve como error de negocio con su propio código, no como un 500.' },
    },
  ] as { t: L; d: L }[],
}

export const PANEL = {
  no: 'DOC. 04',
  title: { en: 'The back office', es: 'El panel interno' } as L,
  aside: { en: 'Queues, roles and audit', es: 'Colas, roles y auditoría' } as L,
  lede: {
    en: 'Records and documents someone has to review. I built the backend under that work: a review queue several people can pull from at once without stepping on each other.',
    es: 'Registros y documentos que alguien tiene que revisar. Hice el backend debajo de ese trabajo: una cola de revisión de la que varias personas sacan a la vez sin pisarse.',
  } as L,
  cols: {
    queue: { en: 'Review queue', es: 'Cola de revisión' },
    a: { en: 'Reviewer A', es: 'Revisora A' },
    b: { en: 'Reviewer B', es: 'Revisor B' },
    done: { en: 'Done', es: 'Procesado' },
  } satisfies Record<string, L>,
  lease: { en: 'lease', es: 'reserva' } as L,
  expired: { en: 'expired', es: 'vencida' } as L,
  steps: [
    { en: 'Six records wait for review.', es: 'Seis registros esperan revisión.' },
    { en: 'Each reviewer claims a batch with a temporary lease.', es: 'Cada persona toma un lote con una reserva temporal.' },
    { en: 'A finishes in time.', es: 'A termina a tiempo.' },
    { en: 'B’s lease runs out: the batch goes back to the queue. Nothing is lost.', es: 'La reserva de B vence: el lote vuelve a la cola. No se pierde nada.' },
    { en: 'A takes the next batch.', es: 'A toma el lote siguiente.' },
  ] as L[],
  pause: { en: 'Pause', es: 'Pausar' } as L,
  play: { en: 'Play', es: 'Reproducir' } as L,
  prev: { en: 'Previous step', es: 'Paso anterior' } as L,
  next: { en: 'Next step', es: 'Paso siguiente' } as L,
  points: [
    {
      t: { en: 'Documents never leave through the front door', es: 'Los documentos nunca salen por la puerta de adelante' },
      d: { en: 'The panel asks the backend, the backend checks who is asking and serves the file. Storage is never exposed to the browser.', es: 'El panel le pide al backend, el backend mira quién pregunta y sirve el archivo. El almacenamiento nunca queda expuesto al navegador.' },
    },
    {
      t: { en: 'Staff identity, apart', es: 'Identidad de staff, aparte' },
      d: { en: 'Role-based access with an identity separate from end users, and an audit trail with before and after.', es: 'Acceso por roles con una identidad separada de la de los usuarios finales, y auditoría con el antes y el después.' },
    },
  ] as { t: L; d: L }[],
}

export const SHIP = {
  no: 'FORM 05',
  title: { en: 'Before it ships', es: 'Antes de subir' } as L,
  aside: { en: 'My checklist', es: 'Mi planilla' } as L,
  lede: {
    en: 'I don’t call a deploy good until every box has its evidence.',
    es: 'No doy un deploy por bueno hasta que cada casilla tiene de dónde.',
  } as L,
  head: [{ en: 'Check', es: 'Control' }, { en: 'Evidence', es: 'Evidencia' }] as L[],
  rows: [
    [{ en: 'The image works in any environment', es: 'La imagen sirve para cualquier entorno' }, { en: 'the Dockerfile doesn’t pin the profile', es: 'el Dockerfile no fija el perfil' }],
    [{ en: 'Credentials and endpoints by variable', es: 'Credenciales y endpoints por variable' }, { en: 'nothing in the repo', es: 'nada en el repo' }],
    [{ en: 'Health check open on purpose', es: 'Chequeo de salud abierto a propósito' }, { en: '200 with no credentials', es: '200 sin credenciales' }],
    [{ en: 'Signed webhook, no login', es: 'Webhook firmado, sin login' }, { en: 'valid signature 200, the rest doesn’t pass', es: 'firma válida 200, lo demás no pasa' }],
    [{ en: 'Back office closed', es: 'Panel interno cerrado' }, { en: '401 without credentials · 200 with the right ones · 401 with wrong ones', es: '401 sin credenciales · 200 con las buenas · 401 con las malas' }],
  ] as [L, L][],
  term: {
    title: { en: 'Run summary', es: 'Resumen de la corrida' } as L,
    lines: [
      { en: 'unit tests ........... 86 passed', es: 'pruebas unitarias .... 86 ok' },
      { en: 'integration tests .... 18 passed', es: 'pruebas integración .. 18 ok' },
      { en: 'failures ............. 0', es: 'fallos ............... 0' },
    ] as L[],
    note: {
      en: 'Three branches in parallel, merged in one go. I still checked the config by hand.',
      es: 'Tres ramas en paralelo, mergeadas de una. Igual revisé la config a mano.',
    } as L,
  },
}

export const STACK = {
  no: 'INV. 06',
  title: { en: 'What I used, and for what', es: 'Qué usé, y para qué' } as L,
  groups: [
    { t: { en: 'Backend', es: 'Backend' }, items: ['Java · Spring Boot', 'REST · OpenAPI'] },
    { t: { en: 'Data', es: 'Datos' }, items: ['PostgreSQL · RDS', 'Flyway', 'Redis', { en: 'Geospatial queries', es: 'Consultas geoespaciales' }] },
    { t: { en: 'AWS', es: 'AWS' }, items: ['ECS Fargate', 'IAM', 'S3', 'Secrets Manager · STS'] },
    { t: { en: 'Delivery', es: 'Entrega' }, items: ['Terraform', 'Docker', 'Testcontainers'] },
  ] as { t: L; items: (string | L)[] }[],
}

export const CLOSE = {
  no: 'END',
  title: { en: 'What this job prepared me for', es: 'Para qué me preparó este trabajo' } as L,
  items: [
    { en: 'APIs and OpenAPI contracts another team consumes without asking', es: 'APIs y contratos OpenAPI que otro equipo consume sin preguntar' },
    { en: 'Business rules validated on the server, with states modelled', es: 'Reglas de negocio validadas en el servidor, con los estados modelados' },
    { en: 'External services behind an interface', es: 'Servicios externos detrás de una interfaz' },
    { en: 'AWS infrastructure in Terraform, with least-privilege IAM', es: 'Infraestructura en AWS con Terraform y IAM de permisos mínimos' },
  ] as L[],
  contact: { en: 'Write me about backend, API or cloud work.', es: 'Escribime por trabajo de backend, APIs o nube.' } as L,
  email: { en: 'Email me', es: 'Escribime' } as L,
  back: { en: 'Back to the portfolio', es: 'Volver al portafolio' } as L,
  disc: {
    en: 'Real work at Mas Que Bien Service. No source code, screenshots, real topology, credentials or endpoints: the diagrams are redrawn and simplified on purpose.',
    es: 'Trabajo real en Mas Que Bien Service. Sin código fuente, capturas, topología real, credenciales ni endpoints: los diagramas están redibujados y simplificados a propósito.',
  } as L,
}
