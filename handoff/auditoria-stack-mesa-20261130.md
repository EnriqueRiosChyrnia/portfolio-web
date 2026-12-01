# Revisión del gráfico del stack

Objetivo: que un entrevistador reconozca el perfil Full Stack, la preferencia por backend y AWS y las integraciones realizadas, con una primera lectura breve.

Hecho verificado · confianza alta: se revisó la propuesta `stack-mesa-20261130.html`, su contenido, estilos y presentación en el navegador con distribuciones de tres, dos y una columna. No se modificó la página original ni esta propuesta. Las dimensiones efectivas informadas por el navegador durante las comprobaciones fueron 1091 y 354 píxeles de ancho; la captura inicial mostró la distribución intermedia.

## Herramientas encontradas

Hecho verificado · confianza alta: las siguientes fuentes públicas ofrecen criterios aplicables a esta revisión. Consultar una guía no instala la herramienta ni equivale a recibir una evaluación externa.

| Opción | Utilidad para este gráfico | Estado en esta revisión |
| --- | --- | --- |
| [Design Critique de Anthropic](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-critique) | Primera impresión, jerarquía visual, usabilidad, consistencia y accesibilidad. | Instrucciones consultadas como marco de revisión. No instalada. |
| [Web Design Guidelines de Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Revisión del HTML, navegación por teclado, foco, contenido y adaptación de la interfaz. | Reglas consultadas y contrastadas con el archivo. No instalada. |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Referencias y recomendaciones de tipografía, distribución y estilos para preparar una nueva propuesta. | Repositorio consultado. No instalada ni ejecutada. |

Hecho verificado · confianza alta: el catálogo de plugins también ofreció Product Design, con capacidades anunciadas de crítica de recorridos y prototipos. Se presentó su sugerencia de instalación; no está instalado ni participó como evaluador. Canva figura instalado, pero trasladar este HTML a Canva no fue necesario para auditarlo.

Opinión · confianza alta: Design Critique y Web Design Guidelines son las opciones más ajustadas para revisar este trabajo. UI UX Pro Max sería complementaria al preparar alternativas visuales. No se evaluó un conjunto representativo de reseñas de usuarios que permita afirmar cuál tiene mejor reputación.

## Pasada 1: primera impresión

Hecho verificado · confianza alta: AWS ocupa el centro en escritorio y pasa al primer lugar con ancho reducido. Java y Spring Boot comparten el tamaño de letra de las descripciones secundarias.

Opinión · confianza alta: se reconoce el interés por AWS, pero el backend pierde presencia. Conviene destacar Java y Spring Boot con un peso visual comparable al de AWS. El perfil Full Stack debería reconocerse también por un bloque web y móvil fácil de encontrar.

## Pasada 2: palabras y cantidad de lectura

Hecho verificado · confianza alta: aparecen pares como «BACKEND / Backend y APIs», «DATOS / Datos y persistencia» y «FACTURACIÓN / Facturación automática». También se incluyen frases generales como «Arquitectura modular», «Integración con APIs» y «Diseño de servicios y entornos».

Opinión · confianza alta: esos textos consumen espacio sin ayudar tanto como los nombres de las tecnologías. Usaría un solo título por tarjeta y trasladaría las explicaciones de trabajo al detalle. Mantendría visibles Payway, Bancard, Koape y TusFacturas porque concretan la experiencia en integraciones.

## Pasada 3: agrupaciones y relaciones

Hecho verificado · confianza alta: las líneas unen todas las tarjetas con AWS; no tienen etiquetas que expliquen las conexiones.

Inferencia · confianza moderada: un lector podría interpretarlas como un diagrama de arquitectura real. Recomiendo quitarlas del resumen del stack o definir qué relación expresa cada una si se decide conservar un grafo.

Opinión · confianza alta: la sangría debe indicar una relación comprensible, sin presentar cada herramienta como una parte de otra. PostgreSQL puede compartir un grupo con PostGIS y Flyway, diferenciando extensión geoespacial y migraciones. React y Vite pueden agruparse como herramientas usadas juntas. «Procesamiento asíncrono» describe el trabajo de facturación; Koape y TusFacturas son proveedores integrados, por lo que no necesitan quedar subordinados visualmente a esa frase.

Inferencia · confianza moderada: «Gmail · iCloud · teléfono» deja ambiguo si se usó acceso con Google y Apple o registro mediante direcciones de correo y número telefónico. Hace falta verificar el flujo antes de sustituir esos nombres por proveedores de autenticación. La revisión no cambia lo que Enrique declaró haber utilizado.

## Pasada 4: tipografía, espacios y tabulaciones

Hecho verificado · confianza alta: las listas tienen 13 px en escritorio y 14 px en la distribución más estrecha. Las tarjetas combinan viñetas, sangrías, líneas verticales y separación entre sublistas. Las alturas varían según el contenido.

Opinión · confianza alta: hay demasiadas señales de jerarquía para una lista de tecnologías. Mantendría un único nivel secundario y una separación consistente. Primero reduciría texto; después ajustaría el tamaño de letra con una vista real. El tamaño actual por sí solo no demuestra un incumplimiento de accesibilidad.

## Pasada 5: interacción y móvil

Hecho verificado · confianza alta: seleccionar una tarjeta cambia el texto de un panel situado después del mapa. El archivo incluye botones nativos, estado de selección, foco visible y un aviso accesible para el panel. En las comprobaciones de ancho reducido el documento no mostró desbordamiento horizontal según sus medidas DOM.

Inferencia · confianza moderada: en una distribución larga, el panel puede quedar fuera de la vista y el cambio pasar inadvertido. La información esencial debería ser comprensible sin hacer clic. Si se conserva el detalle, conviene indicarlo y mostrarlo cerca de la tarjeta seleccionada.

Hecho verificado · confianza alta: los botones contienen encabezados y listas; su estructura requiere revisión semántica, porque el contenido permitido de un botón HTML es contenido de fraseo. No se realizó una prueba con lector de pantalla ni una auditoría completa de accesibilidad.

## Pasada 6: coherencia con el perfil

Hecho verificado · confianza alta: la propuesta reúne backend, AWS, datos, interfaces, pagos, facturación e identidad. Expo no aparece. La revisión se basa en la experiencia declarada en esta conversación y no certifica dominio, antigüedad ni nivel de cada tecnología.

Opinión · confianza alta: la próxima versión debería conservar las siete áreas por ahora, simplificar los títulos y dar mayor énfasis a backend y AWS. Mantendría los nombres de las herramientas a la vista y reservaría las explicaciones para un segundo nivel. No hace falta agregar más tecnologías para comunicar mejor el perfil.

## Cambios recomendados, en orden

1. Dar protagonismo a Java/Spring Boot y AWS.
2. Quitar títulos duplicados y llevar frases generales al detalle.
3. Resolver las conexiones del grafo: quitarlas o explicar su significado.
4. Uniformar las agrupaciones, con un solo nivel secundario.
5. Mejorar la ubicación y la señalización del detalle interactivo.
6. Confirmar el flujo de Firebase antes de ajustar sus nombres.

Opinión · confianza alta: el mayor problema actual es la cantidad de lectura y la competencia entre niveles visuales. Las recomendaciones anteriores permiten conservar las tecnologías y la identidad gráfica con un resumen más fácil de recorrer.

Límite de verificación: estas son seis pasadas de una misma revisión asistida por guías públicas. No son seis evaluadores independientes ni pruebas con entrevistadores. La comprensión se puede comprobar después mostrando la propuesta a alguien y preguntándole qué perfil identificó y qué tecnologías recuerda.

