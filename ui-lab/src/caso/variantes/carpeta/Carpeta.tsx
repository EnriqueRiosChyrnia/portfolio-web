import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { EMAIL, LINKEDIN } from '@/content'
import { useLang } from '@/lib/i18n'
import { CHAMBITO, CLOSE, HERO, MATCH, PANEL, PLAN, SIGNUP, STACK, UI } from '../content'
import { Brand, Decisions, HOME, LangButton, Plan, Points, ReviewQueue, ShipTable, StackList, StateFlow, Stores, useDecision, useTitle } from '../shared'
import './carpeta.css'

// El acabado Miel queda solo en el laboratorio; el build de producción publica Avena.
if (import.meta.env.DEV) void import('./carpeta-miel.css')
const KRAFT = import.meta.env.DEV && new URLSearchParams(window.location.search).get('carton') === 'miel' ? 'miel' : 'avena'

/* Variante 1 · Carpeta archivada.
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

export default function Carpeta() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  useTitle({ en: 'My work at Chambito · Enrique Chyrnia', es: 'Mi trabajo en Chambito · Enrique Chyrnia' })
  const [cur, setCur] = useState<SheetId>(fromHash)
  const dec = useDecision()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const sheetTop = useRef<HTMLDivElement>(null)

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
  const idx = SHEETS.findIndex((s) => s.id === cur)
  const next = SHEETS[(idx + 1) % SHEETS.length]

  return (
    <div className="k-root k-mat cf">
      <header className="cf-bar">
        <a className="cf-label back" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {UI.back[lang]}</a>
        <span className="cf-bar-id" aria-hidden="true">EC · {t({ en: 'Experience file', es: 'Legajo de experiencia' })}</span>
        <LangButton className="cf-label lang" />
      </header>

      <main className="cf-desk">
        <div className="cf-folder" data-kraft={KRAFT}>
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
                  initial={reduce ? false : { opacity: 0, y: 14, rotate: 0.6 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, rotate: -0.6 }}
                  transition={{ duration: reduce ? 0 : 0.28, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  {cur === 'plano' && (
                    <>
                      <SheetHead no="01" title={PLAN.title[lang]} />
                      <div className="cf-lamina">
                        <Plan focus={dec.focus} colors={COLORS} badges />
                        <span className="cf-titleblock" aria-hidden="true">
                          <b>CHAMBITO</b><i>{t({ en: 'Sheet 01 · not to scale', es: 'Lámina 01 · sin escala' })}</i>
                        </span>
                      </div>
                      <p className="cf-hint">{UI.pick[lang]}</p>
                      <Decisions value={dec.sel} onSelect={dec.select} onPreview={dec.setPeek} className="cf-decs" />
                      <div className="cf-slip">
                        <span className="cf-clip" aria-hidden="true" />
                        <strong>{MATCH.title[lang]}</strong>
                        <p>{MATCH.body[lang]}</p>
                      </div>
                    </>
                  )}
                  {cur === 'registro' && (
                    <>
                      <SheetHead no="02" title={SIGNUP.title[lang]} />
                      <p className="cf-lede">{SIGNUP.lede[lang]}</p>
                      <StateFlow receipt />
                      <Points items={SIGNUP.points} className="cf-points" />
                    </>
                  )}
                  {cur === 'panel' && (
                    <>
                      <SheetHead no="03" title={PANEL.title[lang]} />
                      <p className="cf-lede">{PANEL.lede[lang]}</p>
                      <ReviewQueue />
                      <Points items={PANEL.points} className="cf-points" />
                    </>
                  )}
                  {cur === 'tecnologias' && (
                    <>
                      <SheetHead no="04" title={STACK.title[lang]} />
                      <StackList />
                      <div className="cf-ship"><ShipTable /></div>
                      <p className="cf-disc">{CLOSE.disc[lang]}</p>
                    </>
                  )}
                  <div className="cf-next">
                    <button type="button" className="cf-btn" onClick={() => open(next.id, true, true)}>
                      {idx === SHEETS.length - 1 ? t({ en: 'Back to the first sheet', es: 'Volver a la primera hoja' }) : `${t({ en: 'Next sheet', es: 'Hoja siguiente' })}: ${next.tab[lang]}`}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                    <span className="folio" aria-hidden="true">EC · {String(idx + 1).padStart(2, '0')}/{String(SHEETS.length).padStart(2, '0')}</span>
                  </div>
                </motion.section>
              </AnimatePresence>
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
