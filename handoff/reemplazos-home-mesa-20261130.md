# Reemplazos de textos del home: Mesa de trabajo

Fecha de inicio: 30/11/2026.

Referencia: http://localhost:5180/mesa#stack, propuesta «06 · Mesa de trabajo» de `experiment/ui-lab`.

## Alcance

Este documento reúne los textos que Enrique y Codex acuerden para el home actual. La implementación la hará otra sesión de Claude. Durante esta revisión se conserva la página sin modificar su código, diseño ni comportamiento.

Los textos se trabajan con Humanizer: primera persona, español profesional natural de Paraguay, frases concretas y sin exageraciones. Se conservan las cifras, autorías y estados confirmados. Si un dato necesita comprobarse, queda pendiente de validación.

## Registro de reemplazos

Cada reemplazo tendrá su ubicación, el texto actual que permite identificarlo, el texto nuevo y su estado: propuesto o aprobado. Las alternativas descartadas no se presentarán como texto final.

### 01. Presentación de la portada

Estado: solicitado por Enrique para la implementación posterior. Registrado únicamente en este documento; no aplicado a la página.

Ubicación: presentación del home «Mesa de trabajo», debajo del nombre y junto a la fotografía. Referencia visual: captura del 30/11/2026 a las 16:35:14.

Retirar:

- El campo de fecha de la cabecera (`DATE` / `FECHA`), incluido su valor. Enrique prefiere que la presentación no muestre una fecha que pueda hacer parecer antiguo su trabajo. Esta indicación corresponde a la portada; no implica borrar los períodos de experiencia laboral.
- El sello decorativo «API-FIRST» de la portada.
- El párrafo completo de la captura: «Hago backend para sistemas web: APIs, integración con servicios externos, datos y despliegue en cloud. Trabajo API-first y dejo anotadas las decisiones técnicas con sus trade-offs.»
- La fila completa de tres columnas: «BACKEND / APIs · integración · despliegue», «API-FIRST / el contrato como fuente de verdad» y «CLOUD / módulos desplegados y probados», junto con sus separadores y la regla horizontal del bloque.

Texto indicado por Enrique:

> Desarrollador Full-Stack con preferencia en backend y cloud services con preferencia en AWS.

Texto de reemplazo con ajuste de redacción, conservando el sentido solicitado:

> Desarrollador Full Stack con preferencia por el backend y los servicios cloud, especialmente AWS.

Usar una sola descripción en lugar del párrafo y la fila retirados. No agregar otro sello ni nuevas tarjetas para repetirla. Conservar el nombre, la fotografía y los elementos ajenos al bloque señalado. La versión en inglés queda pendiente de acordar.

### 02. Quién soy y cómo trabajo

Estado: versión aprobada por Enrique para la implementación posterior. Guardada únicamente en este documento; no aplicada a la página.

Ubicación: sección `#perfil`, titulada «Quién soy y cómo trabajo» / «Who I am and how I work».

Bloque a reemplazar: el párrafo de presentación que comienza describiendo un perfil centrado en backend, APIs e integración y termina mencionando los estudios de ingeniería. Esta propuesta abarca solo ese párrafo; las tres tarjetas de la sección quedan pendientes de revisión.

Texto aprobado, revisado a partir de la redacción de Enrique:

> Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También suelo involucrarme en el diseño de soluciones y en el relevamiento de requisitos.
>
> Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para organizar y repartir las tareas entre mis compañeros. Soy más eficiente cuando me encargo de módulos completos, aunque soy flexible y me adapto a la forma de trabajar del equipo.
>
> Actualmente estoy preparando certificaciones de AWS y trabajando en la tesis de mi carrera.

Esta versión sustituye la propuesta anterior y toma como base las palabras del titular. La edad y la preparación para las certificaciones fueron indicadas por Enrique; no se afirma que ya las haya obtenido. La versión en inglés queda pendiente de acordar.

### 03. Tecnologías que manejo

Estado: propuesta pendiente de aprobación de Enrique. No aplicada a la página.

Referencia visual independiente: `stack-mesa-20261130.html`, disponible en http://127.0.0.1:8090/handoff/stack-mesa-20261130.html mientras el servidor local esté activo. Retoma el papel y el grafo del componente `SystemMap.tsx` de Mesa sin modificar ese componente ni `experiment/ui-lab`.

Propuesta: conservar «Tecnologías que manejo» como título y mostrar siete áreas, con «Arquitectura en AWS» en el centro. Las conexiones representan áreas de conocimiento, no la topología real de Chambito. El detalle de cada área se revela al seleccionarla para evitar otro párrafo autobiográfico.

| Área | Contenido del nodo |
| --- | --- |
| Arquitectura en AWS | Diseño de servicios y entornos; ECS Fargate, SQS; Terraform, IAM; Docker, CI/CD. |
| Backend y APIs | Java / Spring Boot → Spring Security; arquitectura modular; APIs REST → OpenAPI. |
| Datos y persistencia | PostgreSQL → PostGIS (datos geográficos), Flyway (migraciones); Redis independiente; S3 → S3 Glacier (archivado). |
| Interfaces web y móviles | TypeScript; React → Vite para web; React Native para móvil; integración con APIs. |
| Pasarelas de pago | Payway, Bancard; confirmación y seguimiento; control de pagos duplicados. |
| Facturación automática | Procesamiento asíncrono → Koape (Paraguay), TusFacturas (Argentina); estados y documentos fiscales. |
| Seguridad y KYC | Didit → KYC y validación de documentos; Firebase → Gmail, iCloud, teléfono. |

Retirar el rótulo «Frontend (secundario)» y la nota que atribuye el frontend de forma general a otras personas. La aclaración sobre el pulido visual de un compañero corresponde al caso de Chambito, no al stack completo ni a los proyectos personales. El párrafo «Quién soy y cómo trabajo» conserva el modo de trabajar; aquí se muestran herramientas y usos concretos.

«Arquitectura en AWS» describe la experiencia de diseño e implementación; no afirma una certificación obtenida. El usuario indicó S3, SQS y Didit en esta ronda; los demás elementos proceden del stack previo y de las integraciones ya registradas. La selección de servicios sigue abierta para que Enrique agregue o quite los que correspondan. La versión en inglés queda pendiente.

#### Jerarquía dentro de los nodos

Enrique solicita agrupar cada concepto con sus herramientas relacionadas debajo, con sangría y una guía vertical discreta. Evitar listas planas que den el mismo peso a todo. Aplicar esta jerarquía visual sin inventar dependencias técnicas: Flyway se utiliza para gestionar migraciones de PostgreSQL, pero no es una extensión de la base; Vite es una herramienta de desarrollo y build utilizada con React, no una parte de React.

En Seguridad y KYC se retira la línea genérica «Teléfono y correo electrónico». El nodo dice «Firebase» y debajo «Gmail · iCloud · teléfono», con el vocabulario solicitado por Enrique. Didit tiene debajo «KYC y validación de documentos». Esto no resuelve todavía si se trata de correos o de proveedores federados; no convertir Gmail/iCloud en Google/Apple ni afirmar un flujo OAuth sin confirmarlo.

En Facturación se muestra primero «Procesamiento asíncrono» y debajo «Koape · Paraguay» y «TusFacturas · Argentina». Los proveedores pertenecen al flujo de facturación presentado; no son librerías de una tecnología llamada procesamiento asíncrono.

#### Ajustes indicados por Enrique

Enrique indicó que no conoce ni ha usado Expo: se retira de esta propuesta. No atribuirle experiencia con esa herramienta por inferencia a partir de React Native. S3 Glacier y Firebase se incorporan por declaración del titular. Gmail e iCloud se registran aquí como correos electrónicos; no se afirma todavía que exista inicio de sesión mediante los proveedores Google y Apple.

Se mantienen Terraform y Docker en la rama de arquitectura y despliegue, en vez de repetirlos en backend. Spring Security pasa a backend. S3 y S3 Glacier se ubican junto a datos y almacenamiento. Son criterios de organización propuestos; Enrique dejó margen para ajustarlos.

Para el público se usa «Confirmación y seguimiento» y «Control de pagos duplicados». Como referencia técnica: un webhook es el aviso de la pasarela sobre un evento del pago; la conciliación comprueba la coincidencia entre el estado registrado en el sistema y el de la pasarela. Estas definiciones explican los términos, no agregan tareas nuevas al alcance declarado.

### 04. Rol en Chambito

Estado: rol declarado por Enrique; redacción propuesta pendiente de aprobación. No aplicado a la página.

Ubicación prevista: experiencia laboral en Chambito / Mas Que Bien Service. El título propuesto es «Backend y arquitectura de soluciones en AWS». Describe responsabilidades asumidas; no presenta una certificación ni un cargo contractual distinto sin comprobarlo.

Texto propuesto:

> En Chambito asumí dos roles: desarrollo backend y arquitectura de soluciones en AWS. La naturaleza del proyecto me llevó a trabajar en ambos y descubrí cuánto me gusta el entorno cloud.

Esta aclaración amplía la descripción de responsabilidades en Chambito. No elimina el trabajo Full Stack realizado ni altera el texto ya aprobado de «Quién soy y cómo trabajo».

## Para la implementación posterior

Aplicar únicamente los cambios solicitados por Enrique o marcados como aprobados. Buscar cada bloque por su texto y contexto; conservar el diseño existente salvo los retiros de elementos expresamente indicados. Si un bloque cambió desde la captura de referencia, señalar la diferencia antes de sustituirlo. Los textos en inglés se registrarán por separado cuando se acuerden; no se considerarán aprobados por defecto.
