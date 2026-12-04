# CV en HTML

**Última actualización: 4 de diciembre de 2026.**
Al cambiar el CV, actualizá esta línea: es el único lugar donde queda la fecha. La página no la muestra a propósito, para que el CV no parezca viejo con el paso de las semanas.

| Edición | Archivo | Dirección pública |
|---|---|---|
| Vigente (4 de diciembre de 2026), diseño «Plano», español | `cv/index.html` | `/cv/?lang=es` |
| Vigente, inglés | `cv/en/index.html` | `/cv/en/` |
| 26 de julio de 2026, réplica del PDF de Reactive Resume | `cv/anteriores/2026-07-26/index.html` | sin enlace, con `noindex` |

Cada edición lleva sus propios assets. Para archivar la vigente antes de un cambio grande, copiá ambas páginas, los estilos, el script de idioma y los assets a `cv/anteriores/AAAA-MM-DD/`. Conservá `noindex` y actualizá los enlaces entre versiones.

## Edición vigente

Las dos páginas vigentes comparten `cv/cv.css`, las fuentes Archivo y Archivo Condensed y el retrato de `cv/assets/`. Al editar experiencia o proyectos, actualizá ambos documentos.

El home enlaza a la URL explícita de cada idioma. Al abrir `/cv/` directamente, `cv/idioma.js` recupera la preferencia `site-lang` del portafolio cuando está disponible. El selector del CV actualiza esa misma preferencia. Las dos URLs explícitas también funcionan sin JavaScript.

Para previsualizar la edición vigente, ejecutá `python3 -m http.server 5220 --bind 127.0.0.1` desde la raíz y abrí `http://127.0.0.1:5220/cv/`.

- Cada experiencia es una fila `<tr>` de la tabla `revisiones`; cada proyecto, un `<article class="proyecto">`. Para agregar uno, copiá uno completo.
- Para exportar, mismo procedimiento que abajo («Guardar una copia en PDF»).

## Edición del 26 de julio de 2026 (`cv/anteriores/2026-07-26/`)

```
cv/anteriores/2026-07-26/
├── index.html          ← el contenido: es el único archivo que hace falta editar
├── styles.css          ← medidas, colores y tipografía
└── assets/
    ├── retrato.jpg     ← extraído del PDF original (800 × 800 px)
    ├── fonts/          ← Inter 4.1 (revisión 4.001) completa, con su licencia OFL
    └── iconos/         ← sobre, teléfono, ubicación, LinkedIn y bellota (SVG del PDF)
```

## Abrir

Doble clic en `cv/anteriores/2026-07-26/index.html`, o desde la terminal:

```bash
open -a "Google Chrome" cv/anteriores/2026-07-26/index.html
```

Funciona directamente desde el disco, sin servidor.

## Editar

Todo está en `index.html`, en bloques comentados:

- **Hoja 1, barra lateral:** contacto, Perfiles, Formación académica, Idiomas.
- **Hoja 1, columna principal:** resumen, Portafolio técnico, Experiencia. Cada experiencia es un `<article class="item">`.
- **Hoja 2:** Habilidades (cada una es un `<div class="habilidad">`) y Proyectos (cada uno es un `<article class="item">`).

Para agregar una experiencia o un proyecto, copiá un `<article class="item">…</article>` completo y cambiá el texto. La fecha va en `<p class="item__fecha">`. Las viñetas son `<li>` y el «• » está escrito en el propio texto, así que las continuaciones vuelven al margen. En Ritz Carlton y SPI la viñeta la pone el CSS (`vinetas-sangria`) y las continuaciones quedan alineadas con el texto.

### El atributo `style="word-spacing:…"`

Algunos párrafos y viñetas tienen, por ejemplo, `style="word-spacing:-0.8pt"`. El PDF original comprimía los espacios de las líneas que llegaban al margen. Ese ajuste reproduce exactamente sus saltos de línea. **Si cambiás el texto de ese bloque, borrá el `style`**: el texto vuelve a fluir con el espaciado normal. Si un salto de línea no te gusta, podés volver a agregar un valor pequeño (entre `-0.2pt` y `-0.8pt`). Evitá valores más negativos: con espacios demasiado chicos, los lectores de PDF y los ATS pegan las palabras al copiar.

Si el contenido excede las dos hojas, el navegador agrega páginas sin cortar texto. Las entradas largas continúan en la página siguiente.

## Guardar una copia en PDF

1. Abrí la edición y el idioma que quieras exportar.
2. Hacé clic en **Exportar a PDF** (arriba a la derecha), o `⌘P`.
3. En el diálogo:
   - Destino: **Guardar como PDF**
   - Tamaño del papel: A4 (lo toma de la hoja de estilos)
   - Márgenes: **Ninguno** (o «Predeterminados»: la hoja ya declara margen cero)
   - Escala: **100 %**
   - Opciones: **Gráficos de fondo** activado, **Encabezados y pies de página** desactivado
4. Guardar.

El botón no aparece en el PDF.
