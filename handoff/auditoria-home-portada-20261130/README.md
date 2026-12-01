# Auditoría consolidada del home y propuesta para la portada

## Conclusión

Opinión · confianza alta: mantener la foto en el segundo bloque, conservar su contenido y presentación aprobados y transformar la primera hoja en una portada breve. No moverla debajo del perfil ni rellenar el espacio de la foto con otra ilustración. La portada identifica y orienta; el perfil cuenta quién es Enrique y cómo trabaja.

Opinión · confianza alta: una portada más ancha puede ser una decisión visual válida. En este caso no es necesaria para su contenido y rompe la alineación que Enrique quiere conservar. La ausencia de foto tampoco es un defecto por sí misma: el problema es que la composición todavía reserva una gran zona vacía junto a un sello que ya no se quiere.

## Alcance y recursos

Hecho verificado · confianza alta: se revisó la página real de localhost:5180/mesa, con nuevas capturas, medidas DOM de escritorio y móvil, apertura y cierre del detalle de Backend, revisión de navegación y estado de carga de las imágenes. No se editó el home, el segundo bloque ni el prototipo.

Se aplicaron seis enfoques: primera impresión, información y recorrido, redacción natural, identidad visual, alineación/adaptación a móvil e interacción/accesibilidad. Se usaron los marcos de Product Design Audit, Humanizer y Brand Identity. Las instrucciones de auditoría y redacción ya estaban leídas en esta sesión; se consultó también la guía de identidad para revisar coherencia entre papel, tipografía, fotografía y movimiento.

Hecho verificado · confianza alta: la búsqueda de plugins devolvió Product Design y Canva instalados, además de opciones ajenas al problema. No se encontró una capacidad adicional necesaria para esta revisión ni se instaló nada. No se trasladó el home a Canva. No se utilizó un MCP de shadcn que no esté disponible en esta sesión; su uso en Claude figura como preferencia del proyecto.

Referencia externa de criterio: [Homepage Design: 5 Fundamental Principles, Nielsen Norman Group](https://www.nngroup.com/articles/homepage-design-principles/). La guía recomienda comunicar propósito con claridad y facilitar acciones. Su aplicación al portafolio es una interpretación de diseño, no una prueba de conversión con entrevistadores.

## Pasada 1. Primera impresión

Hecho verificado · confianza alta: la portada muestra nombre, fecha, área Backend/APIs, una línea de especialidades, un párrafo, la fila Backend/API-first/Cloud y un sello API-FIRST. No tiene enlaces o botones dentro de la propia hoja; la navegación general sí ofrece destinos.

Opinión · confianza alta: hay varias maneras de decir backend, APIs y cloud, pero todavía no se reconoce el perfil Full Stack acordado. El tamaño del nombre y la hoja funcionan como presentación; el resto del espacio comunica un enfoque anterior del CV.

Recomendación: nombre como título principal, una sola descripción profesional y dos acciones. La portada no necesita otro párrafo autobiográfico.

## Pasada 2. Relación entre portada y perfil

Hecho verificado · confianza alta: la foto ahora está en Perfil, junto al saludo personal y al texto sobre colaboración. Debajo aparecen las tres tarjetas nuevas con trabajo actual, certificaciones en preparación y tesis.

Opinión · confianza alta: esa colocación tiene sentido: la cara y «Buenas» pertenecen a la presentación personal. La portada puede funcionar perfectamente sin retrato. Mantener el primer bloque arriba conserva una identificación clara antes del contenido personal.

No modificar el segundo bloque por esta propuesta. No duplicar la foto, su firma, los párrafos o las tarjetas en la portada. El papel, los colores y los márgenes comunes ya pueden vincular ambos bloques sin agregar elementos.

## Pasada 3. Redacción

Opinión · confianza alta: el problema no se resuelve con un eslogan nuevo. Las frases «el contrato como fuente de verdad» y «módulos desplegados y probados» son abstractas para la primera presentación y repiten asuntos que el stack o los casos pueden mostrar mejor. No es necesario calificarlas como texto inequívocamente generado por IA para decidir retirarlas.

Hecho verificado · confianza alta: Enrique ya había pedido quitar fecha, sello, párrafo y fila de tres columnas en el documento de reemplazos del home. La propuesta consolida esa decisión; no abre una nueva discusión sobre si API-first es una buena práctica técnica.

Contenido recomendado para la portada:

- Título principal: «Enrique Chyrnia».
- Descripción: «Desarrollador Full Stack con preferencia por el backend y los servicios cloud, especialmente AWS.»
- Acción principal: «Ver proyectos», a la sección correspondiente del mismo home.
- Acción secundaria: «Contactar», a Contacto.

La descripción conserva la redacción previamente acordada. No añadir otra línea de especialidades ni el párrafo anterior debajo de ella. Si se conserva un pequeño rótulo de contexto, «Portafolio» es suficiente; JOB, ÁREA y FECHA no aportan información profesional adicional.

## Pasada 4. Identidad y elementos gráficos

Opinión · confianza alta: el sistema de papel sobre escritorio verde tiene personalidad y no necesita reemplazarse. Conviene mantener su materialidad, tipografías y acento. El sello rojo es un recurso de ese lenguaje, pero aquí ocupa una posición dominante con un mensaje que Enrique rechaza. Retirarlo sin sustituirlo por otro sello.

No agregar un diagrama AWS, un bloque de código ficticio, una nube de logos o una imagen genérica para llenar el hueco. Backend y AWS ya tienen representación en el stack. La solución de composición es reducir y reorganizar la portada.

Preferencia aplicable a la futura implementación: Claude puede explorar Magic UI y React Bits mediante su MCP de shadcn para encontrar un componente o comportamiento pertinente. Elegir por claridad y encaje; no exigir efectos para demostrar que se usó un registro. La portada puede reutilizar la hoja y los enlaces existentes sin nuevas dependencias visuales.

## Pasada 5. Medidas y móvil

Hecho verificado · confianza alta: en la comprobación de escritorio, el navegador informó una ventana efectiva de 1272 × 909 píxeles CSS. Los anchos de diseño, sin contar la rotación, fueron:

| Elemento | Ancho |
| --- | ---: |
| Portada | 1180 px |
| Hoja de Perfil | 1100 px |
| Hoja de Stack | 1100 px |

La diferencia es de 80 px. Las rotaciones cambian levemente la caja visible, pero no explican esa diferencia. Las medidas se conservan en medidas-escritorio.json.

Recomendación: compartir ancho de hoja y márgenes laterales con las secciones inferiores. No fijar 1100 px como ancho para todos los dispositivos; usar las mismas reglas adaptables del contenedor común.

Hecho verificado · confianza alta: en móvil se informó una ventana efectiva de 354 × 767 px, documento de 354 px y portada de 331 × 902 px. No apareció desbordamiento horizontal del documento. El perfil mide 323 px de ancho. La portada por sí sola supera la altura de la ventana medida.

Opinión · confianza alta: en móvil la portada consume demasiado recorrido antes de llegar a la persona y a su trabajo. Recortar contenido repetido y ajustar la escala del nombre permite hacerla más breve sin imponer una altura fija que corte traducciones o texto ampliado. Mantener las acciones accesibles sin depender del hover.

## Pasada 6. Interacción y confianza

Hecho verificado · confianza alta: el detalle de Backend se abre dentro de la tarjeta. El contenido del perfil está visible sin giros. Las imágenes de la página estaban cargadas según el estado DOM comprobado. El texto animado de la presentación incluye una versión para lectores de pantalla y fragmentos visuales con aria-hidden; no se reporta el texto duplicado del DOM como duplicación audible sin una prueba real.

Opinión · confianza alta: sumar acciones directas a la portada ayuda a un entrevistador que quiere ir a los proyectos sin leer todo el perfil. Conservar la navegación general y asegurar foco visible, destinos correctos y versión de movimiento reducido al implementar.

Hecho verificado · confianza alta: Proyectos todavía muestra «Backend en producción» en Ryguasu, «En desarrollo» en Fil-Grama y «Compliance verificado» en EmuRV. Los dos primeros rótulos necesitan reconciliarse con la operación pausada declarada anteriormente por Enrique. No se comprobó un eventual cambio posterior de esos servicios.

Opinión · confianza alta: corregir estados que puedan inducir a error tiene más valor que agregar efectos a la portada. «Compliance verificado» también requiere una redacción más comprensible o su traslado al detalle técnico del proyecto. Esto se registra como pendiente separado, sin modificar el segundo bloque aprobado.

## Opciones consolidadas

| Opción | Qué cambia | Evaluación |
| --- | --- | --- |
| Portada breve, en el mismo lugar | Nombre, una descripción y dos acciones; ancho común; foto en Perfil. | Opinión · confianza alta: recomendada. Resuelve identificación y navegación sin repetir el perfil. |
| Encabezado compacto sobre el perfil | El primer papel se reduce a una banda con nombre, rol y acciones. | Opinión · confianza moderada: útil si se quiere reducir mucho el recorrido; pierde parte del protagonismo del nombre. |
| Portada con adelanto de proyectos | Añade miniaturas o accesos a casos junto al nombre. | Opinión · confianza moderada: posible, pero repite recursos de Proyectos y agrega ruido donde ahora se busca concisión. No es la primera opción. |

No recomiendo desplazar la portada debajo de Perfil ni reubicar la foto. La siguiente prueba debería mostrar solo la primera opción junto al bloque de Perfil ya aprobado, sin rediseñar ese segundo bloque.

## Evidencias y pasos

1. Portada en escritorio — estado: identificable, contenido repetido y ancho distinto.

![Portada](01-portada-escritorio.jpg)

2. Perfil con foto — estado: referencia aprobada; sin propuesta de modificación.

![Perfil](02-perfil-escritorio.jpg)

3. Stack — estado: contenido actualizado y detalle local funcional. La captura de ventana no muestra el final del mapa.

![Stack](03-stack.jpg)

4. Experiencia — estado: empleador y responsabilidades identificables.

![Experiencia](04-experiencia.jpg)

5. Proyectos — estado: navegación visible; rótulos de estado pendientes de reconciliar.

![Proyectos](05-proyectos.jpg)

6. Portada en móvil — estado: sin desbordamiento horizontal del documento, pero extensa antes del perfil. Es una captura de ventana, no de la hoja completa.

![Portada móvil](06-portada-movil.jpg)

## Límites

No se probó con entrevistadores ni se midió conversión, tiempo de comprensión o preferencia de otras personas. No se verificó cumplimiento completo de accesibilidad, contraste medido, todos los controles por teclado, traducción inglesa completa ni el comportamiento real de movimiento reducido. No se instaló software ni se publicaron cambios. Las seis pasadas son enfoques de una misma revisión asistida por guías; no seis evaluadores independientes.
