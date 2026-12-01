# Propuesta 06 — notas

> **Estado 2026-11-30: construida** en `/mesa` (`src/versions/mesa/`). Decisión de material: mesa verde de la 02
> con el mapa redibujado en sepia sobre papel de dibujo y la carátula en papel continuo greenbar.

Fecha: 2026-11-30. Origen: capturas y comentarios del dueño sobre las propuestas 02 y 04.
Esta versión reúne las piezas que más le gustaron de las otras.

## Piezas elegidas

### 1. Mapa de tecnologías (de la 04, `/plano`, «DWG 02 · Technologies I work with · System map»)
- Comentario: "este diagrama con las tecnologías que he usado me encanta. quiero reutilizarlo en el home".
- Qué es: un nodo central **CORE: Backend & Architecture** (borde amarillo) conectado con AnimatedBeam a 5 nodos:
  - N-02 APIs, contracts & integration
  - N-03 Data & persistence
  - N-04 Security & identity
  - N-05 Cloud, deployment & DevOps
  - N-06 Frontend (secondary), con borde punteado
- Código fuente: `src/versions/plano/Plano.tsx` (bloque `v4-map`, línea ~359) + `plano.css` (`.v4-node`).
  Contenido: `c.stack` de `src/content.ts`, copiado tal cual del sitio publicado. No hay que inventar nada.
- A corregir al reutilizarlo: en la captura, una línea punteada horizontal de la grilla atraviesa el
  texto del nodo N-05 («AWS · Docker»). El mapa necesita fondo opaco por nodo o pasar esa línea por
  debajo.

### 2. Carpetas 3D de proyectos (de la 02, `/expediente`, «DOC. 04 · My own product, end to end»)
- Comentario: "me gustan mucho estas carpetas 3d, que al pasar el mouse muestra más pantallas y al darle
  click muestra las pantallas. Y pueda dar click a cada una individualmente."
- Qué es: el componente `Folder` de React Bits (`src/components/Folder.tsx`). Hay una carpeta por proyecto
  (Ryguasu ocre, EmuRV verde, Fil-Grama terracota), cada una con sello de estado, rol y botón «Open file».
  Al pasar el mouse, las hojas se despliegan.
- Pedidos concretos:
  1. **Varias pantallas reales por carpeta.** Hoy cada carpeta tiene 1 captura y 2 hojas de texto.
     Capturas reales disponibles en el repo:
     - EmuRV: 12 en `assets/emurv/` (temas, modales, ventana angosta).
     - Fil-Grama: 4 en `assets/filgrama/` (dashboard, comparar cuentas, detalle, reporte).
     - Ryguasu: 1 en `assets/ryguasu/` (POS) más el póster de capas de arquitectura.
     Solo capturas reales; no inventar pantallas.
  2. **Clic individual en cada hoja.** Hoy `onItemClick` ignora qué hoja se tocó: siempre abre la misma
     ficha del proyecto (`Expediente.tsx` ~línea 551). El componente ya pasa `(item, index)`. Hay que
     usar el índice para abrir esa pantalla concreta, en grande, y poder pasar a la anterior o la
     siguiente.
  3. **Legibilidad.** Comentario: "mejoraría el contraste del texto o agregaría un fondo porque el texto
     es ilegible". Hay tres problemas:
     - **Modal transparente (bug confirmado).** El `Dialog` de shadcn se renderiza en un portal en
       `<body>`, fuera de `.v2`, y `.v2-dlg` usa `var(--paper)` / `var(--ink)`. Esas variables solo
       existen dentro de `.v2`, así que en el portal no están definidas: el fondo queda transparente y
       el texto cae sobre la página borrosa. En la 06 los colores del modal tienen que definirse en el
       propio modal, no heredarse.
     - **Texto bajo las carpetas.** El rol («Personal project · backend & infrastructure») está en
       `rgba(233,239,226,.72)` a 12.5px con tracking amplio sobre verde. Hay que subirle el contraste o
       ponerlo sobre una etiqueta de papel.
     - **Hojas asomadas.** Las hojas que asoman de la carpeta tienen texto gris claro sobre papel crema,
       casi ilegible. Se puede oscurecer la tinta o dejar solo captura y título.

### 3. Ticket de contacto arrancable (de la 02, `/expediente`, sección Contact)
- Comentario: "en contacto me encanta el ticket que se puede rasgar y así copias mi email".
- Qué es: `TearTicket` de React Bits. Talón rojo «TEAR ✂»; al arrancarlo se copia el email. Muestra
  «ADMIT ONE · CONTACT», email, LinkedIn y «Enrique Chyrnia · Backend · APIs · Architecture».
- Código: `Expediente.tsx` ~línea 600, CSS `.v2-contact` / `.v2-ticket`.
- Al reutilizarlo hay que conservar los arreglos que ya tiene: ancho `min(460px,100%)`, grid
  `1fr minmax(0,460px)` y versión estática en móvil.

## Decisiones abiertas para cuando se arranque
- **Material base de la 06.** Las tres piezas vienen de dos mundos: plano en cianotipo/crema y mesa de
  corte verde. Opciones: (a) mesa verde de la 02 con el mapa redibujado en tinta sobre una lámina de
  papel; (b) papel crema de la 05 con carpetas y ticket encima. Conviene decidirlo con el dueño antes de
  escribir código.
- **Resto del HOME.** Hero, perfil y experiencia salen de lo ya existente. Ninguna pieza nueva fue
  pedida para esas secciones.
- Se registra como `/06` en `src/shell/versions.ts` (atajo de teclado 6), con su ficha de herramientas.

## Reglas que siguen vigentes
- Solo dentro de `ui-lab/` en la rama `experiment/ui-lab`. Sin commit, push, merge ni deploy sin
  pedido explícito.
- Contenido real 1:1 de `src/content.ts`. Sin experiencia, skills ni cifras nuevas.
- Después de cualquier `npx shadcn add`, volver a fijar `motion@14.14.0`.
- Recursos gráficos del home: `../recursos/home-tarjetas-pinza/README.md` (tarjetas «papel con pinza»: qué
  archivo se usa, de dónde sale y cómo se superponen pestaña, franja y textos).
