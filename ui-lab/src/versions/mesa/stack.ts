// Gráfico de tecnologías del HOME 06. Contenido definido por el dueño (2026-11-30).
// No agregar tecnologías, certificaciones ni niveles de dominio que no figuren acá.
// Las conexiones del gráfico son asociaciones del stack, no la topología de un sistema real.

import type { Lang } from '@/content'

type L = Record<Lang, string>

export interface StackItem {
  label: L
  /** Herramientas relacionadas (sangría): agrupación, no pertenencia */
  sub?: L[]
}

export interface StackArea {
  id: 'backend' | 'aws' | 'data' | 'web' | 'payments' | 'billing' | 'kyc'
  title: L
  items: StackItem[]
  /** Nota separada dentro de la tarjeta (describe un flujo, no una tecnología) */
  note?: L
  /** Detalle opcional, se despliega dentro de la tarjeta */
  desc: L
  /** Énfasis permanente (Backend y AWS) */
  emphasis?: boolean
  /** Posición en escritorio (grilla 3×3) */
  col: 1 | 2 | 3
  row: 1 | 2 | 3
}

const same = (s: string): L => ({ en: s, es: s })

export const STACK_TITLE: L = { en: 'Technologies I work with', es: 'Tecnologías que manejo' }

/** Orden = orden de lectura en móvil */
export const STACK_AREAS: StackArea[] = [
  {
    id: 'backend',
    title: same('Backend'),
    emphasis: true,
    col: 1,
    row: 1,
    items: [
      { label: same('Java · Spring Boot'), sub: [same('Spring Security')] },
      { label: { en: 'REST APIs · OpenAPI', es: 'APIs REST · OpenAPI' } },
    ],
    desc: {
      en: 'I build services and business rules with Java and Spring Boot. I use Spring Security to secure the backend and OpenAPI to define the REST API contracts.',
      es: 'Desarrollo servicios y reglas de negocio con Java y Spring Boot. Uso Spring Security para la seguridad del backend y OpenAPI para definir los contratos de las APIs REST.',
    },
  },
  {
    id: 'aws',
    title: { en: 'Architecture on AWS', es: 'Arquitectura en AWS' },
    emphasis: true,
    col: 2,
    row: 2,
    items: [
      { label: same('ECS Fargate · SQS · IAM') },
      { label: same('Terraform · Docker') },
      { label: same('CI/CD') },
    ],
    desc: {
      en: 'I design solutions on AWS, deploy services on ECS Fargate and work with SQS and IAM. I use Terraform for the infrastructure, Docker for containers and CI/CD to automate integration and deployment.',
      es: 'Diseño soluciones en AWS, despliego servicios en ECS Fargate y trabajo con SQS e IAM. Uso Terraform para la infraestructura, Docker para los contenedores y CI/CD para automatizar la integración y el despliegue.',
    },
  },
  {
    id: 'data',
    title: { en: 'Data & storage', es: 'Datos y almacenamiento' },
    col: 3,
    row: 1,
    items: [
      {
        label: same('PostgreSQL'),
        sub: [
          { en: 'PostGIS · geolocation', es: 'PostGIS · geolocalización' },
          { en: 'Flyway · migrations', es: 'Flyway · migraciones' },
        ],
      },
      { label: same('Redis') },
      { label: same('S3'), sub: [{ en: 'S3 Glacier · archiving', es: 'S3 Glacier · archivado' }] },
    ],
    desc: {
      en: 'I work with PostgreSQL, PostGIS for geographic data and Flyway for migrations. I use Redis as a cache and S3 to store files, with S3 Glacier for archiving.',
      es: 'Trabajo con PostgreSQL, PostGIS para datos geográficos y Flyway para las migraciones. Uso Redis como caché y S3 para almacenar archivos, con S3 Glacier para archivado.',
    },
  },
  {
    id: 'web',
    title: { en: 'Web & mobile', es: 'Web y móvil' },
    col: 1,
    row: 2,
    items: [
      { label: same('TypeScript') },
      { label: same('React'), sub: [same('Vite')] },
      { label: same('React Native') },
    ],
    desc: {
      en: 'I build web interfaces with React and Vite, and mobile apps with React Native. I use TypeScript across these interfaces.',
      es: 'Desarrollo interfaces web con React y Vite, y aplicaciones móviles con React Native. Uso TypeScript en estas interfaces.',
    },
  },
  {
    id: 'payments',
    title: { en: 'Payment gateways', es: 'Pasarelas de pago' },
    col: 3,
    row: 2,
    items: [{ label: same('Payway · Bancard') }],
    desc: {
      en: 'I integrated Payway and Bancard to process payments and check their results.',
      es: 'Integré Payway y Bancard para procesar pagos y consultar sus resultados.',
    },
  },
  {
    id: 'billing',
    title: { en: 'Automated invoicing', es: 'Facturación automática' },
    col: 1,
    row: 3,
    items: [
      { label: same('Koape'), sub: [same('Paraguay')] },
      { label: same('TusFacturas'), sub: [same('Argentina')] },
    ],
    note: { en: 'Asynchronous processing', es: 'Procesamiento asíncrono' },
    desc: {
      en: 'I integrated Koape for Paraguay and TusFacturas for Argentina, with asynchronous processing to issue invoices.',
      es: 'Integré Koape para Paraguay y TusFacturas para Argentina, con procesamiento asíncrono para la emisión de comprobantes.',
    },
  },
  {
    id: 'kyc',
    title: { en: 'Security & KYC', es: 'Seguridad y KYC' },
    col: 3,
    row: 3,
    items: [
      { label: same('Didit'), sub: [{ en: 'KYC and document validation', es: 'KYC y validación de documentos' }] },
      { label: same('Firebase'), sub: [{ en: 'Gmail · iCloud · phone', es: 'Gmail · iCloud · teléfono' }] },
    ],
    desc: {
      en: 'I use Didit to verify identity and validate documents, and Firebase for sign-up and authentication.',
      es: 'Uso Didit para verificar identidad y validar documentos, y Firebase para el registro y la autenticación.',
    },
  },
]
