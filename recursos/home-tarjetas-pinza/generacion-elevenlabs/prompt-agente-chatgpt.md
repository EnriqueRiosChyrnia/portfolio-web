Sos un agente con navegador. Vas a armar un flujo en **ElevenLabs Flows** (dentro de ElevenCreative)
para generar imágenes de un portfolio. **No generes nada**: dejá todo armado, configurado y conectado,
y el usuario decide cuándo correrlo.

## Reglas (no negociables)

1. **No hagas clic en «Run», «Generate» ni en «Run till here»**, ni en nada que gaste créditos.
   Si un paso solo se puede verificar generando, detenete y preguntá.
2. Cuando aparezca el inicio de sesión, **detenete y pedile al usuario que inicie sesión**. No escribas
   credenciales.
3. No cambies el plan, la facturación, la configuración de la cuenta ni la de privacidad, y no compartas el flujo.
4. Usá solo los 4 archivos adjuntos a esta conversación. No subas ni descargues nada más.
5. Si algo de la interfaz no coincide con estas instrucciones (otro nombre de nodo, una opción que no
   existe), no improvises: anotalo, elegí la opción más parecida y avisalo en el informe final.

## Archivos adjuntos (el usuario los adjunta a esta conversación)

- `composicion-tarjeta-ocre.png`: tarjeta con pestaña ocre, composición de referencia.
- `composicion-tarjeta-verde.png`: tarjeta con pestaña verde.
- `composicion-tarjeta-terracota.png`: tarjeta con pestaña terracota.
- `composicion-ficha-identidad.png`: ficha de identidad, sin pestaña.

## Paso 1 · Investigación previa (antes de tocar el lienzo)

Leé la documentación oficial y anotá cómo se hace cada cosa en la versión actual:

- https://elevenlabs.io/docs/eleven-creative/products/flows
- https://elevenlabs.io/blog/introducing-flows-in-elevencreative

Averiguá y resumí en 5–10 líneas:
- Cómo se crea un flujo nuevo y dónde está el menú «Add node».
- Cómo se conecta un nodo con otro (arrastrar de un puerto de salida a uno de entrada) y qué puertos
  acepta cada uno.
- Cómo un nodo **Upload media** y un nodo **Text** alimentan a un **Image generation** (como imagen de
  referencia y como prompt).
- Si **Image generation** permite elegir modelo, proporción, resolución, cantidad de variantes y
  fondo transparente.
- Cómo se encadenan **Edit image → Remove background → Image upscale**.
- Errores comunes: nodos sin conectar, prompt escrito en el nodo equivocado, referencia conectada
  al puerto incorrecto, proporción por defecto, fondo que no queda en transparente, nodos que se
  ejecutan solos. Explicá cómo evitar cada uno.

## Paso 2 · Crear el flujo

Nombre del flujo: **Portfolio · papeles con pinza**.

Armá **4 ramas iguales**, ordenadas de arriba hacia abajo y con los nodos renombrados (si se puede)
como indica cada línea:

```
Rama 1 OCRE:       [Upload media «Ref ocre»]      + [Text «Prompt ocre»]      ─► [Image generation «Gen ocre»]      ─► [Edit image «Edit ocre»]      ─► [Remove background «Recorte ocre»]      ─► [Image upscale «Final ocre»]
Rama 2 VERDE:      [Upload media «Ref verde»]     + [Text «Prompt verde»]     ─► [Image generation «Gen verde»]     ─► [Edit image «Edit verde»]     ─► [Remove background «Recorte verde»]     ─► [Image upscale «Final verde»]
Rama 3 TERRACOTA:  [Upload media «Ref terracota»] + [Text «Prompt terracota»] ─► [Image generation «Gen terracota»] ─► [Edit image «Edit terracota»] ─► [Remove background «Recorte terracota»] ─► [Image upscale «Final terracota»]
Rama 4 IDENTIDAD:  [Upload media «Ref identidad»] + [Text «Prompt identidad»] ─► [Image generation «Gen identidad»] ─► [Edit image «Edit identidad»] ─► [Remove background «Recorte identidad»] ─► [Image upscale «Final identidad»]
```

### Configuración de cada nodo

- **Upload media:** subí el archivo de referencia de esa rama.
- **Text:** pegá el prompt de esa rama (ver abajo), completo y sin modificar.
- **Image generation:**
  - modelo **Seedream 5.5**; si no está, **GPT Image 2.6 Sunburst**, y avisá cuál quedó;
  - entradas: la referencia de su rama, como imagen de referencia, y el Text de su rama, como prompt;
  - proporción **3:2** en las ramas 1 a 3 y **5:4** en la 4; si no existen, 4:3 y avisá;
  - resolución: la mayor disponible (2K o más);
  - fondo: **Transparente**;
  - variantes: **4** si se puede elegir.
- **Edit image:**
  - entrada: la salida del Image generation de su rama;
  - prompt: el PROMPT DE EDICIÓN (ver abajo).
- **Remove background:** entrada: la salida del Edit image. Sin prompt.
- **Image upscale:** entrada: la salida del Remove background. Factor x2, o el máximo disponible.

## Prompts (copialos exactos)

### Prompt ocre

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

### Prompt verde

```
Photorealistic product photo, perfectly straight-on front view, matching the exact layout of the
reference image: a single landscape sheet of thick cream paper (warm off-white #F7F2E5, subtle fibre
texture) hanging from one black steel binder clip at the top-right corner. The clip's chrome wire
handles fold upward and hang from a small round chrome nail above it.

The binder clip clearly BITES the paper: its jaws grip the top edge, the paper is pinched and
compressed under the clip, with a small crease and slight puckering only right under the jaws, and
fine contact shading where the metal presses the paper.

A blank rectangular tab with slightly rounded top corners sits along the top-left edge of the paper,
exactly as in the reference, filled with flat solid dark sage green #4A5F40, matte, uniform colour,
no gradient, no text. A thin strip of the same green runs along the top edge of the paper.

Keep the lower 75% of the paper a clean, evenly lit, blank area reserved for text: no creases, no
stains, no folded or curled corners, no strong shadows, no text, no logos, no marks. One single flat
sheet only. Fully transparent background, with no drop shadow, no glow and no halo around the paper.
Soft studio light from the top-left, high detail.
```

### Prompt terracota

```
Photorealistic product photo, perfectly straight-on front view, matching the exact layout of the
reference image: a single landscape sheet of thick cream paper (warm off-white #F7F2E5, subtle fibre
texture) hanging from one black steel binder clip at the top-right corner. The clip's chrome wire
handles fold upward and hang from a small round chrome nail above it.

The binder clip clearly BITES the paper: its jaws grip the top edge, the paper is pinched and
compressed under the clip, with a small crease and slight puckering only right under the jaws, and
fine contact shading where the metal presses the paper.

A blank rectangular tab with slightly rounded top corners sits along the top-left edge of the paper,
exactly as in the reference, filled with flat solid deep terracotta #8A3F2C, matte, uniform colour,
no gradient, no text. A thin strip of the same terracotta runs along the top edge of the paper.

Keep the lower 75% of the paper a clean, evenly lit, blank area reserved for text: no creases, no
stains, no folded or curled corners, no strong shadows, no text, no logos, no marks. One single flat
sheet only. Fully transparent background, with no drop shadow, no glow and no halo around the paper.
Soft studio light from the top-left, high detail.
```

### Prompt identidad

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

### PROMPT DE EDICIÓN (el mismo en los 4 nodos Edit image)

```
Keep everything identical: same paper, same tab and its exact colour, same clip, nail, framing and
lighting. Only make the binder clip pinch the paper harder: a slightly deeper crease and more visible
compression right under the clip jaws. Do not add shadows, background, text or any other change.
```

## Paso 3 · Verificación (sin generar)

Revisá rama por rama y confirmá:
- [ ] Cada Upload media tiene **su** referencia (la ocre no está en la rama verde, etc.).
- [ ] Cada Text tiene **su** prompt completo, con el color correcto (#7A5F25, #4A5F40, #8A3F2C).
- [ ] Cada Image generation recibe **dos** entradas: referencia y prompt de su misma rama.
- [ ] Modelo, proporción, resolución, fondo transparente y variantes configurados.
- [ ] La cadena Edit image → Remove background → Image upscale está conectada en las 4 ramas.
- [ ] No quedan nodos sueltos ni conexiones cruzadas entre ramas.
- [ ] El flujo está guardado. No se ejecutó nada y no se gastaron créditos.

## Paso 4 · Informe final

Respondé con:
1. El resumen de la investigación (Paso 1).
2. La checklist del Paso 3, marcada.
3. El modelo y las proporciones que quedaron en cada rama.
4. Cualquier diferencia con estas instrucciones y qué hiciste en su lugar.
5. Una captura del lienzo con las 4 ramas visibles.
6. Cuántos créditos estima la interfaz para correr el flujo completo, si se muestra sin ejecutar.
