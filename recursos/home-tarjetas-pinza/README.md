# Home 06 · Tarjetas «papel con pinza»

Registro de los recursos gráficos de las tres tarjetas de «Quién soy y cómo trabajo» del HOME 06 (`/mesa`,
rama `experiment/ui-lab`). Guardado el 01/12/2026. Cada archivo tiene origen, uso y hash en `manifest.json`.

## Qué hay y para qué sirve

| Archivo | Estado | Para qué |
|---|---|---|
| `fondo/tarjeta-papel-pinza.webp` | **En uso** | Fondo de las tres tarjetas. 1440×1078, con transparencia. Copia idéntica en `ui-lab/public/media/v6/tarjeta-papel-pinza.webp`, que es la que carga el sitio. |
| `originales/tarjeta-papel-pinza-franja-verde-3312.png` | Fuente | Original en alta (3312×2480) del fondo en uso. Usar para reexportar a otro tamaño o formato. |
| `maqueta/maqueta-tarjetas.html` | Referencia | Maqueta aprobada: dónde van la pestaña, la franja y los textos. Abrir en el navegador. |
| `maqueta/maqueta-tarjetas-escritorio-1280.jpg` | Referencia | Captura de la maqueta a 1280 px, para comparar el resultado. |
| `generacion-elevenlabs/` | Antecedente | Flujo de ElevenLabs Flows, prompts, referencias de composición y captura del lienzo. Sirve para generar otra variante, por ejemplo la ficha de identidad. |

El original pesa 7,6 MB y está fuera de git (`.gitignore`); solo existe en esta carpeta local.

Descartados y borrados el 01/12/2026 (enviados a la Papelera): la variante con la pestaña ocre pintada en la imagen,
que no servía para los tres colores, y cuatro pruebas de Seedream 5.5 con sombras magenta, que estaban en Descargas.

## Cómo se usa en el código

- Componente: `ui-lab/src/versions/mesa/ProfileLetter.tsx`, con `paper`. `Opening.tsx` lo activa solo en el
  home (`finish === 'none'`); `/perfil` y `/apertura` siguen con las tarjetas anteriores.
- Estilos: `ui-lab/src/versions/mesa/profile-letter.css`, bloque «Tarjetas papel con pinza».
- La imagen es **una sola para las tres**. Lo que cambia por tarjeta va en HTML/CSS:
  - pestaña con el título (`h3`) en el color `--tab`: ocre `#7A5F25`, verde `#4A5F40`, terracota `#8A3F2C`;
  - franja superior (`.pc-edge`) del mismo color, encima de la franja verde de la foto, con un hueco para la pinza;
  - texto y enlace (`.pc-copy`) en EN/ES, desde `ui-lab/src/versions/mesa/profile.ts`.
- Medidas sobre la imagen, en % de la caja: hoja x 10,35–90,14 e y 26,62–87,85; pinza x 77–83,75, desde y 9,7.
  Si se cambia la imagen, hay que volver a medir y ajustar `.pc-edge`, `h3` y `.pc-copy`.

## Por qué así

- Se pidió que la pinza **muerda** el papel y se vea real; la pinza dibujada en código parecía falsa.
- Una sola hoja, sin esquina doblada, y los textos fuera de la imagen para que cambiar el idioma, el texto o el color
  no rompa nada.
- En escritorio (≥1080 px) los tres títulos van en una línea y a la misma altura. En móvil, el título puede ocupar
  dos líneas.
