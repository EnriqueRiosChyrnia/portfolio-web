import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

type L = { en: string; es: string }

export interface VersionMeta {
  id: 'listado' | 'expediente' | 'fichero' | 'plano' | 'plano-crema' | 'mesa'
  path: string
  code: string
  name: L
  tagline: L
  concept: L
  swatches: string[]
  tools: {
    shadcn: string[]
    magicui: string[]
    reactbits: string[]
    motion: string[]
  }
  Component: LazyExoticComponent<ComponentType>
  /** Dónde va el selector del laboratorio cuando la página tiene su propio header fijo */
  switcher?: 'top' | 'bottom'
}

export const VERSIONS: VersionMeta[] = [
  {
    id: 'listado',
    path: '/listado',
    code: '01',
    name: { en: 'Live print job', es: 'Impresión en vivo' },
    tagline: { en: 'The page prints itself as you scroll', es: 'La página se imprime mientras bajás' },
    concept: {
      en: 'A line printer sits at the bottom of the screen. Paper feeds upward out of it, so every line you read was just printed: the carriage runs at your scroll speed, a line counter keeps track of the feed, and the last slip can be torn off along the perforation.',
      es: 'Una impresora de línea fija en el borde inferior. El papel sale de ella hacia arriba, así que cada línea que leés acaba de imprimirse: el carro se mueve al ritmo del scroll, un contador lleva la cuenta de líneas y el último talón se arranca por la perforación.',
    },
    swatches: ['#f4f0de', '#dfe8d4', '#22261d', '#b4402c', '#3b3f35'],
    tools: {
      shadcn: ['Tooltip'],
      magicui: ['Highlighter', 'Scroll Progress', 'Hyper Text'],
      reactbits: ['HalftoneReveal', 'DecryptedText', 'Counter', 'Noise'],
      motion: [
        'useScroll + useVelocity → carro de impresión con resorte',
        'Línea de impresión: reveal por línea al cruzar el cabezal',
        'Sellos de goma con impacto (keyframes + resorte)',
        'Talón arrancable: drag con umbral, caída con gravedad y reimpresión',
      ],
    },
    Component: lazy(() => import('@/versions/listado/Listado')),
  },
  {
    id: 'expediente',
    path: '/expediente',
    code: '02',
    name: { en: 'Dossier on the desk', es: 'Expediente sobre la mesa' },
    tagline: { en: 'Pick things up, stamp them, tear them', es: 'Agarrá, sellá y arrancá objetos reales' },
    concept: {
      en: 'An engineering cutting mat with an open file on top. The photo is clipped to the folder and you can inspect it with a loupe; projects live in physical folders; the stack is a pile of index cards; a rubber stamp leaves marks wherever you press it.',
      es: 'Una plancha de corte de ingeniería con un expediente abierto encima. La foto va sujeta con clip y se inspecciona con lupa; los proyectos viven en carpetas físicas; el stack es una pila de fichas; el sello de goma deja marcas donde lo apoyes.',
    },
    swatches: ['#2e4a3c', '#e9dcbc', '#f6f1e4', '#1f2520', '#a8322a'],
    tools: {
      shadcn: ['Dialog', 'Tooltip', 'Badge'],
      magicui: ['Lens', 'Highlighter', 'Noise Texture'],
      reactbits: ['Folder', 'Stack', 'StickerPeel', 'TearTicket', 'Magnet'],
      motion: [
        'Objetos arrastrables con inercia, rotación según velocidad y elevación (sombra/escala)',
        'Sello de goma: presión, impacto y marcas de tinta persistentes',
        'Entrada del expediente: caída con resorte y apertura de tapa en 3D',
        'Tildes dibujadas con pathLength y post-it que cae con resorte',
      ],
    },
    Component: lazy(() => import('@/versions/expediente/Expediente')),
  },
  {
    id: 'fichero',
    path: '/fichero',
    code: '03',
    name: { en: 'Punched-card deck', es: 'Fichero perforado' },
    tagline: { en: 'Hollerith code, split-flap boards and a card catalog', es: 'Código Hollerith, tableros split-flap y un fichero' },
    concept: {
      en: 'The machine room. The name is a real 80-column card punched in Hollerith code, the photo sits in an aperture card, sections are cards that stack in the hopper as you scroll, the stack lives in a catalog drawer and projects are cards you flip.',
      es: 'La sala de máquinas. El nombre es una tarjeta real de 80 columnas perforada en código Hollerith, la foto va en una tarjeta de apertura, las secciones son tarjetas que se apilan en la tolva al bajar, el stack vive en un cajón de fichero y los proyectos son tarjetas que se dan vuelta.',
    },
    swatches: ['#1c1d1f', '#eedfb9', '#9b3a26', '#2b2c2f', '#d8c79c'],
    tools: {
      shadcn: ['Tabs', 'Tooltip', 'Kbd'],
      magicui: ['Marquee', 'Dot Pattern', 'Number Ticker'],
      reactbits: ['SplitFlapText', 'FlipCard', 'Counter'],
      motion: [
        'Perforación columna por columna (stagger con impacto)',
        'Mazo pegajoso: cada tarjeta se hunde y oscurece al taparla la siguiente',
        'La ficha sube del cajón con resorte al cambiar de separador',
        'Tarjeta de apertura que se inclina hacia el cursor (resortes)',
      ],
    },
    Component: lazy(() => import('@/versions/fichero/Fichero')),
  },
  {
    id: 'plano',
    path: '/plano',
    code: '04',
    name: { en: 'Cyanotype blueprint', es: 'Plano en cianotipo' },
    tagline: { en: 'An engineering drawing, plotted live', es: 'Un plano de ingeniería trazado en vivo' },
    concept: {
      en: 'A technical drawing on cyanotype paper. The sheet unrolls on entry, a pen plotter traces the name, the cursor becomes a drafting crosshair with coordinates, the profile is a part with numbered callouts, the stack is a wired system map and the contact is the drawing’s title block.',
      es: 'Un plano técnico en papel cianotipo. La hoja se desenrolla al entrar, un plotter traza el nombre, el cursor es una cruz de dibujo con coordenadas, el perfil es una pieza con globos numerados, el stack es un mapa de sistema cableado y el contacto es el rótulo del plano.',
    },
    swatches: ['#173a66', '#1f4a80', '#e8eef7', '#9fb6d6', '#f2c14e'],
    tools: {
      shadcn: ['Hover Card', 'Tooltip', 'Kbd', 'Separator'],
      magicui: ['Animated Beam', 'Grid Pattern', 'Text Animate'],
      reactbits: ['Crosshair', 'StrokeText', 'FoldText', 'Noise'],
      motion: [
        'Desenrollado del plano (rodillo + máscara)',
        'Trazado de cotas y marcos con pathLength al entrar en vista',
        'Parallax de la grilla según el puntero',
        'Globos de referencia con resorte',
      ],
    },
    Component: lazy(() => import('@/versions/plano/Plano')),
  },
  {
    id: 'plano-crema',
    path: '/plano-crema',
    code: '05',
    name: { en: 'Aged drafting paper', es: 'Plano en papel envejecido' },
    tagline: { en: 'Proposal 04 on old cream paper', es: 'La propuesta 04 sobre papel crema viejo' },
    concept: {
      en: 'The same engineering drawing as proposal 04, printed on aged drafting paper: warm cream stock with uneven toning and foxing specks, sepia ink, a faint non-repro blue grid, revisions in red pencil and sepia-toned photographs.',
      es: 'El mismo plano de ingeniería de la propuesta 04, impreso en papel de dibujo envejecido: soporte crema con amarilleo irregular y manchas de óxido, tinta sepia, grilla celeste tenue (no reproducible), revisiones en lápiz rojo y fotos viradas al sepia.',
    },
    swatches: ['#eee3c5', '#e4d5b0', '#3a2c1f', '#a8402a', '#3c708a'],
    tools: {
      shadcn: ['Hover Card', 'Tooltip', 'Kbd', 'Separator'],
      magicui: ['Animated Beam', 'Grid Pattern', 'Text Animate'],
      reactbits: ['Crosshair', 'StrokeText', 'FoldText', 'Noise'],
      motion: [
        'Mismas animaciones que la 04 (desenrollado, trazado con pathLength, parallax, globos)',
        'Tema por variables CSS: la mecánica es un solo componente con dos materiales',
      ],
    },
    Component: lazy(() => import('@/versions/plano/PlanoCrema')),
  },
  {
    id: 'mesa',
    path: '/mesa',
    code: '06',
    name: { en: 'The workbench', es: 'Mesa de trabajo' },
    tagline: { en: 'The best pieces of 02 and 04 on one desk, finished for publishing', es: 'Lo mejor de la 02 y la 04 en una sola mesa, terminado para publicar' },
    concept: {
      en: 'The green cutting mat from proposal 02 holds every document, all on the same paper stock: the cover sheet, a letter with three method cards you flip over, a technology map with AWS at the centre wired to six areas, the experience form with Chambito attached, project folders full of real screens (each one opens on its own in a light-table viewer) and the tear-off contact ticket. The Dymo label bar stays pinned while you scroll.',
      es: 'La plancha de corte verde de la 02 sostiene todos los documentos, en el mismo papel: la carátula, una carta con tres fichas de método que se dan vuelta, un mapa de tecnologías con AWS al centro conectado con seis áreas, el formulario de experiencia con Chambito adjunto, carpetas de proyecto con pantallas reales (cada una se abre por separado en una mesa de luz) y el ticket de contacto arrancable. La barra de rótulos Dymo queda fija al bajar.',
    },
    swatches: ['#2e4a3c', '#f7f2e5', '#fbf8ee', '#1f2520', '#a8322a'],
    tools: {
      shadcn: ['Dialog', 'Tooltip', 'Badge', 'Kbd'],
      magicui: ['Grid Pattern', 'Highlighter', 'Noise Texture'],
      reactbits: ['Folder', 'FlipCard', 'TearTicket'],
      motion: [
        'Carátula que entra con resorte; nombre impreso línea por línea (clip-path)',
        'Fichas de método repartidas desde un mazo; glifos trazados con pathLength',
        'Visor de pantallas: deslizar con arrastre e inercia, flechas y teclado',
        'Barra fija con sección activa; hojas que se apoyan en la mesa al entrar en vista',
        'Mapa de tecnologías: conexiones desde AWS con paquetes, realce por puntero o foco y grilla que reacciona al cursor',
      ],
    },
    Component: lazy(() => import('@/versions/mesa/Mesa')),
    switcher: 'bottom',
  },
]
