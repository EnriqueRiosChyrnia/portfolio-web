# CV en HTML

Vistas autónomas del CV: no comparten estilos ni scripts con el resto del portafolio.

| Edición | Archivo | Diseño |
|---|---|---|
| 4 de diciembre de 2026 (vigente) | `cv/2026-12-04/index.html` | «Plano»: lámina técnica con el retrato a color como vista principal |
| 26 de julio de 2026 (original) | `cv/index.html` | Réplica exacta del PDF de Reactive Resume |

Las dos tienen el mismo contenido; cambian el diseño y la fecha de revisión. Cada una lleva sus propios assets, así que se puede editar o borrar una sin tocar la otra.

## Edición del 4 de diciembre de 2026

Todo está en un solo archivo: `cv/2026-12-04/index.html` (los estilos van en el `<style>` de la cabecera). Fuentes Archivo y Archivo Condensed en instancias estáticas (OFL) y el retrato en `cv/2026-12-04/assets/`.

- La fecha de revisión aparece dos veces, en el rótulo de cada hoja: buscá `Revisión`.
- Cada experiencia es una fila `<tr>` de la tabla `revisiones`; cada proyecto, un `<article class="proyecto">`. Para agregar uno, copiá uno completo.
- Para exportar, mismo procedimiento que abajo («Guardar una copia en PDF»).

## Edición original (26 de julio de 2026)

```
cv/
├── index.html          ← el contenido: es el único archivo que hace falta editar
├── styles.css          ← medidas, colores y tipografía
└── assets/
    ├── retrato.jpg     ← extraído del PDF original (800 × 800 px)
    ├── fonts/          ← Inter 4.1 (revisión 4.001) completa, con su licencia OFL
    └── iconos/         ← sobre, teléfono, ubicación, LinkedIn y bellota (SVG del PDF)
```

## Abrir

Doble clic en `cv/index.html`, o desde la terminal:

```bash
open -a "Google Chrome" cv/index.html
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

1. Abrí `cv/index.html` en Chrome.
2. Hacé clic en **Exportar a PDF** (arriba a la derecha), o `⌘P`.
3. En el diálogo:
   - Destino: **Guardar como PDF**
   - Tamaño del papel: A4 (lo toma de la hoja de estilos)
   - Márgenes: **Ninguno** (o «Predeterminados»: la hoja ya declara margen cero)
   - Escala: **100 %**
   - Opciones: **Gráficos de fondo** activado, **Encabezados y pies de página** desactivado
4. Guardar.

El botón no aparece en el PDF.
