# Introducción de Ryguasu

Los siete SVG de `elementos/` contienen el fondo, las tarjetas, sus iconos y la flecha. `movimiento.json` define las posiciones y los tiempos a partir del clip de referencia. `animacion.svg` se puede abrir en el navegador para ver el movimiento. `audio-original.m4a` contiene la pista estéreo extraída del clip sin recodificar.

Con Node.js, npm y FFmpeg, ejecutá `npm ci` y `npm run render` desde esta carpeta. El render actualiza `animacion.svg` y el video de la presentación en `assets/ryguasu/capas-arquitectura-4k.mp4`. La página se sirve como HTML estático y no necesita ejecutar el render.
