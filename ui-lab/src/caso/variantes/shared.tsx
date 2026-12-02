import { Fragment, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
import { AnimatePresence, LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react'
import { Building2, ChevronLeft, ChevronRight, KeyRound, Pause, Play, Smartphone, Wrench } from 'lucide-react'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { MEDIA } from '@/content'
import { useLang } from '@/lib/i18n'
import { AppleIcon, GooglePlayIcon } from '@/versions/mesa/StoreIcons'
import { CHAMBITO, DECISIONS, PANEL, PLAN, SHIP, SIGNUP, STACK, UI, type Decision, type NodeId } from './content'

/* Piezas comunes a las tres variantes. Estructura y comportamiento acá; colores y composición en el CSS
   de cada variante (variables --k-*). La versión de referencia (src/caso/) no usa nada de este archivo. */

export const HOME = import.meta.env.DEV ? '/mesa' : './'

export function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

/** Sección visible (para marcar la pestaña / el paso actual). */
export function useActive(ids: string[], margin = '-40% 0px -55% 0px') {
  const [active, setActive] = useState(ids[0] ?? '')
  const key = ids.join(',')
  useEffect(() => {
    const els = key.split(',').map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: margin },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key, margin])
  return active
}

export function useTitle(t: { en: string; es: string }) {
  const { lang } = useLang()
  useEffect(() => { document.title = t[lang] }, [lang, t])
}

/* ── Marca y tiendas ── */
export function Brand({ size = 52 }: { size?: number }) {
  return (
    <div className="k-brand">
      <img className="icon" src={MEDIA + 'v6/chambito-icon.svg'} alt="" width={size} height={size} />
      <img className="word" src={MEDIA + 'v6/chambito-logotipo.png'} alt="Chambito" width={140} height={20} />
    </div>
  )
}

export function Stores() {
  const { t } = useLang()
  const items = [
    { href: CHAMBITO.stores.appStore, icon: <AppleIcon size={20} />, small: t({ en: 'Download on the', es: 'Descargar en' }), name: 'App Store', aria: t({ en: 'Chambito on the App Store', es: 'Chambito en App Store' }) },
    { href: CHAMBITO.stores.googlePlay, icon: <GooglePlayIcon size={19} />, small: t({ en: 'Get it on', es: 'Disponible en' }), name: 'Google Play', aria: t({ en: 'Chambito on Google Play', es: 'Chambito en Google Play' }) },
  ]
  return (
    <div className="k-stores">
      {items.map((s) => (
        <a key={s.name} className="k-store" href={s.href} target="_blank" rel="noopener" aria-label={s.aria}>
          {s.icon}
          <span><small>{s.small}</small>{s.name}</span>
        </a>
      ))}
    </div>
  )
}

export function LangButton({ className = '' }: { className?: string }) {
  const { lang, toggle } = useLang()
  return (
    <button type="button" className={`k-lang ${className}`} onClick={toggle} aria-label={UI.langAria[lang]}>
      {lang === 'en' ? 'ES' : 'EN'}
    </button>
  )
}

/* ── Plano de arquitectura ── */
const ICON: Partial<Record<NodeId, ReactNode>> = {
  client: <Smartphone size={14} />,
  provider: <Smartphone size={14} />,
  staff: <Building2 size={14} />,
  secrets: <KeyRound size={14} />,
}

export type BeamColors = { path: string; a: string; b: string; alt: string; altB: string }

/**
 * Plano: apps → puerta → servicios (y segunda región) → datos. `focus` resalta los nodos de una decisión.
 * `badges` numera el nodo ancla de cada decisión. `after` inserta contenido debajo de un nodo
 * (el cuaderno lo usa en móvil para dejar cada nota junto a lo que explica).
 */
export function Plan({
  focus, colors, badges = false, after, onBadge, caption = true,
}: {
  focus: string | null
  colors: BeamColors
  badges?: boolean
  after?: Partial<Record<NodeId, ReactNode>>
  onBadge?: (id: string) => void
  /** Pie con «Infraestructura escrita en Terraform» y «Diagrama redibujado…». La carpeta no lo usa. */
  caption?: boolean
}) {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const refs = {
    client: useRef<HTMLDivElement>(null), provider: useRef<HTMLDivElement>(null), staff: useRef<HTMLDivElement>(null),
    gateway: useRef<HTMLDivElement>(null), services: useRef<HTMLDivElement>(null), region: useRef<HTMLDivElement>(null),
    rds: useRef<HTMLDivElement>(null), s3: useRef<HTMLDivElement>(null), secrets: useRef<HTMLDivElement>(null),
  } satisfies Record<NodeId, RefObject<HTMLDivElement | null>>
  const dec = focus ? DECISIONS.find((d) => d.id === focus) : undefined
  const on = (id: NodeId) => !dec || dec.nodes.includes(id)

  const node = (id: NodeId, extra = '') => {
    const n = PLAN.nodes[id]
    const d = DECISIONS.findIndex((x) => x.anchor === id)
    return (
      <Fragment key={id}>
        <div ref={refs[id]} className={`k-node ${id} ${extra} ${on(id) ? '' : 'dim'} ${dec && on(id) ? 'lit' : ''}`}>
          {badges && d >= 0 && (
            onBadge ? (
              <button type="button" className={`k-badge ${focus === DECISIONS[d].id ? 'on' : ''}`} onClick={() => onBadge(DECISIONS[d].id)} aria-label={`${d + 1}. ${DECISIONS[d].title[lang]}`}>{d + 1}</button>
            ) : (
              <span className={`k-badge ${focus === DECISIONS[d].id ? 'on' : ''}`} aria-hidden="true">{d + 1}</span>
            )
          )}
          {ICON[id] && <span className="k-ic" aria-hidden="true">{ICON[id]}</span>}
          <span className="k-nt">{n.t[lang]}</span>
          {id === 'services' && (
            <span className="k-tiles" aria-hidden="true">
              {/* Sin cantidad: unas llaves y «…» indican un rol de IAM por servicio */}
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i} className={`tile ${i === 3 ? 'doc' : ''}`}><KeyRound size={10} className={focus === 'iam' ? 'key on' : 'key'} /></span>
              ))}
              <span className="tile more">…</span>
            </span>
          )}
          {n.s && <span className="k-ns">{n.s[lang]}</span>}
        </div>
        {after?.[id]}
      </Fragment>
    )
  }

  const beam = (from: NodeId, to: NodeId, o: { delay: number; curvature?: number; alt?: boolean }) => {
    const lit = !dec || (dec.nodes.includes(from) && dec.nodes.includes(to))
    const still = reduce || !lit
    return (
      <AnimatedBeam
        key={from + to}
        containerRef={box}
        fromRef={refs[from]}
        toRef={refs[to]}
        curvature={o.curvature ?? 0}
        delay={o.delay}
        duration={4.5}
        pathColor={o.alt ? colors.alt : colors.path}
        pathWidth={1.6}
        pathOpacity={lit ? 0.5 : 0.12}
        gradientStartColor={still ? 'transparent' : o.alt ? colors.alt : colors.a}
        gradientStopColor={still ? 'transparent' : o.alt ? colors.altB : colors.b}
      />
    )
  }

  return (
    <figure className="k-plan">
      <div className="k-plan-box" ref={box}>
        <p className="sr-only">{PLAN.aria[lang]}</p>
        <div className="k-col apps">{node('client')}{node('provider')}{node('staff')}</div>
        <div className="k-col mid">{node('gateway')}</div>
        <div className="k-col svc">{node('services')}{node('region')}</div>
        <div className="k-col data">{node('rds')}{node('s3')}{node('secrets')}</div>
        {beam('client', 'gateway', { delay: 0, curvature: 18 })}
        {beam('provider', 'gateway', { delay: 0.4 })}
        {beam('staff', 'gateway', { delay: 0.8, curvature: -18 })}
        {beam('gateway', 'services', { delay: 1.2 })}
        {beam('services', 'rds', { delay: 1.8, curvature: 14 })}
        {beam('services', 's3', { delay: 2.1 })}
        {beam('secrets', 'services', { delay: 2.4, curvature: -14 })}
        {beam('services', 'region', { delay: 2.8, alt: true })}
      </div>
      {caption && (
        <figcaption className="k-plan-cap">
          <span><Wrench size={12} aria-hidden="true" /> {PLAN.tf[lang]}</span>
          <span>{UI.simplified[lang]}</span>
        </figcaption>
      )}
    </figure>
  )
}

/* ── Decisiones: título visible, explicación breve al elegir, detalle a pedido ── */
export function DecisionItem({ d, i, on, onSelect, onPreview }: { d: Decision; i: number; on: boolean; onSelect: (id: string) => void; onPreview?: (id: string | null) => void }) {
  const { lang } = useLang()
  const pid = useId()
  return (
    <div className={`k-dec ${on ? 'on' : ''}`} onMouseEnter={() => onPreview?.(d.id)} onMouseLeave={() => onPreview?.(null)}>
      <button type="button" className="k-dec-btn" aria-expanded={on} aria-controls={pid} onClick={() => onSelect(d.id)}>
        <span className="n">{i + 1}</span>
        <span className="t">{d.title[lang]}</span>
      </button>
      <div id={pid} className="k-dec-body" hidden={!on}>
        <p className="brief">{d.brief[lang]}</p>
        <details className="k-more">
          <summary>{UI.more[lang]}</summary>
          <p>{d.detail[lang]}</p>
        </details>
      </div>
    </div>
  )
}

export function Decisions({ value, onSelect, onPreview, className = '' }: { value: string | null; onSelect: (id: string) => void; onPreview?: (id: string | null) => void; className?: string }) {
  return (
    <div className={`k-decs ${className}`}>
      {DECISIONS.map((d, i) => <DecisionItem key={d.id} d={d} i={i} on={value === d.id} onSelect={onSelect} onPreview={onPreview} />)}
    </div>
  )
}

/** Estado de selección + vista previa al pasar el cursor. */
export function useDecision(initial: string | null = DECISIONS[0].id) {
  const [sel, setSel] = useState<string | null>(initial)
  const [peek, setPeek] = useState<string | null>(null)
  const select = (id: string) => setSel((s) => (s === id ? null : id))
  return { sel, focus: peek ?? sel, select, setPeek }
}

/* ── Registro: estados + historial ilustrativo ── */
type S = keyof typeof SIGNUP.states
type A = keyof typeof SIGNUP.actors
const RUN: { from: S; to: S; by: A; at: string }[] = [
  { from: 'draft', to: 'submitted', by: 'provider', at: '09:12' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '09:12' },
  { from: 'verifying', to: 'back', by: 'staff', at: '11:40' },
  { from: 'back', to: 'draft', by: 'provider', at: '18:03' },
  { from: 'draft', to: 'submitted', by: 'provider', at: '18:05' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '18:05' },
  { from: 'verifying', to: 'approved', by: 'staff', at: '10:21' },
]
const MAIN: S[] = ['draft', 'submitted', 'verifying', 'approved']

export function StateFlow({ receipt = false }: { receipt?: boolean }) {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [n, setN] = useState(reduce ? RUN.length : 0)
  useEffect(() => {
    if (reduce || !inView) return
    const id = window.setTimeout(() => setN((v) => (v >= RUN.length ? 0 : v + 1)), n >= RUN.length ? 3200 : n === 0 ? 700 : 1400)
    return () => window.clearTimeout(id)
  }, [n, inView, reduce])
  const cur: S = n === 0 ? 'draft' : RUN[n - 1].to
  const L = SIGNUP.states
  const chip = (s: S, extra = '') => (
    <span className={`k-chip ${extra} ${cur === s ? 'on' : ''}`} aria-current={cur === s ? 'step' : undefined}>
      {cur === s && !reduce && <motion.span layoutId="k-chip-dot" className="k-chip-dot" transition={{ type: 'spring', stiffness: 260, damping: 24 }} />}
      {cur === s && reduce && <span className="k-chip-dot" />}
      {L[s][lang]}
    </span>
  )
  return (
    <div className="k-flow" ref={ref}>
      <div className="k-track">
        <div className="k-row">
          {MAIN.map((s, i) => (
            <Fragment key={s}>{chip(s, s === 'approved' ? 'ok' : '')}{i < MAIN.length - 1 && <span className="k-arrow" aria-hidden="true">→</span>}</Fragment>
          ))}
        </div>
        <div className="k-row back"><span className="k-loop" aria-hidden="true">↺</span>{chip('back', 'back')}</div>
      </div>
      <div className={`k-log ${receipt ? 'receipt' : ''}`}>
        <div className="k-log-head">
          <span className="k-tag">{UI.illustrative[lang]}</span>
          <span className="k-log-title">{SIGNUP.logTitle[lang]}</span>
        </div>
        <ol aria-label={`${SIGNUP.logTitle[lang]} · ${UI.illustrative[lang]}`}>
          <AnimatePresence initial={false}>
            {RUN.slice(0, n).map((r, i) => (
              <motion.li key={i} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                <span className="at">{r.at}</span>
                <span className="mv">{L[r.from][lang]} → <b className={r.to === 'back' ? 'bad' : r.to === 'approved' ? 'good' : ''}>{L[r.to][lang]}</b></span>
                <span className="by">{SIGNUP.actors[r.by][lang]}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        <p className="k-log-cap">{SIGNUP.logCap[lang]}</p>
      </div>
    </div>
  )
}

/* ── Cola de revisión: cinco pasos, avance manual, reproducir/pausar ── */
type Col = 'queue' | 'a' | 'b' | 'done'
const IDS = [1, 2, 3, 4, 5, 6]
const STEPS: Record<number, Col>[] = [
  { 1: 'queue', 2: 'queue', 3: 'queue', 4: 'queue', 5: 'queue', 6: 'queue' },
  { 1: 'a', 2: 'a', 3: 'a', 4: 'b', 5: 'b', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'b', 5: 'b', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'queue', 5: 'queue', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'a', 5: 'a', 6: 'a' },
]
const COLS: Col[] = ['queue', 'a', 'b', 'done']

export function ReviewQueue({ start, onStep }: { start?: number; onStep?: (s: number) => void }) {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  // Con movimiento reducido arranca quieta en el vencimiento, que es el paso que más explica.
  const [step, setStep] = useState(start ?? (reduce ? 3 : 0))
  const [playing, setPlaying] = useState(!reduce)
  useEffect(() => {
    if (!playing || !inView) return
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), step === STEPS.length - 1 ? 3000 : 2400)
    return () => window.clearTimeout(id)
  }, [step, playing, inView])
  useEffect(() => { onStep?.(step) }, [step, onStep])
  const where = STEPS[step]
  const leaseOn = (c: Col) => (c === 'a' && (step === 1 || step === 4)) || (c === 'b' && (step === 1 || step === 2))
  const leaseOut = (c: Col) => c === 'b' && step === 3
  const go = (s: number) => { setPlaying(false); setStep((s + STEPS.length) % STEPS.length) }
  return (
    <div className="k-queue" ref={ref}>
      <div className="k-q-head">
        <span className="k-tag">{UI.illustrative[lang]}</span>
        <ol className="k-q-dots" aria-label={PANEL.stepLabel[lang]}>
          {STEPS.map((_, i) => (
            <li key={i}>
              <button type="button" className={i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined} onClick={() => go(i)} aria-label={`${PANEL.stepLabel[lang]} ${i + 1}: ${PANEL.steps[i][lang]}`}>{i + 1}</button>
            </li>
          ))}
        </ol>
      </div>
      <LayoutGroup>
        <div className="k-board">
          {COLS.map((c) => (
            <div key={c} className={`k-qcol ${c} ${leaseOut(c) ? 'expired' : ''}`}>
              <span className="k-qh">{PANEL.cols[c][lang]}</span>
              {(c === 'a' || c === 'b') && (
                <span className={`k-lease ${leaseOn(c) ? 'on' : ''} ${leaseOut(c) ? 'out' : ''}`}>
                  {leaseOut(c) ? PANEL.expired[lang] : PANEL.lease[lang]}
                  <span className="bar" key={c === 'b' && step === 2 ? 'b-1' : `${c}-${step}`} />
                </span>
              )}
              <div className="k-slot">
                {IDS.filter((i) => where[i] === c).map((i) => (
                  <motion.span key={i} layoutId={`k-q-${i}`} className={`k-card ${c === 'done' ? 'done' : ''} ${step === 3 && (i === 4 || i === 5) ? 'back' : ''}`} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 22 }}>
                    #{String(i).padStart(3, '0')}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </LayoutGroup>
      <div className="k-q-ctrl">
        <p className="k-q-cap" aria-live="polite"><span className="no">{step + 1}/{STEPS.length}</span> {PANEL.steps[step][lang]}</p>
        <div className="k-q-btns">
          <button type="button" onClick={() => go(step - 1)} aria-label={PANEL.prev[lang]}><ChevronLeft size={16} aria-hidden="true" /></button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? PANEL.pause[lang] : PANEL.play[lang]} aria-pressed={!playing}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => go(step + 1)} aria-label={PANEL.next[lang]}><ChevronRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  )
}

/* ── Puntos, inventario y planilla ── */
export function Points({ items, className = '' }: { items: { t: { en: string; es: string }; d: { en: string; es: string } }[]; className?: string }) {
  const { lang } = useLang()
  return (
    <ul className={`k-points ${className}`}>
      {items.map((p, i) => <li key={i}><strong>{p.t[lang]}</strong><span>{p.d[lang]}</span></li>)}
    </ul>
  )
}

export function StackList({ className = '' }: { className?: string }) {
  const { lang } = useLang()
  return (
    <div className={`k-stack ${className}`}>
      {STACK.groups.map((g) => (
        <div key={g.t.en} className="k-stack-g">
          <h3>{g.t[lang]}</h3>
          <p className="use">{g.use[lang]}</p>
          <ul>{g.items.map((it, j) => <li key={j}>{typeof it === 'string' ? it : it[lang]}</li>)}</ul>
        </div>
      ))}
    </div>
  )
}

export function ShipTable() {
  const { lang } = useLang()
  return (
    <details className="k-ship">
      <summary>{SHIP.title[lang]}</summary>
      <p>{SHIP.lede[lang]}</p>
      <table>
        <tbody>
          {SHIP.rows.map(([a, b], i) => <tr key={i}><th scope="row">{a[lang]}</th><td>{b[lang]}</td></tr>)}
        </tbody>
      </table>
    </details>
  )
}
