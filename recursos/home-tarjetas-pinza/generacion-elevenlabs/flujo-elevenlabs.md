# Flujo de ElevenLabs Flows · papeles con pinza para el portfolio

Objetivo: cuatro imágenes reutilizables (tres tarjetas y la ficha de identidad) que yo monto en el home
y les pongo los textos en código. **Todavía no generes nada**: armá los nodos, pegá los prompts,
conectá y revisá. Cuando quieras generar, corré con «Run» nodo por nodo.

## Qué vas a obtener

| Archivo final | Uso | Pestaña | Proporción |
|---|---|---|---|
| `tarjeta-ocre.png` | «Mi trabajo en Chambito» | ocre `#7A5F25` | 3:2 |
| `tarjeta-verde.png` | «Lo que estoy aprendiendo» | verde `#4A5F40` | 3:2 |
| `tarjeta-terracota.png` | «Mi tesis: EmuRV» | terracota `#8A3F2C` | 3:2 |
| `ficha-identidad.png` | Nombre y título | sin pestaña | 5:4 |

Las pestañas salen **vacías y del color exacto**: el título lo pongo yo encima. El papel deja una **zona
limpia** (sin pliegues, manchas ni sombras fuertes) para el texto. La pinza va arriba a la derecha en las
tarjetas y centrada en la ficha, igual que en las referencias.

## Archivos de esta carpeta

- `composicion-tarjeta-ocre.png`, `composicion-tarjeta-verde.png`, `composicion-tarjeta-terracota.png`, `composicion-ficha-identidad.png`: composición exacta
  (posición del papel, la pestaña, la pinza y el clavo) que el modelo debe respetar.

## Estructura del flujo (4 ramas iguales)

```
[Upload media: composicion-tarjeta-ocre.png] ──┐
[Text: PROMPT TARJETA OCRE] ─────┴─► [Image generation] ─► [Edit image] ─► [Remove background] ─► [Image upscale]
[Upload media: composicion-tarjeta-verde.png] ─┐
[Text: PROMPT TARJETA VERDE] ────┴─► [Image generation] ─► [Edit image] ─► [Remove background] ─► [Image upscale]
[Upload media: composicion-tarjeta-terracota.png] ┐
[Text: PROMPT TARJETA TERRACOTA] ───┴► [Image generation] ─► [Edit image] ─► [Remove background] ─► [Image upscale]
[Upload media: composicion-ficha-identidad.png] ┐
[Text: PROMPT FICHA IDENTIDAD] ─────┴► [Image generation] ─► [Edit image] ─► [Remove background] ─► [Image upscale]
```

Conexión: arrastrá desde el puerto de salida de un nodo al puerto de entrada del siguiente.

### Configuración de cada nodo

**Image generation** (uno por rama)
- Modelo: **Seedream 5.5** (alternativa: GPT Image 2.6 Sunburst).
- Entradas: el `Upload media` de su referencia + su `Text`.
- Proporción: **3:2** en las tarjetas, **5:4** en la ficha (si no existe, 4:3 para ambas).
- Resolución: 2K o la mayor disponible. Fondo: **Transparente**.
- Cuando generes: 3 o 4 variantes y quedate con la mejor mordida.

**Edit image** (uno por rama) · pegá el PROMPT DE EDICIÓN. Es opcional: corrélo solo si la mordida o el
pliegue quedaron flojos.

**Remove background** (uno por rama) · sin prompt. Elimina cualquier sombra, halo o color de fondo
que invente el modelo. La sombra oscura la pongo yo en código para que acompañe el balanceo.

**Image upscale** (uno por rama) · x2 o hasta ~4000 px de ancho. Descargá el PNG.

---

## Prompts para pegar

### PROMPT TARJETA OCRE

```
Photorealistic product photo, perfectly straight-on front view, matching the exact layout of the
reference image: a single landscape sheet of thick cream paper (warm off-white #F7F2E5, subtle fibre
texture) hanging from one black steel binder clip at the top-right corner. The clip's chrome wire
handles fold upward and hang from a small round chrome nail above it.

The binder clip clearly BITES the paper: its jaws grip the top edge, the paper is pinched and
compressed under the clip, with a small crease and slight puckering only right under the jaws, and
fine contact shading where the metal presses the paper.

A blank rectangular tab with slightly rounded top corners sits along the top-left edge of the paper,
exactly as in the reference, filled with flat solid dark ochre #7A5F25, matte, uniform colour, no
gradient, no text. A thin strip of the same ochre runs along the top edge of the paper.

Keep the lower 75% of the paper a clean, evenly lit, blank area reserved for text: no creases, no
stains, no folded or curled corners, no strong shadows, no text, no logos, no marks. One single flat
sheet only. Fully transparent background, with no drop shadow, no glow and no halo around the paper.
Soft studio light from the top-left, high detail.
```

### PROMPT TARJETA VERDE

Igual al de ocre, cambiando **las dos menciones del color** por:

```
... filled with flat solid dark sage green #4A5F40, matte, uniform colour, no gradient, no text.
A thin strip of the same green runs along the top edge of the paper. ...
```

### PROMPT TARJETA TERRACOTA

Igual al de ocre, cambiando **las dos menciones del color** por:

```
... filled with flat solid deep terracotta #8A3F2C, matte, uniform colour, no gradient, no text.
A thin strip of the same terracotta runs along the top edge of the paper. ...
```

### PROMPT FICHA IDENTIDAD

```
Photorealistic product photo, perfectly straight-on front view, matching the exact layout of the
reference image: a single sheet of thick cream paper (warm off-white #F7F2E5, subtle fibre texture),
slightly wider than tall, hanging from one black steel binder clip centred on its top edge. The clip's
chrome wire handles fold upward and hang from a small round chrome nail above it.

The binder clip clearly BITES the paper: its jaws grip the top edge, the paper is pinched and
compressed under the clip, with a small crease and slight puckering only right under the jaws, and
fine contact shading where the metal presses the paper.

No tab. Keep the paper below the clip a clean, evenly lit, blank area reserved for a large name in
type: no creases, no stains, no folded or curled corners, no strong shadows, no text, no logos.
One single flat sheet only. Fully transparent background, with no drop shadow, no glow and no halo
around the paper. Soft studio light from the top-left, high detail.
```

### PROMPT DE EDICIÓN (nodo Edit image, igual en las 4 ramas)

```
Keep everything identical: same paper, same tab and its exact colour, same clip, nail, framing and
lighting. Only make the binder clip pinch the paper harder: a slightly deeper crease and more visible
compression right under the clip jaws. Do not add shadows, background, text or any other change.
```

---

## Antes de pasarme las imágenes, revisá

- [ ] La pestaña es de **color plano** y del tono correcto (sin degradé, sin texto).
- [ ] La **zona del texto** está limpia: ni pliegues ni sombras fuertes.
- [ ] **Una sola hoja**, sin esquina doblada.
- [ ] Fondo **transparente**, sin sombra, halo ni color alrededor.
- [ ] La pinza **muerde** el papel (pliegue y compresión bajo la mordida).
- [ ] Las tres tarjetas tienen la **misma composición** (misma posición de papel, pestaña y pinza).

Pasame los 4 PNG finales y los monto con los textos en EN y ES.
