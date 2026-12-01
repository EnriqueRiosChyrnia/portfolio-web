# Cuatro propuestas para la portada

Entrada: `index.html`. Vista local: http://127.0.0.1:8090/handoff/portadas-cuatro-propuestas-20261130/.

Cuatro componentes independientes `<portada-propuesta variante="a|b|c|d">`. No se modifica el home, la rama de Claude ni el segundo bloque aprobado. La siguiente versión se decidirá después de que Enrique elija ideas de estas propuestas.

## Perspectivas

| Propuesta | Qué se presenta primero | Estructura y criterio |
| --- | --- | --- |
| A · Mi nombre | Enrique Chyrnia | Nombre grande en tipografía condensada, descripción profesional completa y dos acciones. Conserva el carácter de carátula con mucho menos contenido repetido. |
| B · Mi perfil | Desarrollador Full Stack | Rol como título dominante, nombre en la cabecera, preferencia backend/AWS y acceso a experiencia, proyectos y contacto. Prioriza reconocer el perfil profesional. |
| C · Un índice | Nombre y destinos del portafolio | Dos columnas: presentación breve e índice numerado. La guía vertical y las reglas horizontales organizan la navegación; no simulan una arquitectura técnica. Se apila en móvil. |
| D · Mi trabajo | Presentación compacta y accesos a casos | Cabecera horizontal, preferencia profesional y dos entradas grandes a experiencia y proyectos, con sus nombres concretos. El contacto cierra la hoja. Prioriza llegar a evidencia y anticipa más contenido que las otras opciones. |

Las cuatro conservan el perfil Full Stack con preferencia por backend y AWS, sin inventar experiencia ni credenciales. A y B conservan el sentido del texto acordado; C lo sintetiza y D lo redacta en primera persona. No hay fecha, sello API-FIRST ni retrato duplicado. Las alternativas varían la organización, el volumen del título, la altura de la hoja, las divisiones y las acciones; no son cuatro cambios de color sobre el mismo texto.

## Comparación

- Botones A/B/C/D: muestran una propuesta, con su explicación editorial fuera de la portada.
- «Ver las cuatro»: muestra la secuencia completa para comparar.
- «Ver con el segundo bloque»: añade una referencia estática del perfil aprobado. Se usa la captura proporcionada por Enrique, sin modificarla. Incluye los márgenes de su captura y no constituye una medición exacta de alineación ni una inserción del componente real. En la vista conjunta aparece una sola vez al final.
- Las portadas y la referencia comparten el ancho de su contenedor. El texto de transición pertenece al comparador, no es contenido final del home.
- Los enlaces abren las secciones del home existente en otra pestaña. No se han convertido estas propuestas en una navegación o despliegue de producción.

La idea es elegir contenido, jerarquía, espaciado, divisiones y navegación entre propuestas, condensarlos en una sola y auditar esa combinación antes de entregarla a Claude.

## Procedencia

- Fraunces y IBM Plex Sans Condensed: copias de fuentes y licencias de los paquetes ya instalados en el laboratorio del portafolio. No se agregaron dependencias.
- IBM Plex Mono: recurso existente del repositorio.
- Perfil: captura compartida por Enrique, conservada en `assets/perfil-aprobado.png`.
- Los componentes se escribieron para esta prueba. No se afirma haber consultado ni incorporado componentes de Magic UI o React Bits mediante un MCP que no está disponible en esta sesión. Claude puede explorar esos registros al preparar la versión final, siguiendo la preferencia guardada del proyecto.

## Verificación

Se abrieron y revisaron las cuatro variantes en el navegador. Se comprobaron selección individual, vista conjunta y activación/desactivación del contexto. Las cuatro variantes se renderizan; la imagen de referencia y las fuentes cargan; no se observaron errores de consola. En las medidas DOM verificadas de escritorio y móvil no hubo desbordamiento horizontal del documento. La adaptación móvil se inspeccionó visualmente. Los enlaces se comprobaron como destinos existentes del home, sin realizar una auditoría de todas sus páginas externas.

La captura `cuatro-propuestas.jpg` documenta la vista conjunta. Esta es una exploración para revisión, no una auditoría final ni una prueba con entrevistadores. No hay push, merge ni publicación.
