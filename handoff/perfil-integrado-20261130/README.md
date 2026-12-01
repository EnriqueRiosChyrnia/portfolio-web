# Prueba de portada y perfil integrados

Vista local: http://127.0.0.1:5187/.

Una sola hoja incorpora una cabecera nueva y el componente de perfil aprobado. No modifica el home servido en 5180 ni la rama `experiment/ui-lab`.

## Qué se conserva

`src/ProfileLetter.tsx`, `src/profile-letter.css` y `src/profile.ts` se copiaron del componente actual del home y se comprobaron idénticos por contenido. Conservan retrato, dimensiones de la foto, firma, textos, tipografías del perfil, fichas con pestañas de color, reacciones e interacciones. No se sustituyó el perfil por una captura ni por una nueva interpretación estática.

Las dependencias `TiltedCard`, `BlurText`, el contexto de idioma, el contenido general, las fuentes, los recursos públicos y los estilos base se leen del laboratorio existente. La prueba depende de ese proyecto local; no es un paquete autónomo ni una versión publicada.

## Qué se agrega

`src/IntegratedProfile.tsx` monta una cabecera de una columna con el nombre completo y la línea «Desarrollador Full Stack · Arquitectura de soluciones en AWS». La redacción describe responsabilidades, y los enlaces de la cabecera anterior se retiraron para que la presentación se lea como parte de la misma hoja. Después monta `ProfileLetter` sin cambiar su contenido. La cabecera se separa con una regla discreta, no con otra hoja ni un salto de sección completo. El título «Quién soy y cómo trabajo» se conserva para tecnologías de asistencia sin introducir otro título visible que repita la presentación.

La hoja comparte el ancho de las hojas inferiores: 1100 px en la comprobación de escritorio. La cabecera se apila en móvil. No se agrega un sello, fecha, estadísticas, retrato duplicado ni un bloque de tecnología adicional.

## Ejecución local

La carpeta usa las dependencias ya instaladas del proyecto `/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab`, mediante un enlace local `node_modules` que no se versiona. Ejecutar `npm run dev` desde esta carpeta. El servidor de prueba usa 5187. No se instalaron paquetes.

La configuración y la directiva de búsqueda de clases en `src/theme.css` apuntan a esa ubicación. Si se mueve el laboratorio hay que ajustar ambas referencias y recrear el enlace de dependencias. `npm run build` comprobó la compilación; su salida `dist` no se versiona.

El enlace a Experiencia apunta al home local. EmuRV conserva el destino publicado configurado en el contenido del laboratorio. No copiar rutas locales al integrar una versión de producción.

## Revisiones realizadas

1. Conservación del perfil: comparación de las tres fuentes copiadas contra las del home; contenido idéntico. Solo se agrega la composición envolvente.
2. Contenido y voz: textos aprobados sin reescritura. La cabecera identifica el perfil profesional. El cuerpo mantiene la voz personal y sus enlaces. Sigue existiendo una referencia breve a backend/cloud en ambos, como consecuencia de conservar el cuerpo solicitado; su valoración editorial final corresponde a la revisión con Enrique.
3. Jerarquía y lectura: nombre de 48 px, presentación de 34 px y texto de colaboración de 15 px en la vista de escritorio medida. Se conservaron IBM Plex Mono, Fraunces y Caveat del home. No se añadieron controles o adornos para llenar espacios.
4. Interacción y adaptación: revisión visual de escritorio y móvil; tres tarjetas presentes, imagen cargada, sin desbordamiento horizontal en las medidas comprobadas. Consola sin errores observados. Se conservan las implementaciones existentes de movimiento y sus mecanismos de movimiento reducido; no se realizó una auditoría exhaustiva de accesibilidad.

La primera renderización expuso que las utilidades de los componentes externos no estaban incluidas en la búsqueda de Tailwind. Se corrigió la configuración local y se volvieron a comprobar foto, ajuste de línea, fuentes y distribución. No se cambió el perfil para resolverlo.

Captura aceptada: `vista-escritorio.jpg`. La revisión visual no demuestra que un entrevistador concreto vaya a percibirlo como humano o leerlo completo. El criterio aplicado fue conservar la voz proporcionada por Enrique y hacer que la composición acompañe la lectura. La siguiente decisión es evaluar esta unión, no publicar ni modificar el home por inferencia.

## Comparador dentro de Mesa

Abrir `http://127.0.0.1:5187/comparador.html`. Usa el home del laboratorio como contexto y sustituye su apertura solo al servir esta prueba. La selección se conserva en el parámetro `vista`.

- A comparte ancho y márgenes entre la portada breve y la carta aprobada.
- B sitúa la identidad sobre la cuadrícula y mantiene la carta como primera hoja.
- C coloca dos hojas lado a lado a partir de 1080 px, con las tres fichas en una fila común. En pantallas más estrechas usa la composición apilada de A.

Las tres vistas usan el componente de perfil del laboratorio, con sus textos, retrato, enlaces y componentes visuales. C cambia su distribución en escritorio. La compilación incluye tanto el comparador como la prueba integrada anterior.

## Dirección elegida

El 1 de diciembre de 2026, Enrique eligió la opción C, «Two sheets side by side», como base para la apertura de Mesa. En escritorio, la ficha de identidad queda al lado de la carta y las tres fichas del perfil van en una fila debajo. En pantallas estrechas se apilan. El encabezado lleva «Enrique Emmanuel Rios Chyrnia» y «Full Stack Developer & Solutions Architect» en ambos idiomas.

Vista de referencia: `http://127.0.0.1:5187/comparador.html?vista=c#top`.
