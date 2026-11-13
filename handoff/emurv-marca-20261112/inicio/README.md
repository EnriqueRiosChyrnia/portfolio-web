# Animación de inicio de EmuRV

Hecho verificado · confianza alta: Enrique eligió la opción A / Paso y pidió una animación del isotipo o imagotipo con el crédito «Creado por Enrique Emmanuel Rios Chyrnia». Esta entrega está en la misma rama del portafolio, `codex/portfolio-trabajo-20261109`.

Inferencia · confianza moderada: se interpretó «cuando se ejecuta el programa» como abrir EmuRV. La propuesta no interrumpe cada ejecución de un programa en ensamblador. Esta interpretación se comunicó al comenzar el trabajo.

## Verla

`http://127.0.0.1:8088/handoff/emurv-marca-20261112/inicio/`

El reproductor permite repetir, pausar, recorrer cuatro momentos y elegir fondo oscuro o papel. «Simular apertura» abre una pantalla de inicio sin controles de edición y la cierra al terminar. Se puede omitir con el botón o Escape; el foco vuelve al control que abrió la simulación.

## Tres alternativas · 13/11/2026

Hecho verificado · confianza alta: a pedido de Enrique se sumaron dos alternativas sobre el mismo logo A y crédito. Las tres se eligen directamente sobre el reproductor; la variante, el fondo y el momento de revisión quedan en la URL.

| Alternativa | Movimiento de entrada | Enlace |
|---|---|---|
| 1 · Trazo | Contornos, relleno y unión de las letras; primera propuesta | `?variant=trazo` |
| 2 · Ensamble | Tres secciones de la R y la V llegan de distintas direcciones, con un pequeño asentamiento; las letras del nombre se reúnen | `?variant=ensamble` |
| 3 · Cursor | Un cursor revela el monograma de izquierda a derecha y otro barrido descubre el nombre | `?variant=cursor` |

Las tres duran 5,4 s, conservan fondo oscuro/papel, composición móvil, omisión y movimiento reducido. Su estado final oscuro coincide píxel por píxel. La primera animación se comparó antes/después en 0, 600, 1950, 2900 y 5400 ms: los cinco renders coinciden. No se sustituyeron sus archivos GIF/MP4.

Los nuevos archivos son `animacion-ensamble.gif/.mp4`, `animacion-cursor.gif/.mp4`, `secuencia-ensamble.png` y `secuencia-cursor.png`. Los cuadros de revisión se guardan en `pruebas/ensamble/` y `pruebas/cursor/`.

Hecho verificado · confianza alta: se probaron selección, fases, enlaces de descarga, persistencia de Cursor al recargar, fondo papel, omisión y movimiento reducido. La simulación recibió las cuatro piezas de Ensamble y no produjo IDs duplicados. El comparador se revisó a 390 y 1200 px CSS, sin desbordes horizontales y sin errores de consola en los recorridos probados. Capturas: `pruebas/comparador-movil-20261113.jpg` y `pruebas/comparador-escritorio-20261113.jpg`.

La guía [sonido-elevenlabs.md](sonido-elevenlabs.md) contiene un prompt por variante, tres efectos separados opcionales y parámetros de SFX v3 verificados contra documentación oficial el 13/11/2026. Cada prompt incluye su duración y cumple el límite de 450 caracteres indicado por la guía de producto. Todavía no se generó ni se integró audio.

El SVG y su secuencia son funcionales en el navegador. Todavía no están conectados al arranque de Tauri ni se modificó la aplicación de escritorio. No se publicó la propuesta ni se cambió el CV aprobado.

## Movimiento de la primera propuesta

Opinión · confianza alta: conviene construir la entrada desde los contornos del monograma elegido y permitir omitirla desde el comienzo. La duración propuesta es 5,4 segundos. Una versión más breve para aperturas posteriores puede conservar la resolución del logo sin repetir todo el trazado; todavía no se implementó esa política.

| Tiempo aproximado | Movimiento |
|---|---|
| 0–0,85 s | Aparecen referencias de alineación y comienza el contorno de la R |
| 0,85–1,9 s | El relleno de la R se revela desde abajo |
| 1,04–2,22 s | Se traza la diagonal de la V y se une al monograma |
| 1,95–2,9 s | El símbolo reduce su tamaño y se acomoda arriba; una luz breve recorre el contorno |
| 2,2–3,27 s | Entran las cinco letras de EmuRV, escalonadas |
| 3,3–4,15 s | Aparecen «Creado por» y el nombre completo |
| 4,15–5,4 s | Se mantiene el estado final para leerlo |

Los trazos de construcción desaparecen al asentarse el logo. Se conservan las proporciones de A; en fondo oscuro el negro del monograma se sustituye por el crema para mantenerlo visible. El púrpura se conserva en ambas superficies. No se agregó sonido.

La variante móvil usa una composición vertical y amplía el crédito. La preferencia `prefers-reduced-motion` muestra directamente el estado final, sin reproducir la secuencia. La revisión tiene además un control manual para probarlo. No hay porcentajes de carga ni estados de inicio inventados: es una animación de marca, independiente de la disponibilidad real del backend.

## Archivos

- `scene.js`: tiempo, composición y renderizado SVG. Es la fuente común del reproductor y los archivos exportados.
- `assets.js`: contornos de A y del crédito, generados desde los SVG aprobados y la fuente Instrument Sans con licencia OFL.
- `player.js`: reproducción con `requestAnimationFrame`, pausa, salto de tiempo, omisión, cambio de tema y liberación de listeners/observadores.
- `index.html`, `inicio.css`, `review.js`: interfaz de revisión y simulación de apertura.
- `animacion-emurv.mp4`: exportación 960 × 608, 25 cuadros por segundo. Incluye ambos extremos del intervalo y dura 5,44 segundos.
- `animacion-emurv.gif`: vista animada 720 × 456, en bucle para comparación. La pantalla de inicio interactiva se reproduce una vez.
- `secuencia.png`: seis momentos de la animación.
- `pruebas/`: cuadros SVG/PNG y capturas de la revisión en navegador.

La escena no importa código del repositorio privado de la aplicación. El reproductor no necesita librerías, fuentes de red, servicios externos ni un video para mostrar la animación. Los créditos también se dibujan como contornos y el SVG expone el texto completo mediante su nombre accesible.

## Comprobaciones

Hecho verificado · confianza alta:

- Se revisaron en el navegador las cuatro fases y el cambio a fondo papel; el crédito llega a opacidad completa.
- El control manual de movimiento reducido deja el estado final incluso al intentar repetir la secuencia.
- La simulación cierra al terminar y se comprobó también el cierre con Escape y la devolución de foco.
- El deslizador funciona con teclado: Home vuelve a 0 y End llega a 5,4 segundos.
- La pausa mantuvo el tiempo en 1,5 segundos durante una interacción posterior; la reproducción vuelve a comenzar con Repetir.
- Comparador revisado a 1200 y 390 píxeles CSS, sin desbordes horizontales. El nombre completo queda visible en la composición móvil. Capturas: `pruebas/navegador-oscuro.jpg` y `pruebas/navegador-movil.jpg`.
- Sin errores de consola en las interacciones revisadas; la reproducción normal llegó por sí sola al estado Final. Comprobación sintáctica de los módulos JavaScript y validación de enlaces locales completas.
- Los nodos SVG se actualizan durante la reproducción; no se reconstruye todo el SVG en cada cuadro. El reloj se cancela al pausar o terminar. No se afirma una tasa de cuadros constante ni se ha perfilado en equipos Windows/Linux o en el WebView nativo.
- Se revisó visualmente la composición de escritorio, la variante vertical y una lámina de seis momentos. La exportación final usa CairoSVG para respetar los recortes del relleno; se descartó el primer render con MuPDF porque ignoraba `clipPath`.

La integración real deberá coordinar la salida de esta pantalla con el estado listo de la app y dejar pasar los errores de arranque. El crédito no se debe usar para ocultar un error ni para simular progreso. No se ejecutaron suites de Rust ni se compiló Tauri, ya que su repositorio no cambió.

## Reconstruir las exportaciones

Desde la raíz del portafolio:

```sh
python3 handoff/emurv-marca-20261112/fuentes/preparar-inicio.py
python3 handoff/emurv-marca-20261112/fuentes/exportar-inicio.py
```

La preparación necesita fontTools y la fuente Instrument Sans de Canvas Design. La exportación necesita Node, Python con CairoSVG y Pillow, la biblioteca Cairo y FFmpeg. Para esta entrega se preparó CairoSVG 2.9.1 en un entorno temporal, sin instalarlo globalmente. En esta Mac se ejecutó con:

```sh
DYLD_FALLBACK_LIBRARY_PATH=/opt/homebrew/lib /private/tmp/emurv-motion-render/bin/python handoff/emurv-marca-20261112/fuentes/exportar-inicio.py
```

Ese entorno temporal se puede recrear; no es una dependencia del reproductor ni de la aplicación.

Para exportar una alternativa, agregar `--variant ensamble` o `--variant cursor` al comando de exportación. Sin ese argumento se reconstruye Trazo.
