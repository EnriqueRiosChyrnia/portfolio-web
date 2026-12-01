Integrá en el home de Mesa la opción C («Two sheets side by side»), en la rama de trabajo actual. Usá la versión aprobada como referencia y prepará aparte cuatro propuestas de acabado para revisar antes de elegir una.

## Archivos

- HTML autónomo de referencia: `/Users/enriqueemmanuelrioschyrnia/Downloads/Portafolio - Mesa/mesa-opcion-c.html`.
- Composición y textos de la cabecera: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-revision-2026-11-09/handoff/perfil-integrado-20261130/src/OpeningPreview.tsx`.
- Estilos de la composición: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-revision-2026-11-09/handoff/perfil-integrado-20261130/src/opening.css`. Revisá en particular `.opening--c` y sus reglas desde 1080 px.
- Entrada de la exportación: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-revision-2026-11-09/handoff/perfil-integrado-20261130/componente.html` y `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-revision-2026-11-09/handoff/perfil-integrado-20261130/src/export-entry.tsx`. La integración debe hacerse en los componentes de Mesa del proyecto, no pegando el HTML compilado.
- Código del home: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab/src/versions/mesa/Mesa.tsx`.
- Perfil existente: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab/src/versions/mesa/ProfileLetter.tsx`, `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab/src/versions/mesa/profile.ts` y `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab/src/versions/mesa/profile-letter.css`.
- Retrato: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab/public/media/portrait.jpg`.
- Preferencias del portafolio: `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-revision-2026-11-09/handoff/preferencias-componentes-portfolio.md`.

## Apertura aprobada

Reemplazá la carátula anterior por la apertura C. En escritorio, poné la ficha de identidad a la izquierda y la carta con el retrato, la firma y los dos párrafos a la derecha. Debajo, las tres fichas van en una fila que ocupa el ancho del conjunto. A menos de 1080 px, apilá la ficha de identidad y el perfil. Reutilizá las fuentes, el papel y la cuadrícula verde de Mesa. Conservá el ancla `#perfil`, la navegación y el resto del home. Retirá la fecha, el sello API-FIRST, el párrafo y la fila de especialidades de la portada anterior.

El nombre y el título deben ser idénticos en castellano e inglés:

- Enrique Emmanuel Rios Chyrnia
- Full Stack Developer & Solutions Architect

Mantené el título de sección «Quién soy y cómo trabajo» y su equivalente inglés actual. Este es el contenido aprobado del perfil en castellano. Para inglés, reutilizá las traducciones existentes de `profile.ts`.

1. «Buenas, tengo 25 años y me apasiona la tecnología. Me gusta especialmente el backend y el entorno cloud. También participo en el diseño de soluciones y el relevamiento de requisitos.»
2. «Cuando trabajo en equipo, redacto contratos OpenAPI y especificaciones para repartir las tareas. Soy más eficiente cuando me encargo de módulos completos, aunque me adapto a cómo se organiza el equipo.»
3. **Mi trabajo en Chambito**. «Trabajo en backend y arquitectura de soluciones en AWS.» Enlace «Ver mi experiencia» a `#experiencia`.
4. **Lo que estoy aprendiendo**. «Estoy preparando certificaciones de AWS para respaldar lo que vengo aprendiendo en el trabajo.»
5. **Mi tesis: EmuRV**. «Estoy terminando Ingeniería Informática. Mi tesis es EmuRV, un emulador educativo de RISC-V.» Enlace «Ver el proyecto» al destino existente de EmuRV.

## Cuatro propuestas visuales aparte

Prepará cuatro versiones comparables sobre la misma composición C en una vista aparte. Quiero que la ficha con mi nombre y las tres tarjetas parezcan físicamente sujetas al fondo, como papeles en una pizarra. Buscá y adaptá componentes o recursos de Magic UI y React Bits con el MCP de shadcn que venís usando. Revisá también los assets y componentes que ya tiene Mesa para mantener el estilo.

Explorá cuatro maneras de lograrlo. Podés partir de chinchetas, cinta de papel, imanes y clips, o reemplazar alguna si encontrás un recurso que encaje mejor. Hacé visible el punto de sujeción, con una sombra o un efecto breve y discreto. Aplicá el mismo criterio a la ficha de identidad y a las tres tarjetas. Priorizá que un entrevistador pueda leer cómodamente: texto siempre visible, sin solapamientos, con movimiento reducido y enlaces accesibles con teclado. Confirmá que se vea bien en escritorio y móvil.

Mostrame la C integrada y el comparador con las cuatro alternativas. Guardá el trabajo en un commit local. El acabado final lo elijo después de comparar las variantes.
