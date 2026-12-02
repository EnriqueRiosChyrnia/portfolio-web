// Base de contenido común a las tres variantes del caso Chambito (carpeta, cuaderno, operaciones).
// Sale de src/caso/content.ts (la versión de referencia, que no se toca) con las correcciones editoriales
// del 02/12/2026: título del plano, decisiones con explicación breve + detalle, voz en primera persona
// en Registro y Panel, sin afirmaciones absolutas sobre incidentes y sin cifras de latencia ni de pruebas.

import type { Lang } from '@/content'
import { CHAMBITO } from '@/versions/mesa/chambito'

export type L = Record<Lang, string>
export { CHAMBITO }

export const UI = {
  back: { en: 'Back to the portfolio', es: 'Volver al portafolio' } as L,
  sections: { en: 'Sections', es: 'Secciones' } as L,
  langAria: { en: 'Cambiar el sitio a español', es: 'Switch the site to English' } as L,
  illustrative: { en: 'Illustrative example', es: 'Ejemplo ilustrativo' } as L,
  simplified: { en: 'Redrawn and simplified diagram', es: 'Diagrama redibujado y simplificado' } as L,
  more: { en: 'More detail', es: 'Más detalle' } as L,
  pick: { en: 'Choose a decision to see where it lives in the diagram.', es: 'Elegí una decisión para ver dónde vive en el diagrama.' } as L,
}

export const HERO = {
  kicker: { en: 'Work experience', es: 'Experiencia laboral' } as L,
  company: 'Mas Que Bien Service',
  facts: [
    { k: { en: 'Company', es: 'Empresa' }, v: { en: 'Mas Que Bien Service', es: 'Mas Que Bien Service' } },
    { k: { en: 'Period', es: 'Período' }, v: CHAMBITO.dates },
    { k: { en: 'Contract', es: 'Contrato' }, v: { en: 'Employee', es: 'Empleado' } },
  ] as { k: L; v: L }[],
}

export type NodeId = 'client' | 'provider' | 'staff' | 'gateway' | 'services' | 'rds' | 's3' | 'secrets' | 'region'

export const PLAN = {
  title: { en: 'How the apps connect to the backend', es: 'Cómo se conectan las apps con el backend' } as L,
  nodes: {
    client: { t: { en: 'Customer app', es: 'App de clientes' } },
    provider: { t: { en: 'Provider app', es: 'App de prestadores' } },
    staff: { t: { en: 'Staff panel', es: 'Panel de staff' } },
    gateway: { t: { en: 'Gateway', es: 'Puerta de entrada' }, s: { en: 'checks the token and routes', es: 'verifica el token y reparte' } },
    services: { t: { en: 'Microservices', es: 'Microservicios' }, s: { en: 'ECS Fargate · one IAM role each', es: 'ECS Fargate · un rol de IAM cada uno' } },
    rds: { t: { en: 'RDS', es: 'RDS' }, s: { en: 'one instance · one database per service', es: 'una instancia · una base por servicio' } },
    s3: { t: { en: 'S3', es: 'S3' }, s: { en: 'files · the database keeps the key', es: 'archivos · la base guarda la clave' } },
    secrets: { t: { en: 'Secrets Manager', es: 'Secrets Manager' }, s: { en: 'temporary credentials via STS', es: 'credenciales temporales vía STS' } },
    region: { t: { en: 'Second region', es: 'Segunda región' }, s: { en: 'document and face checks', es: 'verificación de documento y rostro' } },
  } as Record<NodeId, { t: L; s?: L }>,
  tf: { en: 'Infrastructure written in Terraform', es: 'Infraestructura escrita en Terraform' } as L,
  aria: {
    en: 'Simplified diagram. Customer, provider and staff apps go through one gateway to the microservices on ECS Fargate, each with its own IAM role. The services use one RDS instance with a database per service, S3 for files, and Secrets Manager with STS. Document and face checks go to a second region.',
    es: 'Diagrama simplificado. Las apps de clientes, prestadores y staff pasan por una puerta de entrada hacia los microservicios en ECS Fargate, cada uno con su rol de IAM. Los servicios usan una instancia de RDS con una base por servicio, S3 para archivos y Secrets Manager con STS. La verificación de documento y rostro va a una segunda región.',
  } as L,
}

export type Decision = { id: string; anchor: NodeId; nodes: NodeId[]; title: L; brief: L; detail: L }

export const DECISIONS: Decision[] = [
  {
    id: 'door',
    anchor: 'gateway',
    nodes: ['client', 'provider', 'staff', 'gateway', 'services', 'rds'],
    title: { en: 'Microservices, one door', es: 'Microservicios, una sola puerta' },
    brief: { en: 'Every app comes in through one gateway; each service owns its database.', es: 'Todas las apps entran por una sola puerta y cada servicio es dueño de su base.' },
    detail: {
      en: 'Each service runs as its own ECS Fargate task. The databases share one RDS instance, so keeping them separate doesn’t add an instance per service.',
      es: 'Cada servicio corre como su propia tarea de ECS Fargate. Las bases comparten una instancia de RDS, así separarlas no suma una instancia por servicio.',
    },
  },
  {
    id: 'iam',
    anchor: 'services',
    nodes: ['services', 'region', 's3', 'rds'],
    title: { en: 'One role per service', es: 'Un rol por servicio' },
    brief: { en: 'Each service gets only the AWS permissions it needs.', es: 'Cada servicio recibe solo los permisos de AWS que necesita.' },
    detail: {
      en: 'Every service assumes its own IAM role. Only the one that checks documents can reach the vision and OCR services. That narrows what a compromised service could touch.',
      es: 'Cada servicio asume su propio rol de IAM. Solo el que verifica documentos puede llegar a los servicios de visión y OCR. Eso acota lo que podría tocar un servicio comprometido.',
    },
  },
  {
    id: 'secrets',
    anchor: 'secrets',
    nodes: ['secrets', 'services'],
    title: { en: 'Keys outside the repository', es: 'Claves fuera del repositorio' },
    brief: { en: 'Secrets live in Secrets Manager; credentials are temporary.', es: 'Los secretos viven en Secrets Manager y las credenciales son temporales.' },
    detail: {
      en: 'Each task gets temporary credentials at runtime through STS, and configuration comes from the environment, so the same image runs in every environment.',
      es: 'Cada tarea recibe credenciales temporales en tiempo de ejecución vía STS y la configuración entra por el entorno, así la misma imagen corre en todos los entornos.',
    },
  },
  {
    id: 'region',
    anchor: 'region',
    nodes: ['services', 'region'],
    title: { en: 'Two regions, on purpose', es: 'Dos regiones, a propósito' },
    brief: { en: 'Only identity checks leave the main region.', es: 'Solo la verificación de identidad sale de la región principal.' },
    detail: {
      en: 'The platform runs in the region closest to its users. Document and face checks go to a second region where the managed services they need exist; that call pays the extra latency, not the rest of the platform.',
      es: 'La plataforma corre en la región más cercana a sus usuarios. La verificación de documento y rostro va a una segunda región, donde están los servicios administrados que necesita; esa llamada paga la latencia extra y no el resto de la plataforma.',
    },
  },
]

export const MATCH = {
  title: { en: 'Matching by distance, and a price that stops moving', es: 'Emparejar por distancia, y un precio que deja de moverse' } as L,
  body: {
    en: 'One service matches requests to nearby providers with geospatial queries and offers the job in small waves, each with a deadline. Once confirmed, price, tax and commission are frozen in an immutable copy. I took part in defining that structure and its flow.',
    es: 'Un servicio empareja pedidos con prestadores cercanos con consultas geoespaciales y ofrece el trabajo en oleadas chicas, cada una con plazo. Al confirmarse, precio, impuesto y comisión quedan congelados en una copia inmutable. Participé en la definición de esa estructura y de su flujo.',
  } as L,
}

export const SIGNUP = {
  title: { en: 'Provider sign-up', es: 'Registro de prestadores' } as L,
  lede: {
    en: 'I built the sign-up endpoints and rules. A teammate built the screens, and we worked in parallel from the same OpenAPI contract.',
    es: 'Hice los endpoints y las reglas del registro. Otra persona del equipo hizo las pantallas y trabajamos en paralelo con el mismo contrato OpenAPI.',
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
  logTitle: { en: 'State history', es: 'Historial de estados' } as L,
  logCap: { en: 'Each state change records who made it and when.', es: 'Cada cambio de estado guarda quién lo hizo y cuándo.' } as L,
  points: [
    {
      t: { en: 'A draft that survives a closed tab', es: 'Un borrador que sobrevive a cerrar la pestaña' },
      d: { en: 'Required documents are worked out from the professions the person picks.', es: 'Los documentos exigidos se calculan según las profesiones que elige la persona.' },
    },
    {
      t: { en: 'Identity, behind a wall', es: 'La identidad, del otro lado de una pared' },
      d: { en: 'An external provider answers by signed webhook, and a request with an invalid signature is rejected. Its files are copied in two steps so a half copy rolls back.', es: 'Un proveedor externo responde por webhook firmado y se rechaza el pedido si la firma no es válida. Sus archivos se copian en dos pasos para que una copia a medias se revierta.' },
    },
    {
      t: { en: 'Errors with a name', es: 'Errores con nombre' },
      d: { en: 'A duplicate email comes back as a business error with its own code, not as a 500.', es: 'Un email repetido vuelve como error de negocio con su propio código, no como un 500.' },
    },
  ] as { t: L; d: L }[],
}

export const PANEL = {
  title: { en: 'The review queue', es: 'La cola de revisión' } as L,
  lede: {
    en: 'I built the backend of the review queue so several people can review records at the same time without taking the same case.',
    es: 'Hice el backend de la cola de revisión para que varias personas puedan revisar registros al mismo tiempo sin tomar el mismo caso.',
  } as L,
  cols: {
    queue: { en: 'Queue', es: 'Cola' },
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
    { en: 'B’s lease runs out and the batch goes back to the queue.', es: 'La reserva de B vence y el lote vuelve a la cola.' },
    { en: 'A takes the next batch, including B’s records.', es: 'A toma el lote siguiente, con los registros de B.' },
  ] as L[],
  stepLabel: { en: 'Step', es: 'Paso' } as L,
  pause: { en: 'Pause', es: 'Pausar' } as L,
  play: { en: 'Play', es: 'Reproducir' } as L,
  prev: { en: 'Previous step', es: 'Paso anterior' } as L,
  next: { en: 'Next step', es: 'Paso siguiente' } as L,
  points: [
    {
      t: { en: 'Documents go through the backend', es: 'Los documentos pasan por el backend' },
      d: { en: 'The panel asks the backend, which checks who is asking and serves the file. The browser doesn’t get direct access to storage.', es: 'El panel le pide al backend, que mira quién pregunta y sirve el archivo. El navegador no recibe acceso directo al almacenamiento.' },
    },
    {
      t: { en: 'Staff identity, apart', es: 'Identidad de staff, aparte' },
      d: { en: 'Role-based access with an identity separate from end users, and an audit trail with before and after.', es: 'Acceso por roles con una identidad separada de la de los usuarios finales, y auditoría con el antes y el después.' },
    },
  ] as { t: L; d: L }[],
}

export const STACK = {
  title: { en: 'What I used, and for what', es: 'Qué usé, y para qué' } as L,
  groups: [
    { t: { en: 'Backend', es: 'Backend' }, items: ['Java · Spring Boot', 'REST · OpenAPI'], use: { en: 'The services and the contracts the apps consume.', es: 'Los servicios y los contratos que consumen las apps.' } },
    { t: { en: 'Data', es: 'Datos' }, items: ['PostgreSQL · RDS', 'Flyway', 'Redis', { en: 'Geospatial queries', es: 'Consultas geoespaciales' }], use: { en: 'A database per service, versioned migrations, caching and matching by distance.', es: 'Una base por servicio, migraciones versionadas, caché y emparejamiento por distancia.' } },
    { t: { en: 'AWS', es: 'AWS' }, items: ['ECS Fargate', 'IAM', 'S3', 'Secrets Manager · STS'], use: { en: 'Where services run, what each can reach, files and secrets.', es: 'Dónde corren los servicios, a qué llega cada uno, archivos y secretos.' } },
    { t: { en: 'Delivery', es: 'Entrega' }, items: ['Terraform', 'Docker', 'Testcontainers'], use: { en: 'Infrastructure as code, one image for every environment, tests against real containers.', es: 'Infraestructura como código, una imagen para todos los entornos y pruebas contra contenedores reales.' } },
  ] as { t: L; items: (string | L)[]; use: L }[],
}

export const SHIP = {
  title: { en: 'Before it ships', es: 'Antes de subir' } as L,
  lede: { en: 'Checks I go through before calling a deploy good.', es: 'Controles que reviso antes de dar un deploy por bueno.' } as L,
  rows: [
    [{ en: 'The image works in any environment', es: 'La imagen sirve para cualquier entorno' }, { en: 'the Dockerfile doesn’t pin the profile', es: 'el Dockerfile no fija el perfil' }],
    [{ en: 'Credentials and endpoints by variable', es: 'Credenciales y endpoints por variable' }, { en: 'none in the repository', es: 'ninguno en el repositorio' }],
    [{ en: 'Health check open on purpose', es: 'Chequeo de salud abierto a propósito' }, { en: 'answers 200 without credentials', es: 'responde 200 sin credenciales' }],
    [{ en: 'Signed webhook, no login', es: 'Webhook firmado, sin login' }, { en: 'valid signature 200, invalid rejected', es: 'firma válida 200, inválida rechazada' }],
    [{ en: 'Back office closed', es: 'Panel interno cerrado' }, { en: '401 without or with wrong credentials · 200 with the right ones', es: '401 sin credenciales o con las malas · 200 con las buenas' }],
  ] as [L, L][],
}

export const CLOSE = {
  contact: { en: 'Write me about backend, API or cloud work.', es: 'Escribime por trabajo de backend, APIs o nube.' } as L,
  email: { en: 'Email me', es: 'Escribime' } as L,
  disc: {
    en: 'Real work at Mas Que Bien Service. No source code, screenshots, real topology, credentials or endpoints: the diagrams are redrawn and simplified, and the history and queue are illustrative examples.',
    es: 'Trabajo real en Mas Que Bien Service. Sin código fuente, capturas, topología real, credenciales ni endpoints: los diagramas están redibujados y simplificados, y el historial y la cola son ejemplos ilustrativos.',
  } as L,
}
