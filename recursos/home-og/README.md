# Miniatura del home (Open Graph · LinkedIn)

Imagen que aparece al compartir `https://portfolio.fil-grama.com/` y en Destacados de LinkedIn.

- `og-home-mesa-v1.html`: fuente editable, lienzo fijo de 1200 × 627 px. Usa los materiales del HOME 06 «Mesa de trabajo»: plancha verde cuadriculada (`mesa.css`, `.v6`), papel crema (`.v6-sheet`), ficha de identidad (`opening.css`) y retrato con clip (`profile-letter.css`). El retrato es `retrato.jpg`, copia idéntica de `media/portrait.jpg` del home, para que la carpeta funcione igual en `main` y en `experiment/ui-lab`. Tiene un encuadre más cerrado que en el home para que la cara se lea a 320 px.
- En la imagen solo aparecen «Enrique Emmanuel Rios Chyrnia» y «Full Stack Developer & Solutions Architect».
- `fuentes/`: Fraunces (variable, eje opsz) e IBM Plex Mono 500, copiadas de `ui-lab/node_modules/@fontsource*` para que la fuente no dependa de la instalación.
- `exportar.sh`: renderiza el HTML con Chrome headless y escribe `og-home-mesa-v1.jpg` (JPEG calidad 88) en `media/` del sitio cuando se corre en `main`, o en `ui-lab/public/media/` cuando se corre en `experiment/ui-lab`. También deja `og-home-mesa-v1-320.png`, la vista a 320 px para revisar legibilidad.
- Publicación: `ui-lab/scripts/publicar-home.sh` copia `ui-lab/public/media/` a `media/` en la raíz del sitio. URL final: `https://portfolio.fil-grama.com/media/og-home-mesa-v1.jpg`, referenciada desde `ui-lab/home.html` (`og:image` y `twitter:image`).
- `assets/og-card.jpg` (1200 × 630) sigue siendo la imagen de las páginas de proyecto. No se reemplazó.

Para cambiar la imagen, crear una `v2` (HTML y JPG con nombre nuevo) en lugar de sobrescribir la `v1`. LinkedIn y otras redes guardan en caché la imagen por URL.
