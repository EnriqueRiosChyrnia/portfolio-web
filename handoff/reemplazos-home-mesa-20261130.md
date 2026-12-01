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

Estado: versión de entrega solicitada por Enrique para pasar a Claude, después de revisar el componente independiente. No aplicada al home por esta sesión. Sustituye el párrafo anterior y las tres tarjetas giratorias de esta sección.

Ubicación: sección `#perfil`, titulada «Quién soy y cómo trabajo».

Referencia: `perfil-prueba-20261130/index.html`. Captura: `perfil-prueba-20261130/vista-completa.jpg`. Instrucciones completas de contenido, ubicación, fundamento, componentes y comportamiento: `claude-perfil-contenido-20261130.md`.

Presentación:

> Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También participo en el diseño de soluciones y el relevamiento de requisitos.
>
> Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para repartir las tareas. Soy más eficiente cuando me encargo de módulos completos, aunque me adapto a cómo se organiza el equipo.

Tarjetas, con el contenido visible y en este orden:

- **Mi trabajo en Chambito:** Trabajo en backend y arquitectura de soluciones en AWS. Enlace «Ver mi experiencia» a la sección correspondiente del mismo home.
- **Lo que estoy aprendiendo:** Estoy preparando certificaciones de AWS para respaldar lo que vengo aprendiendo en el trabajo.
- **Mi tesis: EmuRV:** Estoy terminando Ingeniería Informática. Mi tesis es EmuRV, un emulador educativo de RISC-V. Enlace «Ver el proyecto» a EmuRV.

Enrique solicita aprovechar los assets y componentes disponibles a través de los conectores MCP de Claude cuando aporten claridad y encajen con el home. El criterio es aportar información útil para un entrevistador, con lectura directa y sin texto de relleno. No agregar contenido solo para completar una plantilla. La edad y los estudios pendientes son datos declarados por el titular; no afirmar certificaciones obtenidas. La versión en inglés queda pendiente de acordar.

### 03. Tecnologías que manejo

Estado: segunda propuesta de contenido, pendiente de aprobación de Enrique. No aplicada al home. Sustituye la primera propuesta como opción de revisión; el HTML anterior se conserva para comparar.

Vista independiente: `stack-mesa-contenido-v2-20261130.html`.

Esta ronda se centra en los textos y sus agrupaciones. La evaluación de encaje visual con el home completo se realizará después de que Claude integre el contenido aprobado. La distribución del HTML es una ayuda de revisión, no una especificación final de diseño.

Título: «Tecnologías que manejo».

| Área | Contenido principal | Contenido secundario y relación |
| --- | --- | --- |
| Backend | Java · Spring Boot; APIs REST · OpenAPI. | Spring Security debajo de Java/Spring Boot. |
| Arquitectura en AWS | ECS Fargate · SQS · IAM; Terraform · Docker; CI/CD. | Terraform, Docker y CI/CD se agrupan aquí por su uso en infraestructura y despliegue; no se presentan como servicios propios de AWS. |
| Datos y almacenamiento | PostgreSQL; Redis; S3. | Bajo PostgreSQL: PostGIS · geolocalización; Flyway · migraciones. Bajo S3: S3 Glacier · archivado. |
| Web y móvil | TypeScript; React; React Native. | Vite debajo de React, como herramienta utilizada con él. |
| Pasarelas de pago | Payway · Bancard. | Sin descripciones adicionales en el resumen. |
| Facturación automática | Koape; TusFacturas. | Paraguay debajo de Koape; Argentina debajo de TusFacturas. «Procesamiento asíncrono» como nota del flujo de facturación. |
| Seguridad y KYC | Didit; Firebase. | Bajo Didit: KYC y validación de documentos. Bajo Firebase: Gmail · iCloud · teléfono. |

Se conservan las siete áreas y se da énfasis a backend y AWS. Cada área tiene un solo título. Se retiran las frases generales «Diseño de servicios y entornos», «Arquitectura modular», «Integración con APIs», «Confirmación y seguimiento», «Control de pagos duplicados» y «Estados y documentos fiscales» del resumen. Esto reduce lectura; no niega trabajo realizado ni altera los casos de proyecto.

La segunda propuesta de revisión deja todo su contenido visible y no incluye un panel al pie. Para la integración, Enrique solicitó recuperar las conexiones con paquetes animados del home anterior y una reacción suave al entorno. Esta indicación posterior reemplaza la recomendación de retirar las conexiones. Las líneas representan asociaciones del stack, no la topología real de un sistema. El contenido, posiciones relativas, descripciones opcionales y comportamiento pedido se detallan en `claude-stack-contenido-e-interaccion-20261130.md`. La captura `stack-mesa-contenido-v2-escritorio-20261130.jpg` muestra el contenido completo, todavía sin las conexiones solicitadas.

Las sangrías agrupan herramientas relacionadas, sin afirmar que una sea parte técnica de otra: Flyway gestiona migraciones y Vite se utiliza con React. Koape y TusFacturas aparecen como proveedores; el procesamiento asíncrono describe el flujo donde se integraron.

Se mantiene «Gmail · iCloud · teléfono» por pedido de Enrique. Antes de cambiar esos nombres por Google/Apple se debe verificar si el flujo utiliza proveedores federados o direcciones de correo. No se afirma un mecanismo OAuth en esta propuesta.

No incluir Expo: Enrique indicó que no lo usó. No incluir «Frontend (secundario)» ni atribuir globalmente el frontend a compañeros; la aclaración del pulido visual ajeno corresponde al caso Chambito. «Arquitectura en AWS» describe responsabilidades y experiencia, no una certificación obtenida. La versión en inglés queda pendiente.

### 04. Rol en Chambito

Estado: rol declarado por Enrique; redacción propuesta pendiente de aprobación. No aplicado a la página.

Ubicación prevista: experiencia laboral en Chambito / Mas Que Bien Service. El título propuesto es «Backend y arquitectura de soluciones en AWS». Describe responsabilidades asumidas; no presenta una certificación ni un cargo contractual distinto sin comprobarlo.

Texto propuesto:

> En Chambito asumí dos roles: desarrollo backend y arquitectura de soluciones en AWS. La naturaleza del proyecto me llevó a trabajar en ambos y descubrí cuánto me gusta el entorno cloud.

Esta aclaración amplía la descripción de responsabilidades en Chambito. No elimina el trabajo Full Stack realizado ni altera el texto ya aprobado de «Quién soy y cómo trabajo».

## Para la implementación posterior

Aplicar únicamente los cambios solicitados por Enrique o marcados como aprobados. Buscar cada bloque por su texto y contexto; conservar el diseño existente salvo los retiros de elementos expresamente indicados. Si un bloque cambió desde la captura de referencia, señalar la diferencia antes de sustituirlo. Los textos en inglés se registrarán por separado cuando se acuerden; no se considerarán aprobados por defecto.
