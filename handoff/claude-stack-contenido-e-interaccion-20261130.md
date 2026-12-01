Actualizá únicamente el gráfico de tecnologías del home de mi portafolio, en la rama de trabajo actual. Conservá el resto del home.

El objetivo es que un posible entrevistador reconozca rápidamente mi perfil Full Stack, con preferencia por backend y experiencia en arquitectura de soluciones en AWS. No agregues tecnologías, certificaciones ni niveles de dominio que no figuren aquí.

La captura adjunta sirve de referencia para el contenido y la posición relativa. Adaptá la presentación a los componentes y al estilo del home existente. Esta captura todavía no incluye las conexiones ni las animaciones que solicito más abajo.

## Contenido y jerarquía de las tarjetas

Título de la sección: «Tecnologías que manejo».

Las listas siguientes son el contenido visible. Respetá las sangrías como agrupaciones de herramientas relacionadas; no significan necesariamente que una tecnología sea parte de otra. Usá un solo título por tarjeta.

Las descripciones son textos propuestos para un detalle opcional junto a cada tarjeta, si ese recurso ya encaja en el home. No las agregues todas como párrafos permanentes. El fundamento es una indicación para implementar; no se publica.

### 1. Backend

Posición: arriba a la izquierda. Darle protagonismo junto con AWS.

Contenido:
- Java · Spring Boot
  - Spring Security
- APIs REST · OpenAPI

Descripción: «Desarrollo servicios y reglas de negocio con Java y Spring Boot. Uso Spring Security para la seguridad del backend y OpenAPI para definir los contratos de las APIs REST.»

Fundamento: mostrar primero mis herramientas de backend y hacer visible la relación entre Spring Boot y Spring Security. OpenAPI queda junto a APIs REST por su uso en la definición de contratos.

### 2. Arquitectura en AWS

Posición: centro del gráfico. Es el nodo central; su énfasis debe convivir con el de Backend.

Contenido:
- ECS Fargate · SQS · IAM
- Terraform · Docker
- CI/CD

Descripción: «Diseño soluciones en AWS, despliego servicios en ECS Fargate y trabajo con SQS e IAM. Uso Terraform para la infraestructura, Docker para los contenedores y CI/CD para automatizar la integración y el despliegue.»

Fundamento: reflejar mi experiencia en arquitectura e implementación cloud. Terraform, Docker y CI/CD se agrupan aquí por su uso en infraestructura y despliegue; no deben presentarse como servicios propios de AWS. El título describe experiencia, no una certificación obtenida.

### 3. Datos y almacenamiento

Posición: arriba a la derecha.

Contenido:
- PostgreSQL
  - PostGIS · geolocalización
  - Flyway · migraciones
- Redis
- S3
  - S3 Glacier · archivado

Descripción: «Trabajo con PostgreSQL, PostGIS para datos geográficos y Flyway para las migraciones. Uso Redis como caché y S3 para almacenar archivos, con S3 Glacier para archivado.»

Fundamento: distinguir base de datos, caché y almacenamiento de archivos. Flyway se usa para gestionar migraciones; no es una extensión de PostgreSQL. PostGIS sí amplía sus capacidades geográficas.

### 4. Web y móvil

Posición: centro a la izquierda, debajo de Backend.

Contenido:
- TypeScript
- React
  - Vite
- React Native

Descripción: «Desarrollo interfaces web con React y Vite, y aplicaciones móviles con React Native. Uso TypeScript en estas interfaces.»

Fundamento: mostrar mi trabajo Full Stack sin calificar el frontend como secundario. Vite se agrupa con React como herramienta utilizada con él. No incluir Expo: no lo usé. No atribuir el frontend de todos mis proyectos a un compañero; la colaboración en el pulido visual corresponde al caso particular de Chambito.

### 5. Pasarelas de pago

Posición: centro a la derecha.

Contenido:
- Payway · Bancard

Descripción: «Integré Payway y Bancard para procesar pagos y consultar sus resultados.»

Fundamento: mostrar las integraciones concretas sin llenar el resumen con explicaciones del flujo. No agregar términos ni responsabilidades adicionales por inferencia.

### 6. Facturación automática

Posición: abajo a la izquierda.

Contenido:
- Koape
  - Paraguay
- TusFacturas
  - Argentina
- Procesamiento asíncrono

Descripción: «Integré Koape para Paraguay y TusFacturas para Argentina, con procesamiento asíncrono para la emisión de comprobantes.»

Fundamento: distinguir proveedores y países. «Procesamiento asíncrono» describe el flujo de facturación; no es una tecnología que contenga a esos proveedores. Presentarlo como una nota separada dentro de la tarjeta.

### 7. Seguridad y KYC

Posición: abajo a la derecha.

Contenido:
- Didit
  - KYC y validación de documentos
- Firebase
  - Gmail · iCloud · teléfono

Descripción: «Uso Didit para verificar identidad y validar documentos, y Firebase para el registro y la autenticación.»

Fundamento: distinguir validación de identidad y autenticación. Mantener «Gmail · iCloud · teléfono» como lo solicité. Antes de sustituirlo por «Google · Apple», verificar si el flujo utiliza proveedores federados o direcciones de correo. No afirmar un mecanismo OAuth sin comprobarlo.

## Conexiones, animación y reacción al entorno

Quiero recuperar algo parecido a los componentes visuales del home anterior: líneas que conecten las tarjetas y pequeños paquetes o pulsos que viajen por esas líneas. Esa interconexión y la reacción al entorno me gustaron mucho.

Primero revisá los componentes existentes y reutilizá el comportamiento que ya tenía el home cuando sea posible. La preferencia por conservar estas conexiones reemplaza la recomendación anterior de retirarlas.

- Usar AWS como centro visual, con conexiones hacia las seis áreas restantes. Son asociaciones del stack; no afirmar que representan la topología real de Chambito ni de un único sistema.
- Hacer que las líneas salgan de los bordes de las tarjetas, pasen detrás y no crucen los textos.
- Mantener los paquetes animados discretos, sin competir con la lectura ni simular métricas o actividad de producción.
- Incorporar una reacción suave al cursor o al foco: por ejemplo, resaltar la tarjeta y sus conexiones. Evitar movimientos que dificulten leer o seleccionar.
- Dar una respuesta equivalente al navegar con teclado. No depender del hover para acceder al contenido.
- Si se muestran descripciones, colocarlas cerca de su tarjeta. No usar un panel único al final que cambie fuera de la pantalla.
- Mantener visibles las tecnologías principales sin hacer clic.
- Respetar la preferencia de movimiento reducido y simplificar las animaciones en móvil.
- Diferenciar el énfasis permanente de Backend y AWS del estado de interacción.

En escritorio, tomar las posiciones relativas indicadas como punto de partida. En móvil, priorizar este orden: Backend, Arquitectura en AWS, Datos y almacenamiento, Web y móvil, Pasarelas de pago, Facturación automática y Seguridad y KYC. Adaptar conexiones y distribución para conservar la lectura.

No agregar fechas ni etiquetas de «verificado» a esta sección. No repetir el about me ni presentar el stack como certificaciones obtenidas.

La revisión global del encaje de este gráfico con el home se hará después de integrarlo. Por ahora, implementá estos textos y la intención de interacción, verificá escritorio y móvil y mostrame el resultado. Guardá los cambios terminados en un commit local; no hagas push, merge ni despliegue sin mi indicación.
