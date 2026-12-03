import type React from 'react'
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { EMAIL, LINKEDIN } from '@/content'
import { useLang } from '@/lib/i18n'
import { CHAMBITO, CLOSE, HERO, PANEL, PLAN, UI } from '../content'
import { Brand, Decisions, HOME, LangButton, Plan, Points, ReviewQueue, Stores, useDecision, useTitle } from '../shared'
import './carpeta.css'
import './carpeta-pantalla.css'
import './carpeta-acabados.css'
import { RegistroHoja } from './RegistroHoja'
import { IdeaApp } from './IdeaApp'
import { REGISTRO } from './registro'
import { TecnologiasHoja } from './TecnologiasHoja'
import { TECNOLOGIAS } from './tecnologias'

// El acabado Miel queda solo en el laboratorio; el build de producción publica Avena.
if (import.meta.env.DEV) void import('./carpeta-miel.css')
const KRAFT = import.meta.env.DEV && new URLSearchParams(window.location.search).get('carton') === 'miel' ? 'miel' : 'avena'

/* Carpeta «a pantalla»: la versión publicada de la experiencia (experiencia-backend-plataforma.html, aprobada el
   03/12/2026). Carpeta.tsx queda como la versión con scroll para las variantes del laboratorio.
   Igual que Carpeta.tsx, pero en escritorio la página no tiene scroll: la carpeta conserva su diseño y sus
   proporciones y se reduce entera (transform: scale) hasta entrar en la mesa, centrada, con margen arriba y
   abajo. Todas las hojas toman el alto de la más larga (se miden en una copia oculta), así la carpeta no cambia
   de tamaño al pasar de pestaña.

   Variante 1 · Carpeta archivada.
   Una carpeta abierta sobre la tabla verde: la solapa (izquierda) presenta el caso;
   las pestañas del borde son el índice y cada una abre una hoja con un solo cometido. */

const SHEETS = [
  { id: 'plano', tab: { en: 'Blueprint', es: 'Plano' } },
  { id: 'registro', tab: { en: 'Sign-up', es: 'Registro' } },
  { id: 'panel', tab: { en: 'Review queue', es: 'Cola' } },
  { id: 'tecnologias', tab: { en: 'Stack', es: 'Tecnologías' } },
] as const
type SheetId = (typeof SHEETS)[number]['id']

const COLORS = { path: '#3f2d1d', a: '#8f3a20', b: '#3f2d1d', alt: '#8f3a20', altB: '#c9852f' }

function fromHash(): SheetId {
  const h = window.location.hash.slice(1)
  return (SHEETS.find((s) => s.id === h)?.id ?? 'plano') as SheetId
}

export default function CarpetaPantalla() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  useTitle({ en: 'My work at Chambito · Enrique Chyrnia', es: 'Mi trabajo en Chambito · Enrique Chyrnia' })
  const [cur, setCur] = useState<SheetId>(fromHash)
  const dec = useDecision(null) // todas cerradas al cargar
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const sheetTop = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLElement>(null)
  const folder = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLDivElement>(null)
  const [sheetH, setSheetH] = useState<number | undefined>(undefined)
  const [scale, setScale] = useState(1)

  // Alto común de las hojas: el de la más larga. Se mide una vez en una copia oculta de las cuatro hojas y la
  // copia se desmonta enseguida (sus animaciones automáticas no deben seguir corriendo). Se vuelve a medir solo
  // si cambia el idioma o el ancho de la ventana, que es lo único que cambia el alto de las hojas.
  const [probing, setProbing] = useState(true)
  useEffect(() => { setProbing(true) }, [lang])
  useEffect(() => {
    let w = window.innerWidth, t = 0
    const on = () => { if (window.innerWidth === w) return; w = window.innerWidth; clearTimeout(t); t = window.setTimeout(() => setProbing(true), 200) }
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('resize', on); clearTimeout(t) }
  }, [])
  useLayoutEffect(() => {
    if (!probing) return
    let alive = true
    const measure = () => {
      const el = probe.current
      if (!alive || !el) return
      setSheetH(Math.max(...Array.from(el.children).map((c) => (c as HTMLElement).offsetHeight)))
      setProbing(false)
    }
    // Con las fuentes cargadas: el alto depende de cómo corta cada línea.
    ;(document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(measure))
    return () => { alive = false }
  }, [probing])

  // Escala de la carpeta entera: la mayor que entra en la ventana con las decisiones cerradas (solo en escritorio).
  // La escala se calcula sobre ese alto base y no se vuelve a reducir al abrir una decisión: en ese caso la
  // carpeta crece hacia abajo con el mismo tamaño de letra y la página pasa a tener scroll.
  const [fitH, setFitH] = useState<number | undefined>(undefined)
  const sheetHRef = useRef<number | undefined>(undefined)
  sheetHRef.current = sheetH
  useLayoutEffect(() => {
    const st = stage.current, f = folder.current
    if (!st || !f) return
    const calc = () => {
      const desk = window.matchMedia('(min-width: 1001px) and (min-height: 560px)').matches
      if (!desk) { setScale(1); setFitH(undefined); return }
      const cs = getComputedStyle(st)
      const bar = st.previousElementSibling as HTMLElement | null
      const H = window.innerHeight - (bar?.offsetHeight ?? 0) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
      const W = st.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const sheet = f.querySelector<HTMLElement>('.cf-stack > .cf-sheet')
      const extra = sheet && sheetHRef.current ? Math.max(0, sheet.offsetHeight - sheetHRef.current) : 0
      const k = Math.min(1, H / (f.offsetHeight - extra), W / f.offsetWidth)
      setScale(k)
      setFitH(Math.floor(f.offsetHeight * k))
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(st)
    ro.observe(f)
    window.addEventListener('resize', calc)
    return () => { ro.disconnect(); window.removeEventListener('resize', calc) }
  }, [sheetH])

  useEffect(() => {
    const on = () => setCur(fromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const open = (id: SheetId, focusTab = false, scroll = false) => {
    setCur(id)
    history.replaceState(null, '', `#${id}`)
    const tab = tabs.current[SHEETS.findIndex((s) => s.id === id)]
    if (focusTab) tab?.focus({ preventScroll: scroll })
    // En móvil la fila de pestañas se desplaza en horizontal: la elegida queda a la vista sin mover la página.
    const row = tab?.parentElement
    if (tab && row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - 18, behavior: reduce ? 'auto' : 'smooth' })
    if (scroll) {
      const top = sheetTop.current
      if (top && top.getBoundingClientRect().top < 64) top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  }
  const onKey = (e: KeyboardEvent) => {
    const i = SHEETS.findIndex((s) => s.id === cur)
    const n = SHEETS.length
    const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1
    if (to < 0) return
    e.preventDefault()
    open(SHEETS[to].id, true)
  }
  const content = (id: SheetId, probe = false): ReactNode => (
    <>
                  {id === 'plano' && (
                    <>
                      <SheetHead no="01" title={PLAN.title[lang]} />
                      <div className="cf-lamina">
                        <Plan focus={probe ? null : dec.focus} colors={COLORS} badges caption={false} />
                      </div>
                      <Decisions value={probe ? null : dec.sel} onSelect={dec.select} onPreview={dec.setPeek} className="cf-decs" />
                      <IdeaApp />
                    </>
                  )}
                  {id === 'registro' && (
                    <>
                      <SheetHead no="02" title={REGISTRO.title[lang]} />
                      <p className="cf-lede">{REGISTRO.lede[lang]}</p>
                      <RegistroHoja />
                    </>
                  )}
                  {id === 'panel' && (
                    <>
                      <SheetHead no="03" title={PANEL.title[lang]} />
                      <p className="cf-lede">{PANEL.lede[lang]}</p>
                      <ReviewQueue />
                      <Points items={PANEL.points} className="cf-points" />
                    </>
                  )}
                  {id === 'tecnologias' && (
                    <>
                      <SheetHead no="04" title={TECNOLOGIAS.title[lang]} />
                      <TecnologiasHoja />
                    </>
                  )}
    </>
  )
  const idx = SHEETS.findIndex((s) => s.id === cur)
  const next = SHEETS[(idx + 1) % SHEETS.length]

  return (
    <div className="k-root k-mat cf pantalla">
      <header className="cf-bar">
        <a className="cf-label back" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {UI.back[lang]}</a>
        <span className="cf-bar-id" aria-hidden="true">EC · {t({ en: 'Experience file', es: 'Legajo de experiencia' })}</span>
        <LangButton className="cf-label lang" />
      </header>

      <main className="cf-desk" ref={stage}>
        <div className="pf-fit" style={{ height: fitH }}>
        <div className="cf-folder" data-kraft={KRAFT} ref={folder} style={{ '--pf-scale': scale } as React.CSSProperties}>
          {/* Solapa: la presentación del caso */}
          <aside className="cf-flap" aria-labelledby="cf-title">
            <span className="cf-flap-tab" aria-hidden="true">Chambito</span>
            <p className="cf-kicker">{HERO.kicker[lang]} · {HERO.company}</p>
            <h1 id="cf-title" className="cf-role">{CHAMBITO.role[lang]}</h1>
            <p className="cf-contrib">{CHAMBITO.contribution[lang]}</p>
            <div className="cf-app">
              <Brand />
              <p>{CHAMBITO.product[lang]}</p>
              <div className="cf-stores"><Stores /></div>
            </div>
            <dl className="cf-facts">
              {HERO.facts.map((f) => <div key={f.k.en}><dt>{f.k[lang]}</dt><dd>{f.v[lang]}</dd></div>)}
            </dl>
            <div className="cf-contact">
              <p>{CLOSE.contact[lang]}</p>
              <div className="cf-actions">
                <a className="cf-btn ink" href={`mailto:${EMAIL}`}><Mail size={15} aria-hidden="true" /> {CLOSE.email[lang]}</a>
                <a className="cf-btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
            </div>
          </aside>

          <div className="cf-spine" aria-hidden="true"><span className="holes" /></div>

          {/* Hojas con pestañas */}
          <div className="cf-papers" ref={sheetTop}>
            <div className="cf-tabs" role="tablist" aria-label={UI.sections[lang]} onKeyDown={onKey}>
              {SHEETS.map((s, i) => (
                <button
                  key={s.id}
                  ref={(el) => { tabs.current[i] = el }}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={cur === s.id}
                  aria-controls={`hoja-${s.id}`}
                  tabIndex={cur === s.id ? 0 : -1}
                  className={`cf-tab t${i}`}
                  onClick={() => open(s.id)}
                >
                  <span className="no">{String(i + 1).padStart(2, '0')}</span> {s.tab[lang]}
                </button>
              ))}
            </div>

            <div className="cf-stack">
              {/* Copia oculta de las cuatro hojas, solo para medir su alto */}
              {/* LayoutGroup propio: sus layoutId (tarjetas de la cola, «ahora») no se cruzan con los de la hoja visible */}
              {probing && (
                <LayoutGroup id="pf-probe">
                  <div className="pf-probe" ref={probe} aria-hidden="true" inert>
                    {SHEETS.map((s) => <div key={s.id} className={`cf-sheet s-${s.id}`}>{content(s.id, true)}<div className="cf-next"><button type="button" className="cf-btn" tabIndex={-1}>·</button></div></div>)}
                  </div>
                </LayoutGroup>
              )}
              <span className="cf-under u1" aria-hidden="true" />
              <span className="cf-under u2" aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.section
                  key={cur}
                  id={`hoja-${cur}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${cur}`}
                  tabIndex={-1}
                  className={`cf-sheet s-${cur}`}
                  style={{ '--pf-sheet-h': sheetH ? `${sheetH}px` : undefined } as React.CSSProperties}
                  initial={reduce ? false : { opacity: 0, y: 14, rotate: 0.6 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  // Salida corta (la entrada conserva su recorrido): la hoja nueva aparece antes sin perder el gesto del papel.
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, rotate: -0.4, transition: { duration: 0.14, ease: [0.4, 0, 1, 1] } }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  {content(cur)}
                  <div className="cf-next">
                    <button type="button" className="cf-btn" onClick={() => open(next.id, true, true)}>
                      {idx === SHEETS.length - 1 ? TECNOLOGIAS.back[lang] : `${t({ en: 'Next sheet', es: 'Hoja siguiente' })}: ${next.tab[lang]}`}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                    <span className="folio" aria-hidden="true">EC · {String(idx + 1).padStart(2, '0')}/{String(SHEETS.length).padStart(2, '0')}</span>
                  </div>
                </motion.section>
              </AnimatePresence>
            </div>
          </div>
        </div>
        </div>
      </main>
    </div>
  )
}

function SheetHead({ no, title }: { no: string; title: string }) {
  return (
    <header className="cf-sheet-head">
      <span className="no">{no}</span>
      <h2>{title}</h2>
    </header>
  )
}
