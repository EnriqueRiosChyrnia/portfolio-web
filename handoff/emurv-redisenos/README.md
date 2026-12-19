# EmuRV · exploración local de rediseño

La versión elegida es el [Libro de investigación](07-libro-investigacion.html). El acceso desde [index.html](index.html) conduce directamente a su portada. La ficha lateral se retiró y el libro cerrado se abre pulsando su tapa. Las demás propuestas se retiraron del directorio; se conservan en el commit histórico `258c2ad` para posibles recuperaciones.

Los apartados siguientes documentan la investigación y las versiones históricas de la exploración.

## Investigación del portafolio

- Rama `dev`, estado inicial limpio, commit `06e4152`. El home publicado se monta desde `app/home-BL5MlR87.js` y `app/home-BO4ZTUV6.css`. Se revisó además `experiment/ui-lab:ui-lab/src/versions/mesa/mesa.css` sin cambiar de rama, y los componentes del laboratorio que precedieron al home. La mesa usa verde `#2e4a3c`, papel `#f7f2e5`, tinta `#1f2520`, retícula, Fraunces, IBM Plex Mono, rotulación y notas físicas. Las fichas de proyectos permiten ampliar capturas.
- `CLAUDE.md` describe el sistema anterior de papel continuo. `emurv.html` aún lo conserva, con su imagotipo, acento púrpura y un caso técnico bilingüe de nueve secciones. La dirección elegida en la revisión de marca del 12/11/2026, A/Paso, está documentada en `handoff/emurv-marca-20261112/criterio-visual.md`. Se mantiene la marca seleccionada.
- Se leyeron las instrucciones de la sesión, `../AGENTS.md`, la memoria de preferencias en `../archivo-portafolio/preferencias-componentes-portfolio.md` y `handoff/VOZ.md`. Se revisaron las skills de Product Design (index, ideate, audit), canvas-design, imagegen y humanizer. La exploración se implementó como cuatro HTML, conforme al formato solicitado, sin esperar una selección previa.
- No apareció un MCP de shadcn, Magic UI, React Bits, Figma ni de búsqueda de imágenes en el catálogo de herramientas. Canva ofrecía búsqueda en diseños propios, no un buscador público de assets. La investigación visual se realizó mediante búsqueda web y de imágenes, y la generación con ImageGen. No se subieron archivos a conectores ni se incorporaron componentes de terceros.

## Referencias visuales consultadas

- [IBM System/360 Assembler Language Coding Sample Programs, Centre for Computing History](https://www.computinghistory.org.uk/det/8964/ibm-system-360-assembler-language-coding-sample-programs). Manual didáctico de 1967 con portada verde y tipografía sobria. Inspiración para la sección de laboratorio y documentación.
- [Control Data 6600 Computer System Reference Manual](https://www.computinghistory.org.uk/det/16010/Control-Data-6600-Computer-System-Reference-Manual/). Portada de 1963, economía de recursos y una jerarquía de títulos precisa.
- [Colección de cintas perforadas del CWI](https://www.cwi.nl/en/about/history/punched-tape-at-cwi/). Relación material entre papel y programación, vinculada al papel continuo del caso original.
- [Computer Books and Manuals, Columbia University](https://www.cc.columbia.edu/cu/computinghistory/books/). Referencia de formatos históricos de documentación y enseñanza de programación.

Las imágenes de archivo sirvieron como referencia de composición, tipografía y encuadre. Se usaron imágenes propias de EmuRV e ImageGen en las páginas, evitando tomar fotografías de terceros sin comprobar su licencia.

## Investigación del proyecto

La fuente técnica principal fue `~/Documents/UNI/Tesis/EmuRV-TFG`, rama `main`, commit `8170bd6`. Se identificaron además dos ramas exploratorias independientes en `EmuRV-pipeline` y `EmuRV-laboratorio`. La información presentada corresponde al alcance del caso actual y de la rama principal.

| Tema | Fuentes locales revisadas |
|---|---|
| Propósito, funciones, plataformas, ejemplos y lecciones | `README.md`, `ejemplos/`, `lecciones/` |
| Máquina, puente y ensamblado | `src-tauri/src/core/machine.rs`, `assembler.rs`, `src-tauri/src/commands.rs`, `docs/ARQUITECTURA.md` |
| Interfaz, editor, dispositivos y depuración | `src/`, `src/paneles/`, `src-tauri/src/core/`, `emurv-cli/` |
| Verificación ISA y diferencias | `docs/RESULTADOS-RISCV-TESTS.md`, `docs/RESULTADOS-RISCOF.md` |
| Rendimiento | `docs/RESULTADOS-BENCHMARK.md`, `docs/evidencia/rt4-benchmark.csv` |
| Recuento histórico de pruebas y estado | `emurv.html`, secciones 06 y 09 |

Los resultados de las suites y benchmark se atribuyen a julio de 2026; las cifras incluyen explícitamente exclusiones y diferencias. El texto describe el ensamblador propio y la integración de Unicorn, no atribuye a Enrique la implementación del motor CPU de terceros. Se mantiene la mención del uso de asistencia de IA y el estado académico del caso publicado. No se incorporaron funcionalidades de las ramas experimentales.

El diagrama es una representación lógica simplificada a partir del código: CodeMirror y Tauri envían comandos, un ensamblador Rust genera bytes y `source_map`, `Machine` usa Unicorn en un hilo dedicado y se comunica con los dispositivos y herramientas. El CLI comparte el núcleo. Los tres pasos de la traza ilustrativa corresponden a instrucciones RV32I y sus encodings; la demo embebida es la versión JavaScript publicada con tres ejemplos predefinidos.

## Procedencia de activos

- `assets/hero-emurv.webp`, `lecciones.webp`, `pantalla-grafica.webp`, `panel-memoria.webp`, `registros-flotante.webp`, `tema-retro-kawaii.webp`, `registros-ventana-aparte.webp` y `ejemplos.webp` provienen de `EmuRV-TFG/docs/capturas/`, PNG originales del repositorio convertidos a WebP (calidad 92), conservando dimensiones y contenido.
- Capturas adicionales (`media/v6/emurv-principal.jpg`, `assets/emurv/tema-retro-crt.jpg`), marca (`recursos/emurv/marca/`), demo (`assets/emurv/emurv-demo.html`), texturas y tipografías de `app/` y `cv/assets/` son recursos ya versionados del portafolio. Cada mockup tiene una composición propia y comparte los recursos relevantes.
- `assets/mesa-generada.webp` procede de ImageGen integrado, convertido a WebP (calidad 90). Es una escena de material físico para montar una captura real, no una reconstrucción de la interfaz. Prompt utilizado:

> Photorealistic editorial material photograph, landscape wide 3:2. A perfectly overhead flat-lay of an engineer's analog work desk, deep muted forest green self-healing cutting mat with fine worn grid, a single large blank warm ivory cotton paper sheet centered slightly right, a small brushed-metal binder clip and a few faint pencil marks outside the sheet margins, underlying partial pale violet graph paper and a narrow strip of continuous perforated printer paper. Soft daylight from upper left, tactile fibers, subtle realistic shadows. Sophisticated handmade editorial portfolio, restrained, quiet, clean. The blank paper is for placing an authentic screenshot and live HTML separately. No lettering, no numbers, no logo, no computers, no fake technical diagrams, no people. Emphasize actual physical materials, not a stylized illustration.

## Cuatro direcciones

1. **Mesa de trabajo**. Continuidad literal del home, composición asimétrica de papeles y captura montada. Lectura de proyecto antes de arquitectura. Recomendación para coherencia de marca.
2. **Manual de laboratorio**. Libro técnico de encuadernación avena con índice visible y láminas. Mayor capacidad de consulta, con densidad controlada. Favorece el carácter académico.
3. **Plano de la máquina**. Arquitectura lógica en una retícula azul tinta con módulos y una traza de instrucciones. Presenta el flujo técnico desde la portada. Favorece entrevistas de backend y sistemas.
4. **Exhibición digital**. Presentación de la aplicación y el juego como piezas de galería, con demo inmediata, capturas grandes y superficies de papel para el detalle. Favorece roles full stack y producto.

El comparador explica fortalezas y límites de cada propuesta. Esta ronda es una exploración de diseño en español; una implementación elegida deberá integrar los diccionarios ES/EN del caso publicado. Las páginas son responsivas y usan recursos locales, no hay dependencia de fuentes remotas.

## Verificaciones realizadas el 17/12/2026

**EmuRV (rama principal, `8170bd6`).** Compilé `emurv-cli` desde el código fuente con `cargo build --locked --offline --bin emurv-cli --manifest-path emurv-cli/Cargo.toml`. Ejecuté los ejemplos originales Hola mundo, Fibonacci, suma interactiva (3 + 5 = 8), flotantes (promedio de 7,5 / 8,5 / 9,0 = 8,333333), RV64 y multiarchivo. El CLI también desensambló el fragmento RV32I usado en la traza de los cuatro mockups y confirmó las tres palabras máquina.

La compilación de pruebas actual con `CARGO_TARGET_DIR` compartido con el CLI completó las seis suites del harness `rt2_riscv_tests`, las dos pruebas de `tec5_eco` y las dos de `tec5_tetris_rt` sin fallos. Los cuatro casos excluidos de RT-2 conservan su alcance documentado. No se repitieron las mediciones históricas de rendimiento ni el ensayo RISCOF/Sail en esta ronda. La apertura de la app nativa vía automatización de escritorio quedó bloqueada por la expiración de esa sesión, por lo que las imágenes nativas utilizadas proceden de las capturas originales del proyecto. El nuevo `assets/demo-sprites.webp` sí es una captura de la demo web ejecutada localmente en Chromium el 17/12/2026 (programa `17-sprites.asm`, código de salida 0), convertida a WebP calidad 93. La demo web también ejecutó Hola mundo y suma interactiva, confirmando el resultado 8 tras introducir 3 y 5.

**Prototipos.** Verifiqué el comparador y los cuatro HTML con Chromium/Playwright en ventanas de 1440, 1024, 768, 390 y 320 px mediante un servidor HTTP local, además de la apertura directa `file://` a 1440 px. Comprobaciones de carga de fuentes e imágenes, desbordamiento horizontal, anchors, consola del navegador, ampliación de capturas con Escape, recorrido/reinicio de la traza, expansión de detalles, carga y cierre de la demo donde el ancho lo permite y cambio de los cinco temas en Exhibición digital. Revisé visualmente las portadas de escritorio y móvil y el gráfico de rendimiento logarítmico de Plano de la máquina, basado en `docs/RESULTADOS-BENCHMARK.md`. Las evaluaciones de diseño, UX y reclutamiento del comparador se pueden desplegar en cada propuesta.

La auditoría automática axe-core de las cinco páginas a 1440 y 390 px terminó sin infracciones detectadas en las reglas WCAG 2.0/2.1 A y AA ejecutadas sobre los mockups. Se comprobó además el foco y desplazamiento por teclado de las tablas en móvil. Esta revisión automatizada no sustituye una evaluación completa de accesibilidad con usuarios.

## Exploración posterior · Libro de tesis (18/12/2026)

Libro de tesis original (`05-libro-tesis.html` en `258c2ad`). El concepto conserva la mesa y la escala de la carpeta de Chambito. El objeto principal es un volumen encuadernado en tela verde profunda, con el título real del proyecto de TFG, una portada dorada y una cinta marcadora. La ficha de presentación utiliza el papel marfil y el clip de la carpeta existente. Al abrirlo, aparecen dobles páginas, folios, un lomo visible, índice navegable y transiciones de tapa y hoja. En una ventana de escritorio amplia se mide la página más alta y se mantiene la misma altura en todos los capítulos, con ajuste proporcional dentro de la pantalla. En resoluciones estrechas las páginas se apilan. Se respetan las preferencias de movimiento reducido.

El título de la portada se obtuvo de `~/Documents/UNI/Tesis/propuesta/PROYECTO-TFG-EmuRV-v1.md`. El orden de la lectura se basa en los seis capítulos reales de `~/Documents/UNI/Tesis/partes/`, incluyendo dos dobles páginas de la solución implementada. La guía de formato FIUNI de febrero de 2022 disponible en `docs-universidad-HISTORICO/normativa/guia-tfg-fiuni-2022.md` indicaba tapa dura azul oscuro para Ingeniería Informática. El verde es una decisión artística de esta edición de portafolio, acorde con la idea solicitada; los folios son los de la edición web. Se conserva el estado de la evaluación académica documentado (evaluación con estudiantes pendiente según el caso publicado). La propuesta no es la memoria definitiva para impresión.

### Referencias y recursos de la encuadernación

- [Helix Binders — encuadernación de tesis](https://www.helixbinders.co.uk/gallery/thesis-binding/566/). Tapa dura verde, títulos en oro y textura de tela.
- [Swindon Book Binders — Dissertation and Thesis Binding](https://swindonbookbinders.com/dissertation-and-thesis-binding.html). Proporciones de volumen académico y acabado de letras doradas.
- [Bohemio Bookbindery — Dissertation Binding](https://www.bohemiobookbindery.com/dissertations.html). Buckram de biblioteca y lomo de volumen académico.
- Se revisaron los estilos y componentes `CarpetaPantalla.tsx`, `carpeta.css`, `carpeta-acabados.css` y `carpeta-pantalla.css` de la rama `experiment/ui-lab`, así como la carpeta publicada de Chambito renderizada localmente a 1440 × 900. Se reutilizaron la retícula de la mesa y el sistema tipográfico, `app/nota-clip-acero-1tu5j8Ma.webp`, `app/nota-papel-marfil-BFinPiy1.webp`, el papel de algodón y el papel de dibujo de la carpeta, la marca seleccionada de EmuRV y las capturas originales ya incorporadas al portafolio.
- Se consultó el MCP de Canva con las búsquedas `EmuRV` y `tesis` en diseños del usuario, sin encontrar un activo pertinente. Se consultó también el directorio de plugins para búsqueda de componentes y assets; shadcn no estaba disponible entre los resultados y los conectores gráficos adicionales no estaban instalados. Las referencias de encuadernación se localizaron mediante búsqueda web de imágenes. El prototipo utiliza recursos originales del portafolio e ImageGen, sin copiar fotografías de terceros.

### Activos nuevos de ImageGen integrado

Los tres archivos de `assets/libro/` son generaciones originales convertidas a WebP calidad 92; se preservó el canal alfa de la tapa. El texto académico y el contenido de las páginas se componen en HTML/CSS, por lo que permanecen legibles y seleccionables.

| Archivo | Dimensión y propósito | Generación original |
|---|---|---|
| `tapa-tesis.webp` | 1024 × 1536, transparencia, volumen cerrado con lomo, canto de páginas y cinta | `exec-d663ddc4-e82f-432a-9d4f-d64bf224a0a2.png` |
| `tela-buckram.webp` | 1254 × 1254, tejido verde para el cuerpo de la encuadernación y apertura | `exec-5fad0ebd-5a88-484f-ba23-c718b77f3180.png` |
| `papel-marfil.webp` | 1254 × 1254, papel de la lectura y transición de hojas | `exec-b3a68a4e-2dc6-4587-8ab5-1c8b4a3a4d04.png` |

Prompts utilizados (ImageGen):

**Tapa.** Use case: product-mockup. Asset: isolated blank physical thesis volume for a real interactive HTML portfolio. Portrait 2:3 image, photorealistic top-down studio photograph of a single substantial academic thesis hardback, A4 portrait proportions, rich deep forest green (dark library buckram #20483d, almost black at the edges) cloth binding, very fine visible woven crosshatch texture, subtle shallow hinge crease at the left near the spine, crisp squared hard corners with minute rounded worn cloth. Thick ivory page block faintly visible below front cover along bottom and right edge, a short narrow burgundy satin ribbon bookmark protrudes from bottom close to spine. Orthographic straight overhead, face is flat and nearly perfectly rectangular, no perspective distortion, straight vertical edges, book occupies 92% of canvas width and height with a little transparent space surrounding it, include soft natural contact shadow only if it works on transparency. Subdued daylight from upper left. The whole front cover is uniformly BLANK and dark forest green, no lettering, no seal, no logo, no ornament or gold lines, no accessories, no table, entire physical book visible as a cutout with true transparent background. Fine academic library binding, authentic physical material, sophisticated and tactile.

**Tela.** Use case: photorealistic-natural. Asset: seamless material texture for a realistic university thesis hardcover in a website. Square 1024x1024 macro photograph, flat uniform dark deep forest green bookbinding buckram / linen cloth, subtle fine tight weave of intersecting threads, matte with a restrained light-catching surface and fine fiber relief. Color target #214438, plush enough to evoke a traditional dissertation cover; fine texture visible without high contrast or noise. Edge-to-edge material sample, neutral even diffuse overhead light, no vignette, no objects, no edges, no seams, no text, no logo, no scratches, no folds. Tileable-looking texture, straight orthographic view. It should feel like a high quality hardcover book.

**Papel.** Use case: photorealistic-natural. Asset: realistic ivory paper texture for interior of a thesis volume. Square 1024x1024 full-bleed macro photograph of very finely textured cream archival uncoated book paper, extremely subtle even paper fibers, warm ivory #f6f0de, almost smooth with delicate matte grain, subtle imperfections from manufacturing, legible background for genuine printed text. Soft even diffuse overhead light, minimal tone variation, no vignette. No writing, no ruled lines, no edges, no creases, no objects, no grain clumps. High-end paper-making material sample. Seamlessly tileable-looking.

### Comprobación de la propuesta del libro

Se verificaron la portada y los ocho pliegos en Chromium/Playwright a 1440, 1024, 810, 390 y 320 px, incluyendo apertura, navegación de capítulos, retorno a portada, traza RV32I, ampliación de capturas, historial y navegación por teclado. Se comprobó la apertura directa mediante `file://`, la animación y la carga local de imágenes. Axe-core no detectó infracciones en las reglas WCAG 2.0/2.1 A y AA ejecutadas sobre los nueve estados visibles a 1440 y 390 px. Los datos técnicos, las capturas de aplicación, los encodings y las comprobaciones de ejecución proceden de la ronda del 17/12/2026 descrita en este mismo documento. Se añadieron al comparador una entrada al libro y un enlace de retorno a las cuatro propuestas anteriores.

En la comprobación inicial a 1440 × 900, los ocho pliegos ocuparon una altura visual uniforme de 675 px y el documento completo entró en los 900 px de ventana. Las cinco resoluciones terminaron sin desbordamiento horizontal ni errores de carga de imágenes.

### Ajuste de contraste de la encuadernación abierta

Se profundizó el tono de la tela de la contratapa, se hicieron visibles los cantos marfil y las líneas del bloque de hojas y se reforzaron la sombra de contacto y la sombra proyectada hacia abajo y a la derecha. La retícula y la cubierta cerrada conservan el tratamiento original. El ajuste se verificó en los cinco tamaños anteriores. A 1440 × 900, los ocho pliegos mantienen una altura visual uniforme de 687 px y la navegación completa entra en la ventana.

### Giro de hoja a doble cara

La animación de lectura muestra el anverso de la hoja saliente y el reverso de la siguiente, conserva la página enfrentada hasta que la hoja se posa, y añade flexión visual de las esquinas, variación de luz y sombra proyectada. Se comprobaron el avance, retroceso, navegación rápida y movimiento reducido en Chromium, incluyendo la limpieza de las capas transitorias al terminar el giro.

### Rendimiento del libro y la demo

Comparación con el commit `dcb2178`, en Chromium mediante Playwright, desde el servidor HTTP local. Tres sesiones nuevas por versión, caché desactivada, ventana de 1440 × 900 a densidad 1x, CPU ralentizada 4 veces, 4 Mb/s de descarga y 40 ms de latencia simulada. Las cifras de tiempo son medianas. Los bytes incluyen el HTML y las transferencias de recursos registradas por Resource Timing. Se midió el índice tras la animación y la estabilización de la red, antes de pulsar la demo.

| Medida | Antes | Después |
|---|---:|---:|
| Transferencia inicial de portada | 966 540 B | 596 333 B |
| Transferencia adicional al abrir el libro | 1 479 165 B | 299 656 B |
| Transferencia acumulada hasta el índice | 2 445 705 B | 895 989 B |
| Largest Contentful Paint de portada | 2 140 ms | 1 172 ms |
| Tiempo acumulado por encima de 50 ms en tareas largas, hasta el índice | 163 ms | 73 ms |
| Mayor intervalo entre fotogramas al abrir la portada | 117 ms | 117 ms |
| Mayor intervalo entre fotogramas durante el primer giro de hoja | 17 ms | 17 ms |
| Desde el clic de ampliación hasta el control Ensamblar visible | 82 ms | 1 522 ms |

Las texturas WebP de 540 px (tapa), 400 px (tela) y 720 px (papel) se derivaron de las imágenes originales con remuestreo Lanczos y calidad 98. El navegador selecciona los originales cuando la densidad de pantalla lo requiere. Las capturas a 1440 × 900 de portada e índice conservaron sus dimensiones y composición. La diferencia absoluta media por canal quedó por debajo de un nivel RGB sobre 255 en ambas capturas, con SSIM de 0,968 y 0,980 respectivamente. Las texturas derivadas pueden presentar pequeñas diferencias de grano.

La demo ahora muestra una captura del propio entorno de 1100 × 780, codificada en WebP sin pérdidas. El documento interactivo se carga al pulsar «Probar emulador» y permanece montado después de cerrar la vista ampliada. Se evitó también descargar las texturas de páginas ocultas durante la medición de sus alturas. La contrapartida es una espera en la primera ampliación, con un indicador de carga durante ese intervalo.

Se comprobó la apertura y navegación a 1440, 1024, 810, 390 y 320 px, la selección de imágenes originales a alta densidad, el giro de página, la ampliación alternativa cuando falla la API de pantalla completa y la conservación del estado al regresar al índice. Se ejecutaron los ejemplos de Hola Mundo, suma interactiva (12 + 30 = 42) y sprites. Estas mediciones locales simuladas permiten comparar las dos versiones bajo iguales condiciones. El rendimiento real depende del dispositivo, la red y el servidor de publicación.

Se repitieron tres sesiones por versión a densidad 2x (Retina), con la misma ventana y simulación. La portada conservó el archivo original y su LCP quedó prácticamente igual (2 076 frente a 2 108 ms). La transferencia acumulada hasta que terminaron de cargar las texturas del índice bajó de 2 445 705 a 1 818 172 B (26 %); la transferencia adicional al abrir el libro bajó de 1 479 165 a 849 516 B. El primer acceso a la demo tardó 1 540 ms de mediana después de la optimización. También se verificó el acceso al libro y a la demo mediante `file://`.

### Dos ediciones del libro tras la auditoría de contenido

- Libro del proyecto (`06-libro-proyecto.html` en `258c2ad`): índice y demo, más cinco capítulos (10 páginas numeradas). Reúne el origen del TFG, el ensamblador propio, la arquitectura, el entorno educativo con Tetris y los resultados.
- [Libro de investigación](07-libro-investigacion.html): índice y demo, más siete capítulos (14 páginas numeradas). Profundiza en la memoria y MMIO, las lecciones, la reproducibilidad y la evaluación de usabilidad pendiente.

Ambas ediciones reutilizan las capturas originales, la tapa y las texturas del libro 05. Comparten `libro-ediciones.js` y `libro-ediciones.css`; los folios y títulos de navegación se leen de cada HTML. El enlace `#demo` activa los preliminares y enfoca el control del emulador. En pantallas estrechas hay un selector de capítulo. El archivo `05-libro-tesis.html` se conserva en el historial de Git.

Los resultados históricos se contrastaron con la documentación del repositorio EmuRV-TFG local y con la revisión de `origin/main` disponible. Los enlaces a informes técnicos, CSV y código referencian el commit remoto conocido `d860eaf1888ba5056b3dd44755d8766adcc26cfc`. El protocolo SUS pendiente y el recuento de 440 pruebas de julio se cotejaron con la documentación local. Se conserva la distinción entre el intérprete web y la aplicación de escritorio.

Propuestas locales, en español. Acceso a la página técnica bilingüe desde el cierre de la edición ampliada.

### Apertura de la edición 07 · 19/12/2026

El diagnóstico de `fa17adc` mostró que la portada fotografiada se ocultaba de golpe y la tapa animada aparecía aproximadamente 259 px a la derecha y con otra proporción (1440 × 900). Además, la cara posterior de la tapa no se mostraba durante la segunda mitad del giro. Se investigó el movimiento de libros encuadernados y se contrastaron cuatro enfoques con tres agentes independientes (mecánica y materiales, tecnología y auditoría visual).

| Enfoque evaluado | Resultado de la evaluación |
|---|---|
| CSS 3D y animaciones nativas | Permite girar superficies rígidas con espesor y animar la iluminación. Buen encaje con la tapa dura y el DOM existente. |
| FLIP, Motion o GSAP Flip | Resuelve el desplazamiento entre la portada centrada y el lector abierto; las bibliotecas aportarían coordinación, aunque las mediciones necesarias son sencillas en esta edición. |
| StPageFlip y Turn.js | Ofrecen curvatura y gestos de hojeo. Integrarlos exigiría adaptar los capítulos, la disposición móvil y las páginas con controles e iframe. |
| Three.js/WebGL | Permite modelar hojas deformables, profundidad y luz tridimensional. Implica texturizar o sincronizar el DOM con una escena gráfica y añade peso y trabajo de mantenimiento. |

Se eligió CSS 3D con medición de tipo FLIP escrita en JavaScript nativo. Se reutilizan la fotografía de portada, las inscripciones HTML, las texturas de buckram y papel, las páginas y la cinta original. El recorte de la fotografía conserva la unión entre la cubierta y la encuadernación durante el comienzo de la animación. La tapa y la guarda se representan mediante planos con bisagras opuestas, cada uno con perspectiva propia. Las dos caras cambian su visibilidad cuando están de canto, evitando los problemas de composición observados en WebKit. La hoja tiene una flexión visual aproximada mediante inclinación y sombras; no se resuelve una malla física de papel.

La secuencia dura 1,22 s en escritorio y 0,96 s en formato apilado. Primero se conserva la posición de la cubierta real, luego la tapa se levanta mientras el volumen se recentra. El interior de la tapa y la guarda aparecen con desfase. La guarda se posa sobre el lado izquierdo y los controles del lector aparecen al final. En ventanas horizontales de poca altura se limita la escala durante el giro antes de llegar al tamaño de lectura. Las capas decorativas son inertes y temporales. Escape, el cambio de orientación/tamaño y el ajuste de movimiento reducido finalizan la apertura; los enlaces directos mantienen el acceso inmediato. El emulador conserva su instancia original.

**Referencias de investigación y diseño**

- [University of Illinois Library — General Collections Book Repairs](https://publish.illinois.edu/conservationlab/2021/10/08/general-collections-book-repairs/) y [CCAHA — Illustrated Guide to Book Terminology](https://ccaha.org/sites/default/files/attachments/2018-05/Illustrated%20Guide%20to%20Book%20Terminology%20Part%20One.pdf): estructura de una encuadernación, tablero, guarda y articulación.
- [Helix Binders — Thesis Binding](https://www.helixbinders.co.uk/gallery/thesis-binding/566/) y [The History List — Hardcover Endpapers](https://store.thehistorylist.com/products/1984-by-george-orwell): referencias visuales de cubierta y guardas físicas.
- [University of Waikato — How to Turn the Page](https://researchcommons.waikato.ac.nz/bitstream/10289/1333/1/how%20to%20turn%20the%20page.pdf): modelos de deformación de hojas y geometría del bloque.
- [W3C — CSS Transforms Level 2](https://www.w3.org/TR/css-transforms-2/), [Codrops — Animated Books with CSS 3D Transforms](https://tympanus.net/codrops/2013/07/11/animated-books-with-css-3d-transforms/) y [Paul Lewis — FLIP Your Animations](https://aerotwist.com/blog/flip-your-animations/): perspectiva, rotación sobre bisagra y continuidad geométrica.
- [GSAP Flip](https://gsap.com/docs/v3/Plugins/Flip/), [Motion Animate](https://motion.dev/docs/animate), [StPageFlip](https://github.com/Nodlik/StPageFlip), [Turn.js](https://github.com/blasten/turn.js) y [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html): alternativas técnicas y compatibilidad con el lector.

Se buscaron referencias de encuadernaciones mediante búsqueda visual y se consultaron el MCP de Canva («encuadernación», «libro tesis») y el directorio de plugins de recursos gráficos. Los resultados accesibles de Canva no aportaron un recurso adecuado; se encontraron plugins de imágenes de stock sin instalar. Se mantuvieron los materiales generados para esta edición sin importar fotografías externas ni generar texturas adicionales. La skill de movimiento de Chambito aportó pautas de continuidad y revisión de fotogramas, junto con las de auditoría y diseño de producto.

**Iteraciones y verificación**

Se inspeccionaron capturas durante la apertura en ambos motores. Se corrigieron la duplicación visual del título, la pérdida del marcapáginas al separar la fotografía, el ocultamiento de la guarda al aterrizar y la inversión de caras que se observó específicamente en WebKit. Se ajustaron la perspectiva y la velocidad para mantener continuidad en el instante en que cada superficie queda de canto. También se corrigió la tipografía de la tapa en ventanas horizontales bajas mediante una consulta de contenedor.

La prueba funcional recorrió los ocho pliegos de la edición 07 en Chromium a 1920 × 1080, 1440 × 900, 1440 × 768, 1024 × 768, 811 × 740, 810 × 900, 390 × 844, 320 × 568 y 844 × 390, y en WebKit a 1440 × 900, 390 × 844 y 844 × 390. Se verificaron la apertura con Enter, el toque en formato móvil, el retorno a portada, el cambio de capítulo, la traza RV32I, la navegación por URL e historial, la interrupción del giro, el cambio de tamaño, el movimiento reducido y la ejecución de Hola Mundo con conservación de la sesión al cerrar y reabrir el libro. Los recorridos automatizados terminaron sin errores JavaScript ni desbordamiento horizontal. Las pruebas móviles se realizaron mediante emulación de viewport y tacto, no en un teléfono físico.

**Rendimiento de la apertura**

Se compararon tres aperturas por versión y condición en Chromium headless, 1440 × 900 a densidad 1x, con recursos iniciales de portada cargados y servidor local. Se registraron intervalos de `requestAnimationFrame` mientras existía la capa de apertura y las tareas largas posteriores al clic. Las medianas se redondearon a milisegundos. El intervalo de rAF es una aproximación de la cadencia de actualización, no una medición de fotogramas presentados por la pantalla.

| Medida | Versión anterior | Versión nueva |
|---|---:|---:|
| Duración observada de la capa (CPU normal) | 683 ms | 1 300 ms |
| P95 de intervalo rAF (CPU normal) | 17 ms | 33 ms |
| Mayor intervalo rAF (CPU normal) | 33 ms | 50 ms |
| Tareas largas (>50 ms, CPU normal) | 0 | 0 |
| P95 de intervalo rAF (CPU 4× ralentizada) | 33 ms | 33 ms |
| Mayor intervalo rAF (CPU 4× ralentizada) | 150 ms | 150 ms |
| Tarea larga de apertura (CPU 4× ralentizada) | 147 ms | 144 ms |

La apertura nueva realiza más trabajo gráfico y la prueba normal headless no sostuvo 60 FPS en todos los intervalos. La medición lenta sigue mostrando el coste de preparar el lector y su altura uniforme, compartido por la versión anterior. Los cambios de movimiento se concentran en transformaciones, opacidad y el cambio de visibilidad de caras; no hay un bucle JavaScript de dibujo ni mediciones de layout por fotograma. Se añadieron aproximadamente 4,6 KiB comprimidos de CSS y JavaScript, sin nuevas dependencias ni archivos gráficos adicionales. Las pruebas adicionales de Brave headless mostraron más variabilidad de programación de fotogramas y no se utilizaron para calcular la tabla.

### Integración en el portafolio

La edición 07 pasa a [`emurv.html`](../../emurv.html), la ruta que utiliza la tarjeta de EmuRV del home. La entrada histórica `07-libro-investigacion.html` redirige a esa ruta y conserva el fragmento de navegación. El caso anterior se mantiene en [`emurv-tecnico.html`](../../emurv-tecnico.html) con su selector EN/ES, contenido y controles. Se puede acceder al caso desde la barra superior o el cierre del libro.

Al entrar sin fragmento se reproduce la introducción mecánica del logotipo que ya existía en el portafolio. Al finalizar, aparece la cubierta y se abre automáticamente al índice. «Saltar introducción» acelera la entrada y Escape permite finalizar el giro del libro. Los fragmentos de capítulos, `#demo`, la portada explícita y la preferencia de movimiento reducido evitan la introducción; los enlaces antiguos `#maquina`, `#origen`, `#rendimiento`, `#interfaz` y `#estado` se conservan mediante equivalencias de capítulos. La apertura automática reemplaza el fragmento de la entrada para que Atrás vuelva al home.

Se comprobó el enlace real del home a la ruta canónica, la progresión del logotipo, la apertura automática y la navegación de retorno en Chromium, redirigiendo únicamente la solicitud de la URL de producción al servidor local de prueba. Se repitió la entrada y la demo en Chromium y WebKit a 1440 y 390 px, incluyendo el salto de introducción, el retorno a portada sin reproducir el logotipo, los enlaces anteriores y el acceso al caso bilingüe.
