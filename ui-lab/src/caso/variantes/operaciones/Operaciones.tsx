import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react'
import { EMAIL, LINKEDIN } from '@/content'
import { useLang } from '@/lib/i18n'
import { CHAMBITO, CLOSE, HERO, MATCH, PANEL, PLAN, SIGNUP, STACK, UI } from '../content'
import { Brand, Decisions, HOME, LangButton, Plan, Points, ReviewQueue, ShipTable, StackList, StateFlow, Stores, useActive, useDecision, useTitle } from '../shared'
import './operaciones.css'

/* Variante 3 · Mesa de operaciones.
   El caso como recorrido por tres situaciones. Superficies oscuras sobre la tabla verde, que reaparece
   en las transiciones entre situaciones. Un riel fijo marca el paso actual y deja saltar a cualquiera. */

const COLORS = { path: '#cfd8c6', a: '#e0a33a', b: '#f2efe2', alt: '#e06a5a', altB: '#e0a33a' }

const STEPS = [
  { id: 'resumen', n: '00', l: { en: 'Overview', es: 'Resumen' } },
  { id: 'conectar', n: '01', l: { en: 'Connecting the apps', es: 'Conectar las apps' } },
  { id: 'revisar', n: '02', l: { en: 'Reviewing a record', es: 'Revisar un registro' } },
  { id: 'vencida', n: '03', l: { en: 'An expired lease', es: 'Reserva vencida' } },
  { id: 'cierre', n: '04', l: { en: 'Stack & contact', es: 'Stack y contacto' } },
]
const IDS = STEPS.map((s) => s.id)

const SITUATIONS = {
  conectar: { q: PLAN.title },
  revisar: { q: { en: 'How a record gets reviewed', es: 'Cómo se revisa un registro' } },
  vencida: { q: { en: 'What happens when a reviewer’s lease runs out', es: 'Qué pasa cuando vence la reserva de un revisor' } },
}

export default function Operaciones() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  useTitle({ en: 'Chambito case · Operations desk', es: 'Caso Chambito · Mesa de operaciones' })
  const dec = useDecision()
  const active = useActive(IDS, '-30% 0px -60% 0px')
  const idx = Math.max(0, IDS.indexOf(active))
  const [qStep, setQStep] = useState(0)

  return (
    <div className="k-root k-mat op">
      <header className="op-bar">
        <a className="op-back" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> <span className="long">{UI.back[lang]}</span><span className="short" aria-hidden="true">{t({ en: 'Portfolio', es: 'Portafolio' })}</span></a>
        <nav className="op-rail" aria-label={UI.sections[lang]}>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.id} className={i < idx ? 'past' : i === idx ? 'now' : ''}>
                <a href={`#${s.id}`} aria-current={i === idx ? 'step' : undefined}>
                  <span className="n">{s.n}</span><span className="l">{s.l[lang]}</span>
                </a>
              </li>
            ))}
          </ol>
          <span className="op-progress" aria-hidden="true">
            <motion.span animate={{ scaleX: (idx + 1) / STEPS.length }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }} />
          </span>
        </nav>
        <LangButton className="op-lang" />
      </header>

      <main className="op-main">
        {/* 00 · Resumen */}
        <section id="resumen" className="op-panel op-hero" aria-labelledby="op-h1">
          <div className="op-hero-main">
            <p className="op-kicker"><span className="dot" aria-hidden="true" /> {HERO.kicker[lang]} · {HERO.company} · {CHAMBITO.dates[lang]}</p>
            <h1 id="op-h1">{CHAMBITO.role[lang]}</h1>
            <p className="op-contrib">{CHAMBITO.contribution[lang]}</p>
          </div>
          <div className="op-hero-app">
            <Brand size={50} />
            <p>{CHAMBITO.product[lang]}</p>
            <Stores />
          </div>
          <ol className="op-preview" aria-label={t({ en: 'Three situations', es: 'Tres situaciones' })}>
            {(['conectar', 'revisar', 'vencida'] as const).map((k, i) => (
              <li key={k}><a href={`#${k}`}><span className="n">0{i + 1}</span>{SITUATIONS[k].q[lang]}</a></li>
            ))}
          </ol>
        </section>

        <Seam />

        {/* 01 · Conectar */}
        <section id="conectar" className="op-panel" aria-labelledby="op-s1">
          <SitHead n="01" id="op-s1" title={SITUATIONS.conectar.q[lang]} />
          <div className="op-split">
            <div className="op-screen"><Plan focus={dec.focus} colors={COLORS} badges /></div>
            <div className="op-side">
              <p className="op-hint">{UI.pick[lang]}</p>
              <Decisions value={dec.sel} onSelect={dec.select} onPreview={dec.setPeek} />
            </div>
          </div>
          <div className="op-note"><strong>{MATCH.title[lang]}</strong><p>{MATCH.body[lang]}</p></div>
        </section>

        <Seam />

        {/* 02 · Revisar */}
        <section id="revisar" className="op-panel" aria-labelledby="op-s2">
          <SitHead n="02" id="op-s2" title={SITUATIONS.revisar.q[lang]} />
          <p className="op-lede">{SIGNUP.lede[lang]}</p>
          <StateFlow />
          <Points items={SIGNUP.points} className="op-points" />
        </section>

        <Seam />

        {/* 03 · Reserva vencida */}
        <section id="vencida" className="op-panel" aria-labelledby="op-s3">
          <SitHead n="03" id="op-s3" title={SITUATIONS.vencida.q[lang]} />
          <p className="op-lede">{PANEL.lede[lang]}</p>
          <div className={`op-queue ${qStep === 3 ? 'alert' : ''}`}>
            <ReviewQueue onStep={setQStep} />
          </div>
          <Points items={PANEL.points} className="op-points" />
        </section>

        <Seam />

        {/* 04 · Stack y contacto */}
        <section id="cierre" className="op-panel" aria-labelledby="op-s4">
          <SitHead n="04" id="op-s4" title={STACK.title[lang]} />
          <StackList />
          <div className="op-ship"><ShipTable /></div>
          <div className="op-contact">
            <p>{CLOSE.contact[lang]}</p>
            <div className="op-actions">
              <a className="op-btn ink" href={`mailto:${EMAIL}`}><Mail size={15} aria-hidden="true" /> {CLOSE.email[lang]}</a>
              <a className="op-btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a className="op-btn" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {UI.back[lang]}</a>
            </div>
            <p className="op-disc">{CLOSE.disc[lang]}</p>
          </div>
        </section>
      </main>
    </div>
  )
}

function SitHead({ n, id, title }: { n: string; id: string; title: string }) {
  const { t } = useLang()
  return (
    <header className="op-sit">
      <span className="op-sit-n" aria-hidden="true">{n}</span>
      <div>
        <span className="op-sit-k">{n === '04' ? t({ en: 'Wrap-up', es: 'Cierre' }) : `${t({ en: 'Situation', es: 'Situación' })} ${n}`}</span>
        <h2 id={id}>{title}</h2>
      </div>
    </header>
  )
}

/** Transición: la tabla verde asoma entre una situación y la siguiente. */
function Seam() {
  return <div className="op-seam" aria-hidden="true"><span /></div>
}
