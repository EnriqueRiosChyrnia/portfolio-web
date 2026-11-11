/* Diccionario EN/ES — Legajo de experiencia (backend e infraestructura). */
(function () {
  "use strict";
  window.SiteI18n = window.SiteI18n || {};
  var d = (window.SiteI18n.dict = window.SiteI18n.dict || {});

  function add(map) { Object.keys(map).forEach(function (k) { d[k] = map[k]; }); }

  add({
    "ex.jump": {"en": "Explore the product flows", "es": "Ver los recorridos del producto"},
    "eng.jump": {"en": "See the engineering decisions", "es": "Ver las decisiones de ingeniería"},

    "ex.label": {"en": "EXHIBIT · PRODUCT FLOWS", "es": "ANEXO · RECORRIDOS DEL PRODUCTO"},
    "ex.title": {"en": "The same rules, connected across the app", "es": "Las mismas reglas, conectadas en la app"},
    "ex.note": {"en": "Redrawn functional illustrations with fictional data, not screenshots or a live app. They explain my implementation; the final visual refinement was a teammate’s contribution.", "es": "Ilustraciones funcionales redibujadas con datos ficticios; no son capturas ni una app en vivo. Explican mi implementación; el refinamiento visual final fue aporte de un compañero."},
    "ex.schedule.title": {"en": "Request a service", "es": "Solicitar servicio"},
    "ex.schedule.now": {"en": "Now", "es": "Ahora"},
    "ex.schedule.later": {"en": "Another day", "es": "Otro día"},
    "ex.schedule.when": {"en": "When and where", "es": "Cuándo y dónde"},
    "ex.schedule.slot": {"en": "Tomorrow · 09:00", "es": "Mañana · 09:00"},
    "ex.schedule.duration": {"en": "2 hours · saved address", "es": "2 horas · dirección guardada"},
    "ex.schedule.status": {"en": "Confirmed service", "es": "Servicio confirmado"},
    "ex.schedule.action": {"en": "View location on map", "es": "Ver ubicación en el mapa"},
    "ex.schedule.cap": {"en": "01 · Scheduling without starting over", "es": "01 · Agendar sin empezar de nuevo"},
    "ex.schedule.desc": {"en": "Shared dates, locations and history connect immediate work, future bookings and repeat hiring.", "es": "Fechas, ubicaciones e historial compartidos conectan pedidos inmediatos, futuros y recontrataciones."},
    "ex.map.title": {"en": "Service location", "es": "Ubicación del servicio"},
    "ex.map.location": {"en": "Authorized destination", "es": "Destino autorizado"},
    "ex.map.action": {"en": "Route from real GPS", "es": "Ruta desde GPS real"},
    "ex.map.stop": {"en": "Close → stop navigation", "es": "Cerrar → detener navegación"},
    "ex.map.cap": {"en": "02 · Location on demand", "es": "02 · Ubicación bajo demanda"},
    "ex.map.desc": {"en": "Opening the map activates the required resources. Leaving or backgrounding stops GPS and voice, and cancels route work.", "es": "Abrir el mapa activa los recursos necesarios. Salir o pasar a segundo plano detiene GPS y voz, y cancela el cálculo de ruta."},
    "ex.wallet.title": {"en": "Payment status", "es": "Estado del pago"},
    "ex.wallet.status": {"en": "Pending confirmation", "es": "Confirmación pendiente"},
    "ex.wallet.card": {"en": "Existing payment attempt", "es": "Intento de pago existente"},
    "ex.wallet.message": {"en": "Check its status before creating another.", "es": "Consultar su estado antes de crear otro."},
    "ex.wallet.action": {"en": "Checking payment…", "es": "Consultando pago…"},
    "ex.wallet.retry": {"en": "Retry only when allowed", "es": "Reintentar solo si está permitido"},
    "ex.wallet.cap": {"en": "03 · Recover instead of duplicating", "es": "03 · Recuperar en vez de duplicar"},
    "ex.wallet.desc": {"en": "The wallet resumes a pending operation, checks its status in the foreground and uses the backend’s decision to enable a retry.", "es": "La billetera retoma la operación pendiente, consulta su estado en primer plano y usa la decisión del backend para habilitar el reintento."},
    "eng.label": {"en": "EXHIBIT · ENGINEERING DECISIONS", "es": "ANEXO · DECISIONES DE INGENIERÍA"},
    "eng.title": {"en": "What makes these flows dependable", "es": "Qué sostiene estos recorridos"},
    "eng.pay.title": {"en": "One attempt, one tracked outcome", "es": "Un intento, un resultado trazable"},
    "eng.pay.pending": {"en": "Resume the pending attempt", "es": "Retomar el intento pendiente"},
    "eng.pay.check": {"en": "Check backend + payment provider status", "es": "Consultar estado en backend y pasarela"},
    "eng.pay.wait": {"en": "Unresolved → keep waiting", "es": "Sin resolver → mantener pendiente"},
    "eng.pay.result": {"en": "Resolved → show outcome / allowed retry", "es": "Resuelto → mostrar resultado / reintento permitido"},
    "eng.pay.desc": {"en": "I connected state recovery, progressive checks and backend retry controls. An expired link alone does not prove that no payment occurred.", "es": "Conecté recuperación de estado, consultas progresivas y controles de reintento del backend. Un enlace vencido por sí solo no demuestra que no hubo un pago."},
    "eng.pay.more": {"en": "The boundary I protected", "es": "La frontera que protegí"},
    "eng.pay.detail": {"en": "Idempotency, webhooks and reconciliation remain authoritative. The UI does not clear a pending operation on a timer or infer a safe retry from a network error.", "es": "La idempotencia, los webhooks y la conciliación conservan la autoridad. La UI no borra un pendiente por un temporizador ni deduce un reintento seguro de un error de red."},
    "eng.release.title": {"en": "From source to compatible delivery", "es": "De la fuente a una entrega compatible"},
    "eng.release.test": {"en": "Source → contracts + regression checks", "es": "Fuente → contratos y regresiones"},
    "eng.release.backend": {"en": "Backend → migrations + monitoring", "es": "Backend → migraciones y monitoreo"},
    "eng.release.mobile": {"en": "Android / iOS → build or compatible OTA", "es": "Android / iOS → build u OTA compatible"},
    "eng.release.artifact": {"en": "Inspect published manifests, bundles and assets", "es": "Inspeccionar manifiestos, bundles y assets publicados"},
    "eng.release.desc": {"en": "I checked what was packaged and served, preserving runtime compatibility and separating backend deployment from mobile distribution.", "es": "Comprobé lo empaquetado y lo servido, conservando compatibilidad de runtime y separando despliegue backend de distribución móvil."},
    "eng.release.more": {"en": "What publication proves", "es": "Qué acredita la publicación"},
    "eng.release.detail": {"en": "A published update is not proof of installation or a completed real payment. The records distinguish distribution, device reception and physical functional QA.", "es": "Una actualización publicada no prueba su instalación ni un pago real completado. Los registros distinguen distribución, recepción en dispositivos y QA funcional física."},
    "eng.evidence": {"en": "Evidence: November 2026 implementation and release records, with focused mobile and backend checks. End-to-end GPS, voice and payment checks on physical devices remain a separate validation.", "es": "Respaldo: registros de implementación y entrega de noviembre de 2026, con pruebas focales móviles y backend. La validación integral de GPS, voz y pagos en dispositivos físicos se distingue de esas comprobaciones."},
    "modules.delivery.text": {"en": "I prepared backend releases, native Android/iOS builds and Expo/EAS OTA updates. Regression checks, artifact inspection and runtime compatibility connect implementation to distribution.", "es": "Preparé entregas de backend, builds nativas Android/iOS y actualizaciones OTA con Expo/EAS. Las regresiones, la inspección de artefactos y la compatibilidad de runtime conectan la implementación con su distribución."},
    "modules.delivery.title": { en: "Compatible releases", es: "Entregas compatibles" },
    "modules.payments.text": { en: "I integrated <b>Payway and Bancard</b> for checkout and card management, with idempotency, webhooks, reconciliation and controlled retries. For invoicing I implemented <b>Koape in Paraguay and TusFacturas in Argentina</b>: preparation, asynchronous processing, status tracking and fiscal document retrieval.", es: "Integré <b>Payway y Bancard</b> para checkout y gestión de tarjetas, con idempotencia, webhooks, conciliación y reintentos controlados. Para facturación implementé <b>Koape en Paraguay y TusFacturas en Argentina</b>: preparación, procesamiento asíncrono, seguimiento de estados y recuperación de documentos fiscales." },
    "modules.payments.title": { en: "Payments and electronic invoicing", es: "Pagos y facturación electrónica" },
    "modules.scheduled.text": {"en": "I implemented scheduling, applications, confirmations, history and repeat bookings. Immediate and future work share availability checks and concurrency controls; common mobile components preserve context between these flows.", "es": "Implementé el agendamiento, las postulaciones, las confirmaciones, el historial y la recontratación. Los pedidos inmediatos y futuros comparten controles de disponibilidad y concurrencia; los componentes móviles comunes conservan el contexto entre estos recorridos."},
    "modules.scheduled.title": { en: "Scheduled services", es: "Servicios agendados" },
    "modules.commerce.text": { en: "I built publishing and application flows, hiring, attendance and work completion, chat, history and wallet views. The backend validates ownership and transitions, and preserves the agreed economic terms. The mobile interface connects those rules into a usable flow.", es: "Armé los flujos de publicación y postulación, contratación, asistencia y cierre del trabajo, chat, historial y billetera. El backend valida quién puede actuar y los cambios de estado, y conserva las condiciones económicas acordadas. La interfaz móvil conecta esas reglas en un recorrido funcional." },
    "modules.commerce.title": { en: "Commerce hiring", es: "Contratación para comercios" },
    "modules.lede": { en: "These are the product areas I built end to end. My responsibility covered the API, state transitions, persistence and a functional interface; the final visual refinement was a shared effort with my teammate.", es: "Estas son las áreas de producto que desarrollé de punta a punta. Mi responsabilidad cubrió la API, los cambios de estado, la persistencia y una interfaz funcional; el refinamiento visual final fue un trabajo compartido con mi compañero." },
    "modules.role": { en: "Functional implementation · backend and mobile", es: "Implementación funcional · backend y móvil" },
    "modules.title": { en: "From business rules to the mobile interface", es: "De las reglas de negocio a la interfaz móvil" },
    "modules.sheet": { en: "Product modules", es: "Módulos de producto" },
    "modules.piece": { en: "piece 02 of 07", es: "pieza 02 de 07" },
    "nav.modulos": { en: "Product modules", es: "Módulos" },
    /* ── meta ── */
    "meta.title": { en: "Work Experience — Full Stack & Cloud · Enrique Chyrnia", es: "Experiencia laboral — Full Stack y cloud · Enrique Chyrnia" },
    "meta.description": { en: "Full Stack development at Mas Que Bien Service: commerce, scheduled services, mobile interfaces, Payway/Bancard payments, Koape/TusFacturas invoicing and AWS infrastructure.", es: "Desarrollo Full Stack en Mas Que Bien Service: Comercios, agendamiento, interfaces móviles, pagos Payway/Bancard, facturación Koape/TusFacturas e infraestructura AWS." },
    "meta.ogTitle": { en: "Work Experience — Full Stack & Cloud · Enrique Chyrnia", es: "Experiencia laboral — Full Stack y cloud · Enrique Chyrnia" },
    "meta.ogDescription": { en: "Full Stack development at Mas Que Bien Service: commerce, scheduled services, mobile interfaces, Payway/Bancard payments, Koape/TusFacturas invoicing and AWS infrastructure.", es: "Desarrollo Full Stack en Mas Que Bien Service: Comercios, agendamiento, interfaces móviles, pagos Payway/Bancard, facturación Koape/TusFacturas e infraestructura AWS." },
    "meta.ogImageAlt": { en: "Enrique Chyrnia — Full Stack · Backend · Mobile · Cloud", es: "Enrique Chyrnia — Full Stack · Backend · Móvil · Cloud" },
    "meta.ogLocale": { en: "en_US", es: "es_PY" },
    "meta.twitterTitle": { en: "Work Experience — Full Stack & Cloud · Enrique Chyrnia", es: "Experiencia laboral — Full Stack y cloud · Enrique Chyrnia" },
    "meta.twitterDescription": { en: "Full Stack development at Mas Que Bien Service: commerce, scheduled services, mobile interfaces, Payway/Bancard payments, Koape/TusFacturas invoicing and AWS infrastructure.", es: "Desarrollo Full Stack en Mas Que Bien Service: Comercios, agendamiento, interfaces móviles, pagos Payway/Bancard, facturación Koape/TusFacturas e infraestructura AWS." },

    /* ── topbar ── */
    "topbar.tid": { en: "EC · Enrique Chyrnia <i>/ File</i>", es: "EC · Enrique Chyrnia <i>/ Legajo</i>" },
    "topbar.home": { en: "← Home", es: "← Inicio" },

    "nav.m1": { en: "Cloud backend", es: "Backend y nube" },
    "nav.m2": { en: "Onboarding", es: "Registro" },
    "nav.m3": { en: "Backoffice", es: "Panel interno" },
    "nav.stack": { en: "Stack", es: "Inventario" },

    "tab": { en: "Full Stack · Cloud", es: "Full Stack · Cloud" },
    "pgh.file": { en: "Experience file", es: "Legajo de experiencia" },

    /* ── portada ── */
    "hero.piece": { en: "cover", es: "portada" },
    "hero.exp": { en: "File 001/EC", es: "Exp. 001/EC" },
    "hero.h1": { en: "Backend, mobile and cloud for a working product", es: "Backend, móvil y cloud para un producto operativo" },
    "hero.stamp": { en: "No internal material", es: "Sin material interno" },
    "hero.f1": { en: "Role", es: "Rol" },
    "hero.f6": { en: "Company", es: "Empresa" },
    "hero.v6": { en: "Mas Que Bien Service", es: "Mas Que Bien Service" },
    "hero.f5": { en: "Period", es: "Período" },
    "hero.v5": { en: "January 2026 – present", es: "enero 2026 – actualidad" },
    "hero.f2": { en: "Engagement", es: "Contrato" },
    "hero.f3": { en: "Fronts", es: "Frentes" },
    "hero.f4": { en: "Stack", es: "Stack" },
    "hero.v1": { en: "Full Stack development", es: "Desarrollo Full Stack" },
    "hero.v2": { en: "employee, under contract", es: "empleado, no freelance" },
    "hero.v3": { en: "Commerce · scheduling · payments", es: "Comercios · agendamiento · pagos" },
    "hero.lede": { en: "At <b>Mas Que Bien Service</b> I am responsible for backend and infrastructure. My work also covers the functional implementation of commerce and scheduled-service modules, from the server to the mobile interface, plus payments and electronic invoicing.", es: "En <b>Mas Que Bien Service</b> soy responsable del backend y la infraestructura. Mi trabajo también abarca la implementación funcional de los módulos de Comercios y agendamiento, desde el servidor hasta la interfaz móvil, además de pagos y facturación electrónica." },
    "hero.cl": { en: "What I actually did", es: "Lo que hice en concreto" },
    "hero.cp": { en: "I implemented the business rules, APIs and functional React Native/Expo interfaces for those modules, the payment and invoicing integrations, and their cloud delivery. A teammate unified the app’s visual style and refined my interfaces. This case describes my responsibilities without claiming authorship of the entire app.", es: "Implementé las reglas de negocio, las APIs y las interfaces funcionales en React Native/Expo de esos módulos, las integraciones de pago y facturación, y su entrega en cloud. Un compañero unificó el estilo visual de la app y pulió mis interfaces. El caso describe mis responsabilidades dentro de ese trabajo en equipo." },

    /* ── 01 ── */
    "s01.piece": { en: "piece 01 of 07", es: "pieza 01 de 07" },
    "s01.sheet": { en: "Context", es: "Contexto" },
    "s01.title": { en: "What an operational platform needs", es: "Lo que necesita una plataforma operativa" },
    "s01.lede": {
      en: "A platform with three faces — users, professionals, an internal team — needs a lot of pieces underneath: a modular backend, clear APIs, external integrations, files, business rules, an admin panel. And each piece has to change without breaking the rest.",
      es: "Una plataforma con tres caras — usuarios, profesionales, equipo interno — necesita un montón de piezas abajo: backend modular, APIs claras, integraciones externas, archivos, reglas de negocio, un panel de administración. Y cada pieza tiene que poder cambiar sin romper al resto."
    },
    "s01.note": { en: "My scope grew beyond backend architecture, registration and the internal panel. It now includes <span class=\"hl\">complete functional product modules</span>: commerce hiring, scheduled work, payment flows and invoicing, with server-side rules and mobile consumers.", es: "Mi alcance se amplió más allá de la arquitectura backend, el registro y el panel interno. Incluye <span class=\"hl\">módulos funcionales completos</span>: contratación para comercios, trabajos agendados, flujos de pago y facturación, con reglas en el servidor y consumidores móviles." },
    "s01.b1t": { en: "Backend & infrastructure", es: "Backend e infraestructura" },
    "s01.b1s": {
      en: "Separation by context, a database per module, API entry layer, caching, and file storage.",
      es: "Separación por contexto, una base por módulo, capa de entrada de la API, caché y almacenamiento de archivos."
    },
    "s01.b2t": { en: "Rules & integrations", es: "Reglas e integraciones" },
    "s01.b2s": {
      en: "Business logic validated on the server, and external providers behind abstraction layers.",
      es: "Lógica de negocio validada en el servidor y proveedores externos detrás de capas de abstracción."
    },
    "s01.b3t": { en: "Documentation & deployment", es: "Documentación y deploy" },
    "s01.b3s": {
      en: "OpenAPI contracts, decisions written down, Terraform, Docker, tests, and deployment on AWS.",
      es: "Contratos OpenAPI, decisiones escritas, Terraform, Docker, pruebas y deploy en AWS."
    },

    /* ── 02 ── */
    "s02.piece": { en: "piece 03 of 07", es: "pieza 03 de 07" },
    "s02.sheet": { en: "Front 1 · backend & cloud", es: "Frente 1 · backend y nube" },
    "s02.title": { en: "Modular backend and cloud infrastructure", es: "Backend modular e infraestructura en la nube" },
    "s02.mrole": { en: "Design and implementation", es: "Diseño e implementación" },
    "s02.lede": {
      en: "<b>The problem.</b> The platform had to split responsibilities, make deploys cheap, organise data by domain, and take on external providers without welding the core logic to any of them.",
      es: "<b>El problema.</b> La plataforma tenía que separar responsabilidades, abaratar los deploys, ordenar los datos por dominio y sumar proveedores externos sin soldarles la lógica del core."
    },
    "s02.note": {
      en: "<b>What I did.</b> A modular backend with services separated by responsibility, a database per module, an API entry layer, caching, file storage, technical docs, and the infrastructure written as code.",
      es: "<b>Lo que hice.</b> Un backend modular con servicios separados por responsabilidad, una base por módulo, capa de entrada de la API, caché, almacenamiento de archivos, documentación técnica y la infraestructura escrita como código."
    },
    "s02.h3a": { en: "How the backend is split", es: "Cómo está partido el backend" },
    "s02.p1": {
      en: "I split it by context, not by technical layer. Every context carries the same three folders: <span class=\"mono\">web</span> with controllers and DTOs, which doesn't know the database exists; <span class=\"mono\">application</span> with the use cases and the rules; <span class=\"mono\">infrastructure</span> with JPA, storage and config. I copied the shape of the microservices we'd migrate to later, so the move would be mechanical.",
      es: "Lo partí por contexto y no por capa técnica. Cada contexto tiene sus tres carpetas: <span class=\"mono\">web</span> con controllers y DTOs, que no sabe que existe la base; <span class=\"mono\">application</span> con los casos de uso y las reglas; <span class=\"mono\">infrastructure</span> con JPA, storage y config. Le copié la forma a los microservicios a los que después había que migrar, así el pase era mecánico."
    },
    "s02.p2": {
      en: "File storage goes in through one interface. In production the files live in <b>Amazon S3</b>; on my machine I run <b>MinIO</b> in Docker against that same interface. Three config properties change and the code stays put. In the database I keep the file's key, never the bytes.",
      es: "El almacenamiento de archivos entra por una sola interfaz. En producción los archivos viven en <b>Amazon S3</b>; en mi máquina levanto <b>MinIO</b> en Docker contra esa misma interfaz. Cambian tres propiedades de configuración y el código queda igual. En la base guardo la clave del archivo, nunca el binario."
    },
    "s02.h3b": { en: "The sheet I fill in before deploying", es: "La planilla que lleno antes de subir" },
    "s02.p3": {
      en: "I don't call a deploy good until every box says where it comes from. The right-hand column is the one that costs work and the one that's worth it.",
      es: "No doy un deploy por bueno hasta que cada casilla tiene de dónde. La columna de la derecha es la que me cuesta y la que sirve."
    },
    "s02.t1": { en: "Modular design", es: "Diseño modular" },
    "s02.t2": { en: "REST APIs", es: "APIs REST" },
    "s02.t3": { en: "Ports and adapters", es: "Puertos y adaptadores" },
    "s02.t4": { en: "Per-module persistence", es: "Persistencia por módulo" },
    "s02.t5": { en: "Migrations", es: "Migraciones" },
    "s02.t6": { en: "Config per environment", es: "Configuración por entorno" },
    "s02.t7": { en: "Infrastructure as code", es: "Infraestructura como código" },
    "s02.t8": { en: "Cloud deployment", es: "Deploy en la nube" },
    "s02.small": {
      en: "Java · Spring Boot — PostgreSQL · Flyway — Redis — object storage — Docker · Terraform · AWS — OpenAPI",
      es: "Java · Spring Boot — PostgreSQL · Flyway — Redis — object storage — Docker · Terraform · AWS — OpenAPI"
    },

    /* ── anexo A ── */
    "diag1.aria": {
      en: "Conceptual diagram of the backend",
      es: "Diagrama conceptual del backend"
    },
    "diag1.interfaces": { en: "Client interfaces", es: "Interfaces cliente" },
    "diag1.appusuarios": { en: "User app", es: "App de usuarios" },
    "diag1.appprofesionales": { en: "Professional app", es: "App de profesionales" },
    "diag1.equipointerno": { en: "Internal team", es: "Equipo interno" },
    "diag1.capaapi": { en: "API layer", es: "Capa de API" },
    "diag1.identidadruteo": { en: "identity + routing", es: "identidad + ruteo" },
    "diag1.serviciosbackend": { en: "Backend services", es: "Servicios del backend" },
    "diag1.servicioa": { en: "Service A", es: "Servicio A" },
    "diag1.serviciob": { en: "Service B", es: "Servicio B" },
    "diag1.servicioc": { en: "Service C", es: "Servicio C" },
    "diag1.respsep": {
      en: "separate responsibilities · one database per module",
      es: "responsabilidades separadas · una base por módulo"
    },
    "diag1.datosarchivos": { en: "Data and files", es: "Datos y archivos" },
    "diag1.datos": { en: "Data", es: "Datos" },
    "diag1.cache": { en: "Cache", es: "Caché" },
    "diag1.archivos": { en: "Files", es: "Archivos" },
    "diag1.objectstorage": { en: "object storage", es: "object storage" },
    "diag1.exterioroperacion": { en: "Outside and operations", es: "Exterior y operación" },
    "diag1.apisexternas": { en: "External APIs", es: "APIs externas" },
    "diag1.observabilidad": { en: "Observability", es: "Observabilidad" },
    "diag1.yconfiguracion": { en: "and configuration", es: "y configuración" },
    "diag1.footer1": {
      en: "Infrastructure as code (Terraform) · container deployment (Docker) · configuration per environment",
      es: "Infraestructura como código (Terraform) · deploy en contenedores (Docker) · configuración por entorno"
    },
    "diag1.footer2": {
      en: "Redrawn and simplified. It does not represent the real topology of anyone's system.",
      es: "Redibujado y simplificado. No representa la topología real de ningún sistema de terceros."
    },
    "diag1.cap": {
      en: "Annex A · the platform, seen from far away.",
      es: "Anexo A · la plataforma, mirada de lejos."
    },

    /* ── anexo B ── */
    "diag2.aria": {
      en: "Contexts and the storage port with its two adapters",
      es: "Los contextos y el puerto de almacenamiento con sus dos adaptadores"
    },
    "diag2.contexto": { en: "Context", es: "Contexto" },
    "diag2.puerto": { en: "Port and adapters", es: "Puerto y adaptadores" },
    "diag2.web": {
      en: "controllers · DTOs · errors. no database here",
      es: "controllers · DTOs · errores. no toca la base"
    },
    "diag2.app": { en: "use cases · business rules", es: "casos de uso · reglas de negocio" },
    "diag2.infra": { en: "persistence · adapters · configuration", es: "persistencia · adaptadores · configuración" },
    "diag2.adentro": { en: "Depends inward", es: "Depende hacia adentro" },
    "diag2.interfaz": { en: "storage interface", es: "interfaz de almacenamiento" },
    "diag2.unasola": { en: "one only, the implementation changes", es: "una sola, la implementación cambia" },
    "diag2.local": { en: "on my machine", es: "en mi máquina" },
    "diag2.nube": { en: "in production", es: "en producción" },
    "diag2.real": { en: "Amazon S3", es: "Amazon S3" },
    "diag2.tres": { en: "3 config properties", es: "3 propiedades de config" },
    "diag2.nocambia": { en: "the code doesn't change between them", es: "el código no cambia entre una y otra" },
    "diag2.cap": {
      en: "Annex B · one context up close, and the seam where the provider gets swapped.",
      es: "Anexo B · un contexto de cerca, y la costura por donde se cambia el proveedor."
    },

    /* ── planilla ── */
    "tbl.h1": { en: "Check", es: "Control" },
    "tbl.h2": { en: "Evidence", es: "Evidencia" },
    "tbl.r1a": { en: "The image works in any environment", es: "La imagen sirve para cualquier entorno" },
    "tbl.r1b": { en: "the Dockerfile doesn't pin the profile: whoever starts it decides", es: "el Dockerfile no fija el perfil: lo decide quien la arranca" },
    "tbl.r2a": { en: "The port comes from the environment", es: "El puerto lo pone el entorno" },
    "tbl.r2b": { en: "one config line, with a default for development", es: "una línea de config, con default para desarrollo" },
    "tbl.r3a": { en: "Credentials and endpoints by variable", es: "Credenciales y endpoints por variable" },
    "tbl.r3b": {
      en: "database, storage, integrations and admin — nothing in the repo",
      es: "base, storage, integraciones y admin — nada en el repo"
    },
    "tbl.r4a": { en: "The health check stays open on purpose", es: "El chequeo de salud queda abierto a propósito" },
    "tbl.r4b": { en: "integration test: it answers 200 with no credentials", es: "test de integración: responde 200 sin credenciales" },
    "tbl.r5a": { en: "The signed webhook gets in without a login", es: "El webhook firmado entra sin login" },
    "tbl.r5b": { en: "valid signature 200, anything else doesn't pass", es: "firma válida 200, lo demás no pasa" },
    "tbl.r6a": { en: "The internal panel, closed", es: "El panel interno, cerrado" },
    "tbl.r6b": {
      en: "401 with no credentials · 200 with the right ones · 401 with the wrong ones",
      es: "401 sin credenciales · 200 con las buenas · 401 con las malas"
    },
    "slip.label": { en: "Pasted from the terminal", es: "Pegado del terminal" },
    "slip.body": {
      en: "86 unit tests · 18 integration tests · 0 failures<br><span class=\"ox\">three branches in parallel, merged in one go</span> — the conflict I expected in the config never happened, and I still checked it by hand",
      es: "86 pruebas unitarias · 18 de integración · 0 fallos<br><span class=\"ox\">tres ramas en paralelo, mergeadas de una</span> — el conflicto que yo esperaba en la config no pasó nomás, igual lo revisé a mano"
    },

    /* ── 03 ── */
    "s03.piece": { en: "piece 04 of 07", es: "pieza 04 de 07" },
    "s03.sheet": { en: "Front 2 · registration", es: "Frente 2 · registro" },
    "s03.title": { en: "Registration, documents and identity checks", es: "Registro, documentos y verificación de identidad" },
    "s03.mrole": { en: "APIs, states and files", es: "APIs, estados y archivos" },
    "s03.lede": {
      en: "<b>The problem.</b> A guided sign-up has to save progress, validate on the server, take files, and expose a contract clear enough for the frontend to move without asking.",
      es: "<b>El problema.</b> Un registro guiado tiene que guardar el avance, validar en el servidor, recibir archivos y exponer un contrato lo bastante claro para que el frontend avance sin preguntar."
    },
    "s03.note": {
      en: "<b>What I did.</b> The endpoints and the rules behind them: a draft that survives a closed tab, the required documents worked out from the professions the person picks, states with their history, uploads with type and size limits, and errors with stable codes instead of a generic 500. The screens were built by someone else on the team; <span class=\"hl\">the shared contract let us work in parallel</span>.",
      es: "<b>Lo que hice.</b> Los endpoints y las reglas de atrás: un borrador que sobrevive a que cierres la pestaña, los documentos exigidos calculados según las profesiones que elige la persona, los estados con su historial, subida de archivos con límites de tipo y tamaño, y errores con códigos estables en vez de un 500 genérico. Las pantallas las hizo otra persona del equipo; <span class=\"hl\">el contrato compartido nos dejó avanzar en paralelo</span>."
    },
    "st.1": { en: "Draft", es: "Borrador" },
    "st.2": { en: "Submitted", es: "Enviado" },
    "st.3": { en: "Verifying", es: "En verificación" },
    "st.4": { en: "Approved", es: "Aprobado" },
    "st.5": { en: "Sent back", es: "Devuelto" },
    "st.cap": {
      en: "Every jump is written down with who caused it and when. Nothing changes state without leaving a trace.",
      es: "Cada salto queda escrito con quién lo provocó y cuándo. Nada cambia de estado sin dejar rastro."
    },
    "s03.h3": { en: "Identity, on the other side of a wall", es: "La identidad, del otro lado de una pared" },
    "s03.p1": {
      en: "Identity verification runs with an external provider, and the platform talks to it through one interface. The provider's answer comes in by webhook, signed; if the signature doesn't check out, the request doesn't get in. What the provider returns is copied into our own storage in two steps, so a half-finished copy rolls back instead of leaving a record pointing at nothing.",
      es: "La verificación de identidad corre con un proveedor externo, y la plataforma le habla por una sola interfaz. La respuesta del proveedor llega por webhook, firmada; si la firma no cierra, el pedido no entra. Lo que devuelve el proveedor se copia a nuestro propio storage en dos pasos, así una copia a medias se revierte en vez de dejar un registro apuntando a nada."
    },
    "s03.p2": {
      en: "Phone numbers are normalised before they're stored, ages are validated on the server, and duplicate emails come back as a business error with its own code — not as a crash.",
      es: "Los teléfonos se normalizan antes de guardarse, la edad se valida en el servidor, y un email repetido vuelve como error de negocio con su propio código — no como una caída."
    },
    "s03.t1": { en: "State modelling", es: "Modelado de estados" },
    "s03.t2": { en: "Server-side validation", es: "Validación en el servidor" },
    "s03.t3": { en: "Upload and validation", es: "Subida y validación" },
    "s03.t4": { en: "Drafts with expiry", es: "Borradores con vencimiento" },
    "s03.t5": { en: "OpenAPI contracts", es: "Contratos OpenAPI" },
    "s03.t6": { en: "Signed webhooks", es: "Webhooks firmados" },
    "s03.t7": { en: "Two-phase copy with rollback", es: "Copia en dos fases con rollback" },
    "s03.t8": { en: "Error catalogue", es: "Catálogo de errores" },
    "s03.small": {
      en: "Java · Spring Boot — PostgreSQL — object storage — OpenAPI — Testcontainers",
      es: "Java · Spring Boot — PostgreSQL — object storage — OpenAPI — Testcontainers"
    },

    /* ── 04 ── */
    "s04.piece": { en: "piece 05 of 07", es: "pieza 05 de 07" },
    "s04.sheet": { en: "Front 3 · internal panel", es: "Frente 3 · panel interno" },
    "s04.title": { en: "The panel the internal team works in", es: "El panel donde trabaja el equipo interno" },
    "s04.mrole": { en: "Queues, roles and auditing", es: "Colas, roles y auditoría" },
    "s04.lede": {
      en: "<b>The problem.</b> A platform with users and professionals generates internal work: records and documents somebody has to review, a catalogue to keep up to date, and settings that shouldn't need a deploy to change.",
      es: "<b>El problema.</b> Una plataforma con usuarios y profesionales genera trabajo interno: registros y documentos que alguien tiene que revisar, un catálogo que mantener al día y parámetros que no deberían necesitar un deploy para cambiar."
    },
    "s04.note": {
      en: "<b>What I did.</b> The backend under that work. A review queue with temporary leases, so several reviewers can pull from it at once <span class=\"hl\">without stepping on each other</span>: each one claims a batch, and whatever isn't finished in time goes back to the queue instead of getting lost. Role-based access with an identity plane separate from end users, a catalogue and settings the admin edits from the panel, and an audit trail with before and after values.",
      es: "<b>Lo que hice.</b> El backend abajo de ese trabajo. Una cola de revisión con reservas temporales, para que varias personas saquen de ahí al mismo tiempo <span class=\"hl\">sin pisarse</span>: cada una toma un lote, y lo que no se termina a tiempo vuelve a la cola en vez de perderse. Acceso por roles con una identidad separada de la de los usuarios finales, catálogo y parámetros que el admin edita desde el panel, y auditoría de cambios con el antes y el después."
    },
    "s04.h3": { en: "Documents never leave through the front door", es: "Los documentos nunca salen por la puerta de adelante" },
    "s04.p1": {
      en: "The panel doesn't reach storage directly. It asks the backend, the backend checks who's asking and serves the file itself. The store is never exposed to the browser — one less door, and every download passes through the same check as everything else.",
      es: "El panel no llega al storage directo. Le pide al backend, el backend mira quién pregunta y sirve el archivo él mismo. El almacenamiento nunca queda expuesto al navegador — una puerta menos, y cada descarga pasa por el mismo control que todo lo demás."
    },
    "s04.t1": { en: "Review queue", es: "Cola de revisión" },
    "s04.t2": { en: "Temporary leases", es: "Reservas temporales" },
    "s04.t3": { en: "Access by role", es: "Acceso por roles" },
    "s04.t4": { en: "Separate staff identity", es: "Identidad de staff separada" },
    "s04.t5": { en: "Editable catalogue", es: "Catálogo editable" },
    "s04.t6": { en: "Operational settings", es: "Parámetros de operación" },
    "s04.t7": { en: "Change auditing", es: "Auditoría de cambios" },
    "s04.t8": { en: "Document proxy", es: "Proxy de documentos" },
    "s04.small": {
      en: "Java · Spring Boot — PostgreSQL — queues · asynchronous work — roles · auditing",
      es: "Java · Spring Boot — PostgreSQL — colas · trabajo asincrónico — roles · auditoría"
    },

    /* ── anexo C ── */
    "diag3.aria": {
      en: "Review queue with temporary leases",
      es: "Cola de revisión con reservas temporales"
    },
    "diag3.pendientes": { en: "Waiting", es: "Pendientes" },
    "diag3.cola": { en: "review queue", es: "cola de revisión" },
    "diag3.toma": { en: "claims a batch", es: "toma un lote" },
    "diag3.reserva": { en: "temporary lease", es: "reserva temporal" },
    "diag3.revisora": { en: "Reviewer A", es: "Revisora A" },
    "diag3.revisorb": { en: "Reviewer B", es: "Revisor B" },
    "diag3.completa": { en: "finishes in time", es: "completa a tiempo" },
    "diag3.procesado": { en: "Done", es: "Procesado" },
    "diag3.vence": {
      en: "the lease runs out → back to the queue, nothing lost",
      es: "vence la reserva → vuelve a la cola, no se pierde nada"
    },
    "diag3.auditoria": { en: "Audit trail", es: "Auditoría de cambios" },
    "diag3.quien": { en: "who · what · before / after", es: "quién · qué · antes / después" },
    "diag3.acceso": { en: "Access by role", es: "Acceso por roles" },
    "diag3.identidad": { en: "staff identity, separate", es: "identidad de staff, aparte" },
    "diag3.footer": {
      en: "Redrawn and simplified. It does not represent the real topology of anyone's system.",
      es: "Redibujado y simplificado. No representa la topología real de ningún sistema de terceros."
    },
    "diag3.cap": {
      en: "Annex C · reviewers pull in parallel, and nothing falls off the list.",
      es: "Anexo C · varias personas revisan en paralelo y no se cae nada de la lista."
    },

    /* ── 05 ── */
    "s05.piece": { en: "piece 06 of 07", es: "pieza 06 de 07" },
    "s05.sheet": { en: "Inventory", es: "Inventario" },
    "s05.title": { en: "What I used, and what for", es: "Qué usé, y para qué" },
    "s05.h1": { en: "Backend", es: "Backend" },
    "s05.h1l2": { en: "REST APIs · OpenAPI", es: "APIs REST · OpenAPI" },
    "s05.h1l3": { en: "Validation · DTO mapping", es: "Validación · mapeo de DTOs" },
    "s05.h2": { en: "Data", es: "Datos" },
    "s05.h2l2": { en: "A database per module", es: "Una base por módulo" },
    "s05.h2l3": { en: "Modelling · versioned migrations", es: "Modelado · migraciones versionadas" },
    "s05.h3": { en: "Cloud & infrastructure", es: "Nube e infraestructura" },
    "s05.h3l3": { en: "Config per environment", es: "Configuración por entorno" },
    "s05.h4": { en: "Integrations", es: "Integraciones" },
    "s05.h4l1": { en: "Payway · Bancard · webhooks", es: "Payway · Bancard · webhooks" },
    "s05.h4l2": { en: "Koape · TusFacturas · fiscal documents", es: "Koape · TusFacturas · documentos fiscales" },
    "s05.h4l3": { en: "Providers behind an interface", es: "Proveedores detrás de una interfaz" },
    "s05.h5": { en: "Testing", es: "Pruebas" },
    "s05.h5l1": { en: "Unit · controller slices", es: "Unitarias · slices de controllers" },
    "s05.h5l2": { en: "Integration with real containers", es: "Integración con contenedores reales" },
    "s05.h5l3": { en: "Full flow, end to end", es: "Flujo completo, de punta a punta" },
    "s05.h6": { en: "Mobile & delivery", es: "Móvil y entregas" },
    "s05.h6l1": { en: "TypeScript · React Native · Expo", es: "TypeScript · React Native · Expo" },
    "s05.h6l2": { en: "EAS builds · OTA updates", es: "Builds EAS · actualizaciones OTA" },
    "s05.h6l3": { en: "Runtime compatibility · release checks", es: "Compatibilidad de runtime · verificación de entregas" },

    /* ── 06 ── */
    "s06.piece": { en: "piece 07 of 07", es: "pieza 07 de 07" },
    "s06.sheet": { en: "Next step", es: "Siguiente paso" },
    "s06.title": { en: "The kind of work I'm ready for", es: "Para qué tipo de trabajo estoy listo" },
    "s06.lede": { en: "My work combines backend and cloud responsibility with functional mobile development. I can take a module from its business rules and API contract through implementation, integration, testing and release, working with the people responsible for the final visual design.", es: "Mi trabajo combina responsabilidad de backend y cloud con desarrollo móvil funcional. Puedo llevar un módulo desde sus reglas y contrato API hasta la implementación, integración, pruebas y entrega, trabajando con quienes se encargan del diseño visual final." },
    "s06.b1t": { en: "APIs and contracts", es: "APIs y contratos" },
    "s06.b1s": {
      en: "REST APIs and OpenAPI contracts a frontend can consume without asking.",
      es: "APIs REST y contratos OpenAPI que un frontend puede consumir sin preguntar."
    },
    "s06.b2t": { en: "Complete functional modules", es: "Módulos funcionales completos" },
    "s06.b2s": { en: "Business rules, APIs and mobile interfaces developed together.", es: "Reglas de negocio, APIs e interfaces móviles desarrolladas en conjunto." },
    "s06.b3t": { en: "Integrations", es: "Integraciones" },
    "s06.b3s": { en: "Payment and electronic invoicing integrations, with reconciliation and controlled recovery.", es: "Integraciones de pagos y facturación electrónica, con conciliación y recuperación controlada." },
    "s06.b4t": { en: "Data and files", es: "Datos y archivos" },
    "s06.b4s": {
      en: "Relational databases, versioned migrations, and object storage.",
      es: "Bases relacionales, migraciones versionadas y object storage."
    },
    "s06.b5t": { en: "Cloud and mobile delivery", es: "Entregas cloud y móviles" },
    "s06.b5s": { en: "Docker, Terraform and AWS, plus compatible native builds and OTA updates.", es: "Docker, Terraform y AWS, además de builds nativas y actualizaciones OTA compatibles." },
    "s06.b6t": { en: "Writing it down", es: "Dejarlo escrito" },
    "s06.b6s": {
      en: "Technical decisions documented, and work shared with frontend and product.",
      es: "Decisiones técnicas documentadas y trabajo compartido con frontend y producto."
    },

    /* ── cierre ── */
    "footer.close": { en: "End of file", es: "Cierre del legajo" },
    "footer.contacto": { en: "Contact", es: "Contacto" },
    "footer.p": { en: "Write me about Full Stack, backend, payment integration or cloud infrastructure work.", es: "Escribime por trabajo Full Stack, backend, integración de pagos o infraestructura cloud." },
    "footer.disc": {
      en: "Real work experience at Mas Que Bien Service. It doesn't include source code, screenshots, real topology, credentials, endpoints or internal product names: the diagrams were redrawn and simplified on purpose.",
      es: "Experiencia laboral real en Mas Que Bien Service. No incluye código fuente, capturas, la topología real, credenciales, endpoints ni los nombres de los productos internos: los diagramas están redibujados y simplificados a propósito."
    },
    "footer.row1": { en: "Enrique Chyrnia · Full Stack · Backend · Cloud", es: "Enrique Chyrnia · Full Stack · Backend · Cloud" },
    "footer.back": { en: "← Back to home", es: "← Volver al inicio" }
    ,
    /* ── arquitectura distribuida (frente 1) ── */
    "s02.h3c": { en: "How the services are laid out", es: "Cómo están repartidos los servicios" },
    "s02.b1t": { en: "Services with separate responsibilities", es: "Servicios con responsabilidades separadas" },
    "s02.b1s": { en: "I built and operated Java/Spring Boot microservices on <b>ECS Fargate</b>, with PostgreSQL persistence and an API gateway. Each service owns its business rules and data; OpenAPI contracts define how the consumers interact with it.", es: "Construí y operé microservicios Java/Spring Boot en <b>ECS Fargate</b>, con persistencia PostgreSQL y un API Gateway. Cada servicio conserva sus reglas y datos; los contratos OpenAPI definen cómo lo consumen las interfaces." },
    "s02.b2t": { en: "One role per service", es: "Un rol por servicio" },
    "s02.b2s": { en: "I configured service-specific <b>IAM</b> roles with scoped permissions, keeping access to data and external resources tied to each service’s responsibility.", es: "Configuré roles <b>IAM</b> por servicio con permisos acotados, vinculando el acceso a datos y recursos externos con la responsabilidad de cada servicio." },
    "s02.b3t": { en: "No keys in the repository", es: "Ninguna clave en el repositorio" },
    "s02.b3s": { en: "Secrets live in <b>Secrets Manager</b> and each task gets temporary credentials at runtime through <b>STS</b>. Configuration comes from the environment, so the same image runs in every environment without a rebuild.", es: "Los secretos viven en <b>Secrets Manager</b> y cada tarea recibe credenciales temporales en tiempo de ejecución vía <b>STS</b>. La configuración entra por el entorno, así la misma imagen corre en todos lados sin reconstruirse." },
    "s02.b4t": { en: "Releases checked against the running system", es: "Entregas contrastadas con el sistema activo" },
    "s02.b4s": { en: "I checked the candidate artifact, migrations and API compatibility before a release, then monitored service health and errors. The source commit, deployed artifact and a verified user flow are distinct pieces of evidence.", es: "Contrasté el artefacto candidato, las migraciones y la compatibilidad de las APIs antes de cada entrega, y después monitoreé salud y errores. El commit de fuente, el artefacto publicado y un recorrido verificado son evidencias distintas." },
    "s02.co2l": { en: "Matching by distance, and a price that stops moving", es: "Emparejar por distancia, y un precio que deja de moverse" },
    "s02.co2p": { en: "One of the services matches requests to nearby providers using geospatial queries in the database, and offers the job in waves: small batches, ordered by a scoring rule, each with a deadline to accept. When a request is confirmed the price, tax and commission are frozen into an immutable snapshot — a rate change tomorrow never rewrites what was already agreed. I took part in defining that structure and its flow.", es: "Uno de los servicios empareja los pedidos con prestadores cercanos usando consultas geoespaciales en la base, y ofrece el trabajo por oleadas: grupos chicos, ordenados por una regla de puntaje, cada uno con un plazo para aceptar. Cuando el pedido se confirma, el precio, el impuesto y la comisión quedan congelados en una copia inmutable — que mañana cambie una tarifa nunca reescribe lo ya acordado. Participé en la definición de esa estructura y de su flujo." },
    "s05.h2l4": { en: "Geospatial queries", es: "Consultas geoespaciales" },
    "s05.h3l4": { en: "ECS Fargate · one IAM role each", es: "ECS Fargate · un rol IAM cada uno" },
    "s05.h3l5": { en: "Secrets Manager · STS temporary credentials", es: "Secrets Manager · credenciales temporales STS" },
    "s05.h4l4": { en: "Federated identity · staff tokens", es: "Identidad federada · tokens de staff" },
    "s05.h4l5": { en: "Payments behind swappable adapters", es: "Pagos detrás de adaptadores intercambiables" }

  });
})();
