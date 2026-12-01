# Contenido del HOME — propuesta 06 (Mesa de trabajo)

Exportado el 2026-11-30 desde `ui-lab/src/content.ts`, `src/versions/mesa/*.tsx` y `screens.ts`.
Está todo el texto visible de la página, en el orden en que aparece, en inglés y en español.

## Cómo editarlo

- **No cambies los identificadores** `[entre.corchetes]`: son los que uso para saber dónde va cada texto.
  Si querés borrar un texto, dejá el identificador y escribí `(eliminar)`.
- **Cada texto tiene EN y ES.** Si escribís solo uno, lo marco y te pregunto antes de traducir.
- **Marcas de formato** (funcionan en los textos de `content.ts`, marcados con ✎):
  - `**negrita**`
  - `==resaltado==`: en la carátula sale como marcador amarillo, en el perfil como subrayado a lápiz rojo y en
    el visor de proyectos como marcador.
- **Podés agregar ítems** a las listas (hechos, tags, cifras, ítems del stack) con el mismo formato.
  Si agregás una sección o una ficha nueva, describila y la diseño.
- Lo marcado **🔒 fijo** son datos o enlaces. Cambialo solo si de verdad cambió (por ejemplo, otro email).
- Regla del sitio: cifras y estados reales, sin inflar. Si un número nuevo no sale de un documento del
  proyecto, avisame de dónde sale.

---

## 0. Barra superior (fija)

[nav.logo] 🔒 E·CHYRNIA

[nav.profile]
- EN: Profile
- ES: Perfil

[nav.stack]
- EN: Stack
- ES: Stack

[nav.experience]
- EN: Experience
- ES: Experiencia

[nav.projects]
- EN: Projects
- ES: Proyectos

[nav.contact]
- EN: Contact
- ES: Contacto

[nav.lang] (botón de idioma; muestra el idioma al que cambia)
- EN: ES
- ES: EN

---

## 1. Carátula (hero)

[hero.job] ✎ (cabecera de la hoja, etiqueta «JOB»)
- EN: PORTFOLIO — COVER SHEET
- ES: PORTFOLIO — CARÁTULA

[hero.area.label]
- EN: AREA
- ES: ÁREA

[hero.area.value]
- EN: Backend · APIs
- ES: Backend · APIs

[hero.date.label] (el valor es la fecha del día, automática)
- EN: DATE
- ES: FECHA

[hero.name] 🔒 ENRIQUE / CHYRNIA

[hero.role] ✎
- EN: Backend · APIs & Integration · Cloud systems
- ES: Backend · APIs & Integración · Sistemas cloud

[hero.lead] ✎
- EN: I build backend for web systems: APIs, integration with external services, data, and cloud deployment. I work ==API-first== and write down technical decisions with their trade-offs.
- ES: Hago backend para sistemas web: APIs, integración con servicios externos, datos y despliegue en cloud. Trabajo ==API-first== y dejo anotadas las decisiones técnicas con sus trade-offs.

[hero.fact1] ✎ (título | texto)
- EN: Backend | APIs · integration · deployment
- ES: Backend | APIs · integración · despliegue

[hero.fact2] ✎
- EN: API-first | the contract as source of truth
- ES: API-first | el contrato como fuente de verdad

[hero.fact3] ✎
- EN: Cloud | deployed and tested modules
- ES: Cloud | módulos desplegados y probados

[hero.photo.caption] ✎ (pie de la foto)
- EN: ATTACHMENT · PHOTO 01
- ES: ADJUNTO · FOTO 01

[hero.photo.alt] ✎ (texto alternativo de la foto, para lectores de pantalla)
- EN: Portrait of Enrique Chyrnia
- ES: Retrato de Enrique Chyrnia

[hero.stamp] (sello rojo sobre la hoja)
- EN: API-FIRST
- ES: API-FIRST

---

## 2. Perfil — «DOC. 01»

[profile.title] ✎ (título sobre la plancha)
- EN: Who I am and how I work
- ES: Quién soy y cómo trabajo

[profile.lede] ✎ (párrafo grande, columna izquierda)
- EN: Software developer focused on **backend, APIs, and integration**. I like being in the whole cycle, from modeling the data to seeing the system deployed and running.
- ES: Desarrollador de software con foco en **backend, APIs e integración**. Me gusta estar en todo el ciclo, desde modelar los datos hasta ver el sistema desplegado y andando.

[profile.note1] ✎ (columna derecha)
- EN: I work ==API-first==: contract first, code second, so frontend and backend can move forward in parallel without stepping on each other. Decisions get written down with their alternatives and trade-offs, so anyone on the team can pick them up later.
- ES: Trabajo ==API-first==: primero el contrato, después el código, para que frontend y backend avancen en paralelo sin pisarse. Las decisiones quedan escritas con sus alternativas y trade-offs, para que cualquiera del equipo pueda retomarlas después.

[profile.note2] ✎
- EN: I'm still studying computer engineering; what I know comes from building and running real systems.
- ES: Sigo estudiando ingeniería informática; lo que sé viene de construir y operar sistemas reales.

### Fichas de doble cara (3)

[profile.cards.kicker] (arriba de cada frente)
- EN: How I work
- ES: Cómo trabajo

[profile.cards.flip] (frente)
- EN: Flip
- ES: Dar vuelta

[profile.cards.back] (dorso)
- EN: Back
- ES: Volver

[profile.card1.title] ✎ (frente)
- EN: From requirement to deploy
- ES: Del requerimiento al deploy

[profile.card1.text] ✎ (dorso)
- EN: I'm involved from technical analysis through deployment, collaborating on decisions with the team and documenting them.
- ES: Participo desde el análisis técnico hasta el despliegue, colaborando en las decisiones junto al equipo y dejándolas documentadas.

[profile.card2.title] ✎
- EN: Backend & systems
- ES: Backend & sistemas

[profile.card2.text] ✎
- EN: Java/Spring backend modules in the cloud, contract-first REST APIs, and integrations with external services that support the product.
- ES: Módulos backend Java/Spring en cloud, APIs REST contract-first e integraciones con servicios externos que sostienen el producto.

[profile.card3.title] ✎
- EN: Technical honesty
- ES: Honestidad técnica

[profile.card3.text] ✎
- EN: If something's missing or risky (security, tech debt), I say so before it becomes a problem — and it goes on record.
- ES: Si algo falta o es un riesgo (seguridad, deuda), lo digo antes de que sea un problema — y queda por escrito.

> Cada frente lleva un dibujito (1: flujo con tilde, 2: capas de servidor, 3: triángulo de advertencia).
> Si cambiás el sentido de una ficha, decime y ajusto el dibujo.

---

## 3. Stack — «DWG. 02» (mapa de tecnologías)

> Actualizado el 2026-11-30 con el contenido que definiste. Los datos viven en `src/versions/mesa/stack.ts`.
> AWS va al centro, conectada con las otras seis áreas: son asociaciones del stack, no la topología de un
> sistema. Backend y AWS llevan énfasis rojo permanente. Cada tarjeta tiene un botón «Detalle» que despliega
> la descripción dentro de la misma tarjeta.
> Los textos en inglés son traducción mía de tu versión en español: revisalos.

[stack.title]
- EN: Technologies I work with
- ES: Tecnologías que manejo

[stack.aside]
- EN: System map
- ES: Mapa de sistema

(Formato de los ítems: `ítem` y, debajo con `>`, las herramientas relacionadas.)

[stack.backend] (arriba a la izquierda, énfasis)
- Título: Backend
- Ítems: Java · Spring Boot > Spring Security / EN: REST APIs · OpenAPI — ES: APIs REST · OpenAPI
- Detalle EN: I build services and business rules with Java and Spring Boot. I use Spring Security to secure the backend and OpenAPI to define the REST API contracts.
- Detalle ES: Desarrollo servicios y reglas de negocio con Java y Spring Boot. Uso Spring Security para la seguridad del backend y OpenAPI para definir los contratos de las APIs REST.

[stack.aws] (centro, énfasis)
- Título EN: Architecture on AWS — ES: Arquitectura en AWS
- Ítems: ECS Fargate · SQS · IAM / Terraform · Docker / CI/CD
- Detalle EN: I design solutions on AWS, deploy services on ECS Fargate and work with SQS and IAM. I use Terraform for the infrastructure, Docker for containers and CI/CD to automate integration and deployment.
- Detalle ES: Diseño soluciones en AWS, despliego servicios en ECS Fargate y trabajo con SQS e IAM. Uso Terraform para la infraestructura, Docker para los contenedores y CI/CD para automatizar la integración y el despliegue.

[stack.data] (arriba a la derecha)
- Título EN: Data & storage — ES: Datos y almacenamiento
- Ítems: PostgreSQL > PostGIS · geolocation / geolocalización, Flyway · migrations / migraciones — Redis — S3 > S3 Glacier · archiving / archivado
- Detalle EN: I work with PostgreSQL, PostGIS for geographic data and Flyway for migrations. I use Redis as a cache and S3 to store files, with S3 Glacier for archiving.
- Detalle ES: Trabajo con PostgreSQL, PostGIS para datos geográficos y Flyway para las migraciones. Uso Redis como caché y S3 para almacenar archivos, con S3 Glacier para archivado.

[stack.web] (centro a la izquierda)
- Título EN: Web & mobile — ES: Web y móvil
- Ítems: TypeScript / React > Vite / React Native
- Detalle EN: I build web interfaces with React and Vite, and mobile apps with React Native. I use TypeScript across these interfaces.
- Detalle ES: Desarrollo interfaces web con React y Vite, y aplicaciones móviles con React Native. Uso TypeScript en estas interfaces.

[stack.payments] (centro a la derecha)
- Título EN: Payment gateways — ES: Pasarelas de pago
- Ítems: Payway · Bancard
- Detalle EN: I integrated Payway and Bancard to process payments and check their results.
- Detalle ES: Integré Payway y Bancard para procesar pagos y consultar sus resultados.

[stack.billing] (abajo a la izquierda)
- Título EN: Automated invoicing — ES: Facturación automática
- Ítems: Koape > Paraguay / TusFacturas > Argentina
- Nota separada EN: Asynchronous processing — ES: Procesamiento asíncrono
- Detalle EN: I integrated Koape for Paraguay and TusFacturas for Argentina, with asynchronous processing to issue invoices.
- Detalle ES: Integré Koape para Paraguay y TusFacturas para Argentina, con procesamiento asíncrono para la emisión de comprobantes.

[stack.kyc] (abajo a la derecha)
- Título EN: Security & KYC — ES: Seguridad y KYC
- Ítems: Didit > KYC and document validation / KYC y validación de documentos — Firebase > Gmail · iCloud · phone / teléfono
- Detalle EN: I use Didit to verify identity and validate documents, and Firebase for sign-up and authentication.
- Detalle ES: Uso Didit para verificar identidad y validar documentos, y Firebase para el registro y la autenticación.

[stack.details.button]
- EN: Details
- ES: Detalle

(Se quitaron la nota «Sobre el frontend…» y el rótulo del plano.)

---

## 4. Experiencia — «DOC. 03»

[experience.title] ✎
- EN: Work experience — Backend & infrastructure
- ES: Experiencia laboral — Backend e infraestructura

[experience.form.labels] (etiquetas del formulario)
- EN: Company · Role · Period
- ES: Empresa · Puesto · Período

[experience.company] ✎
- EN: Mas Que Bien Service · digital services
- ES: Mas Que Bien Service · servicios digitales

[experience.role] ✎
- EN: Backend Developer
- ES: Desarrollador Backend

[experience.dates] ✎
- EN: January 2026 – present
- ES: enero 2026 – actualidad

[experience.note] ✎
- EN: I work at **Mas Que Bien Service**, in charge of backend and technical infrastructure on an operational platform with applications for users, professionals, and the internal team. Three areas fell to me: backend architecture and cloud infrastructure, user registration, and the internal team's backoffice.
- ES: Trabajo en **Mas Que Bien Service**, como encargado del backend y la infraestructura técnica de una plataforma operativa con aplicaciones para usuarios, profesionales y equipo interno. Me tocaron tres áreas: la arquitectura backend e infraestructura cloud, el registro de usuarios y el backoffice del equipo interno.

[experience.check1] ✎ (casillas tildadas)
- EN: Modular backend & cloud infrastructure
- ES: Backend modular e infraestructura cloud

[experience.check2] ✎
- EN: Onboarding & user registration
- ES: Onboarding y registro de usuarios

[experience.check3] ✎
- EN: Operational backoffice
- ES: Backoffice operativo

[experience.cta] ✎ (botón; lleva a experiencia-backend-plataforma.html)
- EN: View work experience
- ES: Ver experiencia laboral

### Adjunto: Chambito

[chambito.kicker]
- EN: Attachment · the app I work on
- ES: Adjunto · la app en la que trabajo

[chambito.name] 🔒 Chambito (logotipo de la marca)

[chambito.by]
- EN: Mas Que Bien Service
- ES: Mas Que Bien Service

[chambito.appstore] (botón) 🔒 enlace: https://apps.apple.com/py/app/chambito/id6793927577
- EN: Download on the / App Store
- ES: Descargar en / App Store

[chambito.googleplay] (botón) 🔒 enlace: https://play.google.com/store/apps/details?id=com.masquebienservice.chambito
- EN: Get it on / Google Play
- ES: Disponible en / Google Play

> Hoy la ficha de Chambito no dice qué es la app. Si querés sumar una línea (qué hace, para quién),
> escribila acá: `[chambito.desc]` EN / ES.

[experience.postit] ✎ (post-it amarillo)
- EN: The case is published without internal material: no source code, no screenshots, no real topology, no credentials and no internal product names. The diagrams were redrawn and simplified.
- ES: El caso se publica sin material interno: sin código fuente, sin capturas, sin la topología real, sin credenciales y sin los nombres de los productos internos. Los diagramas están redibujados y simplificados.

> Ojo: el post-it dice «sin los nombres de los productos internos» y ahora la hoja muestra Chambito.
> No es una contradicción, porque Chambito es pública y está en las tiendas, pero quizás convenga
> reformular el post-it.

---

## 5. Proyectos — «DOC. 04»

[projects.title] ✎
- EN: My own product, end to end
- ES: Producto propio, de punta a punta

[projects.hint.desktop]
- EN: Hover a folder to peek inside, click it to spread the screens, then pick any screen to see it full size.
- ES: Pasá el mouse para espiar la carpeta, hacé clic para desplegar las pantallas y elegí cualquiera para verla en grande.

[projects.hint.mobile]
- EN: Tap a folder to spread the screens, then tap any screen to see it full size.
- ES: Tocá una carpeta para desplegar las pantallas y tocá cualquiera para verla en grande.

[projects.btn.screens] (botón; el número es automático)
- EN: Screens · N
- ES: Pantallas · N

[projects.btn.screens.tooltip]
- EN: Opens the first screen; use ← → to browse
- ES: Abre la primera pantalla; usá ← → para recorrerlas

[projects.cta] ✎ (botón a la página del proyecto)
- EN: View project
- ES: Ver proyecto

Orden actual de las carpetas: Ryguasu, EmuRV, Fil-Grama.

### Ryguasu 🔒 enlace: ryguasu.html

[ryguasu.role] ✎
- EN: Personal project · backend & infrastructure
- ES: Proyecto propio · backend e infraestructura

[ryguasu.stamp] ✎ (sello verde)
- EN: Backend in production
- ES: Backend en producción

[ryguasu.note] ✎ (resumen en el visor)
- EN: Multi-tenant SaaS for inventory, sales, and point of sale, aimed at small retail in Paraguay: weighted-average costing, immutable sale snapshots, multi-currency, and an offline-first POS. ==I designed and built the backend and its infrastructure==: tenant isolation with PostgreSQL Row Level Security that fails closed, encrypted backups with a production-tested restore, and 49 documented technical decisions.
- ES: SaaS multi-tenant de inventario, ventas y punto de venta, apuntado a comercios chicos de Paraguay: costo promedio ponderado, snapshots de venta inmutables, multi-moneda y un POS offline-first. ==Diseñé y construí el backend y su infraestructura==: aislamiento de tenants con Row Level Security de PostgreSQL que falla cerrado, backups cifrados con restore probado en producción y 49 decisiones técnicas documentadas.

[ryguasu.figures] ✎ (cifras grandes en el visor: valor | etiqueta)
- EN: 49 | documented technical decisions
- ES: 49 | decisiones técnicas documentadas

[ryguasu.tags] ✎ (mismo texto en EN y ES, salvo el tercero)
- EN: Java 25 · Spring Boot / PostgreSQL · RLS / Multi-tenant SaaS / Fly.io · Cloudflare / Testcontainers
- ES: Java 25 · Spring Boot / PostgreSQL · RLS / SaaS multi-tenant / Fly.io · Cloudflare / Testcontainers

[ryguasu.screen1] (captura del POS)
- Título EN: POS in use, sale in progress
- Título ES: POS en uso, venta en curso
- Texto EN: A ticket with products by code and by weight (scale), total in Gs. — and top right, “Offline — 3 sales queued”: the till keeps selling without internet.
- Texto ES: Ticket con productos por código y por peso (balanza), total en Gs. — y arriba a la derecha, “Sin conexión — 3 ventas en cola”: la caja sigue vendiendo sin internet.

[ryguasu.screen2] (diagrama de infraestructura)
- Título EN: Infrastructure
- Título ES: Infraestructura
- Texto EN: Ryguasu infrastructure: Cloudflare Pages and API ingress, Fly Machines, managed Postgres, and encrypted R2 backups.
- Texto ES: Infraestructura de Ryguasu: Cloudflare Pages y entrada de la API, Fly Machines, Postgres administrado y backups cifrados en R2.

### EmuRV 🔒 enlace: emurv.html

[emurv.role] ✎
- EN: Undergraduate thesis · whole system
- ES: Trabajo final de grado · sistema completo

[emurv.stamp] ✎ (sello verde)
- EN: Compliance verified
- ES: Compliance verificado

[emurv.note] ✎
- EN: A desktop environment for learning RISC-V assembly. I wrote the assembler with line-and-column diagnostics, emulated devices (320×240 screen and MMIO keyboard), a headless CLI and a GDB stub. Validation: 78/78 official riscv-tests, 72/72 results matching the official RISC-V reference model, and 28–120× RARS in the benchmark. **Browser demo available.**
- ES: Un entorno de escritorio para aprender ensamblador RISC-V. Escribí el ensamblador con diagnósticos por línea y columna, los dispositivos emulados (pantalla de 320×240 y teclado MMIO), un CLI sin interfaz y un servidor GDB. Validación: 78/78 riscv-tests oficiales, 72/72 resultados idénticos al modelo de referencia oficial de RISC-V y 28–120× la velocidad de RARS en el benchmark. **Demo disponible en el navegador.**

[emurv.figures] ✎
- EN: 78/78 | official riscv-tests · 72/72 | match the RISC-V reference model · 28–120× | RARS, benchmark
- ES: 78/78 | riscv-tests oficiales · 72/72 | idénticos al modelo de referencia · 28–120× | RARS, benchmark

[emurv.tags] ✎
- EN/ES: Rust · Tauri 2 / Unicorn Engine / RV32IMAFDC · RV64IM / TypeScript · CodeMirror 6 / RISCOF · riscv-tests

[emurv.screen1]
- Título EN: Main view
- Título ES: Vista principal
- Texto EN: Editor on the left, machine on the right. Registers are always visible and come first; Memory folds; Debug starts collapsed and reveals itself the moment you set your first breakpoint.
- Texto ES: Editor a la izquierda, máquina a la derecha. Registros está siempre a la vista y va primero; Memoria se pliega; Depuración arranca plegada y se revela sola apenas ponés el primer breakpoint.

[emurv.screen2]
- Título EN/ES: Retro-CRT
- Texto EN: Amber phosphor and scanlines. The editor's syntax colours follow the theme tokens too — CodeMirror reads the same variables.
- Texto ES: Fósforo ámbar y líneas de barrido. Los colores de sintaxis del editor también siguen los tokens del tema — CodeMirror lee las mismas variables.

[emurv.screen3]
- Título EN: Ten lessons
- Título ES: Diez lecciones
- Texto EN: Registers → arithmetic → memory → conditionals → loops → functions and the stack → syscalls → multi-file → MMIO and real time → traps, your first mini-kernel. Opening one loads its code into the editor.
- Texto ES: Registros → aritmética → memoria → condicionales → bucles → funciones y pila → syscalls → multi-archivo → MMIO y tiempo real → traps, tu primer mini-kernel. Abrir una carga su código en el editor.

[emurv.screen4]
- Título EN: Build your own
- Título ES: Armá el tuyo
- Texto EN: One colour control per token — surfaces, text, accent, states and editor syntax — with live preview, export/import as JSON, and a contrast warning that informs without blocking: it is your theme.
- Texto ES: Un control de color por token — superficies, texto, acento, estados y sintaxis del editor — con preview en vivo, exportar e importar como JSON, y un aviso de contraste que informa sin bloquear: es tu tema.

### Fil-Grama 🔒 enlace: fil-grama-report.html

[filgrama.role] ✎
- EN: Personal project · founder & developer
- ES: Proyecto propio · fundador y desarrollador

[filgrama.stamp] ✎ (sello ámbar)
- EN: In development
- ES: En desarrollo

[filgrama.note] ✎
- EN: Social media analytics platform for marketing agencies: it centralizes Instagram, Facebook, and TikTok metrics, keeps its own day-by-day history, and builds reports per client. ==I designed, built, and deployed it myself==: backend, frontend, integrations, and the infrastructure on Vultr and Cloudflare.
- ES: Plataforma de analytics de redes sociales para agencias de marketing: centraliza métricas de Instagram, Facebook y TikTok, guarda historial propio día a día y arma reportes por cliente. ==Lo diseñé, construí y desplegué yo==: backend, frontend, integraciones y la infraestructura en Vultr y Cloudflare.

[filgrama.figures] ✎ (hoy no tiene cifras; podés sumar si hay datos reales)
- EN: —
- ES: —

[filgrama.tags] ✎
- EN/ES: Java · Spring Boot / React · TypeScript / PostgreSQL / TikTok API · Meta Graph API / Vultr · Cloudflare

[filgrama.screen1]
- Título EN: Client dashboard
- Título ES: Dashboard del cliente
- Texto EN: Reach, interactions, engagement and followers, over the history the daily job built.
- Texto ES: Alcance, interacciones, engagement y seguidores, sobre el historial que armó el job diario.

[filgrama.screen2]
- Título EN: Compare accounts
- Título ES: Comparar cuentas
- Texto EN: Reach, followers, interactions and engagement side by side, as a table or bars.
- Texto ES: Alcance, seguidores, interacciones y engagement lado a lado, en tabla o en barras.

[filgrama.screen3]
- Título EN: Automated report
- Título ES: Reporte automático
- Texto EN: KPIs by network with the change against the previous period, exported to PDF or Markdown.
- Texto ES: KPIs por red con la variación contra el período anterior, exportado a PDF o Markdown.

[filgrama.screen4]
- Título EN: Infrastructure
- Título ES: Infraestructura
- Texto EN: Fil-grama infrastructure: Cloudflare Pages and R2, a Vultr VPS with Caddy, Spring Boot and PostgreSQL, and the TikTok and Meta APIs.
- Texto ES: Infraestructura de Fil-grama: Cloudflare Pages y R2, un VPS de Vultr con Caddy, Spring Boot y PostgreSQL, y las APIs de TikTok y Meta.

> Los textos de las pantallas vienen de las páginas de cada proyecto. Si los cambiás acá, cambian solo
> en el HOME. Si querés que coincidan, decime y actualizo también las páginas de proyecto.

---

## 6. Contacto

[contact.title] ✎
- EN: Contact
- ES: Contacto

[contact.p] ✎
- EN: I'm open to backend, API, and integration work. Write me about jobs, projects, or anything technical.
- ES: Estoy abierto a trabajo de backend, APIs e integraciones. Escribime nomás — por trabajo, proyectos o lo que sea técnico.

[contact.email] 🔒 www.enririos@gmail.com

[contact.linkedin] 🔒 linkedin.com/in/enrique-rios4 (https://www.linkedin.com/in/enrique-rios4/)

[contact.copied] (aparece al arrancar el ticket)
- EN: Email copied to the clipboard ✓
- ES: Email copiado al portapapeles ✓

[contact.newticket]
- EN: New ticket
- ES: Otro ticket

### Ticket

[ticket.kicker]
- EN: Admit one · contact
- ES: Pase · contacto

[ticket.labels] Email · LinkedIn

[ticket.row] ✎ (línea de abajo del ticket)
- EN: Enrique Chyrnia · Backend · APIs · Architecture
- ES: Enrique Chyrnia · Backend · APIs · Arquitectura

[ticket.stub] (talón rojo)
- EN: Tear ✂
- ES: Arrancar ✂

---

## 7. Pie de página

[footer.left]
- EN/ES: *** END OF JOB ***

[footer.center] (el año es automático)
- EN/ES: © 2026 Enrique Chyrnia

[footer.right]
- EN: Back to top ↑
- ES: Volver arriba ↑

---

## 8. Textos de accesibilidad y metadatos (opcional)

Estos no se ven, pero los leen los lectores de pantalla o salen al compartir el enlace.

[a11y.nav] EN: Sections · ES: Secciones

[a11y.flipcard] EN: «{título}: flip the card to read it» · ES: «{título}: dar vuelta la ficha para leerla»

[a11y.ticket] EN: Tear off the stub to copy the email · ES: Arrancá el talón para copiar el email

[a11y.viewer] EN: Screens and summary of the project. Use the arrow keys to change screen. · ES: Pantallas y resumen del proyecto. Usá las flechas para cambiar de pantalla.

[a11y.viewer.buttons] EN: Close / Previous screen / Next screen · ES: Cerrar / Pantalla anterior / Pantalla siguiente

[meta.title] (título de la pestaña; hoy es el del laboratorio, se define al publicar)
- EN: —
- ES: —

[meta.description] (descripción al compartir el enlace; se define al publicar)
- EN: —
- ES: —
