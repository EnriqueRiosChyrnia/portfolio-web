import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import HalftoneReveal from '@/components/HalftoneReveal'
import DecryptedText from '@/components/DecryptedText'
import Counter from '@/components/Counter'
import Noise from '@/components/Noise'
import { Highlighter } from '@/components/ui/highlighter'
import { ScrollProgress } from '@/components/ui/scroll-progress'
import { HyperText } from '@/components/ui/hyper-text'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, PORTRAIT, type Tone } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import './listado.css'

const LINE = 26
const PRINT_MARGIN = '0px 0px -96px 0px' // la línea de impresión está sobre la impresora

/* ── Una línea (o bloque) que se imprime al cruzar el cabezal ───────────── */
function Printed({ children, className, as = 'div', delay = 0, speed = 1 }: {
  children: ReactNode
  className?: string
  as?: 'div' | 'p' | 'li' | 'h2' | 'section' | 'header'
  delay?: number
  speed?: number
}) {
  const reduce = useReducedMotion()
  const M = motion[as]
  if (reduce) return <M className={className}>{children}</M>
  return (
    <M
      className={className}
      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
      viewport={{ once: true, margin: PRINT_MARGIN }}
      transition={{ duration: 0.55 / speed, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </M>
  )
}

/* ── Numeración de líneas en el margen (como un listado real) ─────────────── */
function Gutter() {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current?.parentElement
    if (!el) return
    const ro = new ResizeObserver(() => setN(Math.ceil(el.offsetHeight / LINE)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="v1-gutter" aria-hidden="true" ref={ref}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i}>{String(i + 1).padStart(4, '0')}</span>
      ))}
    </div>
  )
}

/* ── Sello de goma que golpea el papel al aparecer ────────────────────────── */
function Stamp({ children, tone, tip, className = '' }: { children: string; tone: Tone; tip: string; className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.button
          type="button"
          className={`v1-stamp ${tone} ${className}`}
          initial={{ scale: 2.6, opacity: 0, rotate: -24 }}
          whileInView={{ scale: 1, opacity: 0.9, rotate: -6 }}
          viewport={{ once: true, margin: PRINT_MARGIN }}
          transition={{ type: 'spring', stiffness: 700, damping: 22, mass: 0.9, delay: 0.25 }}
          whileHover={{ rotate: -3, scale: 1.04 }}
        >
          {children}
        </motion.button>
      </TooltipTrigger>
      <TooltipContent className="max-w-60 font-[family-name:var(--font-plex)] text-[11.5px]">{tip}</TooltipContent>
    </Tooltip>
  )
}

const hl = (s: string) => (
  <Highlighter action="highlight" color="rgba(236,204,86,.62)" isView multiline padding={1} animationDuration={700}>
    <b>{s}</b>
  </Highlighter>
)

/* ── La impresora fija abajo: carro, contador de líneas, teclas ───────────── */
function Printer({ sheet, total, onFeed, onTop }: { sheet: number; total: number; onFeed: () => void; onTop: () => void }) {
  const { t } = useLang()
  const { scrollY } = useScroll()
  const [line, setLine] = useState(1)
  // Onda triangular: el cabezal va y vuelve una vez por cada dos líneas de papel (impresión bidireccional)
  const raw = useTransform(scrollY, (y) => {
    const p = (y / LINE) % 2
    return p < 1 ? p : 2 - p
  })
  const pos = useSpring(raw, { stiffness: 260, damping: 28, mass: 0.6 })
  const left = useTransform(pos, (p) => `${4 + p * 92}%`)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const l = Math.floor(y / LINE) + 1
    setLine((prev) => (prev === l ? prev : l))
  })

  return (
    <div className="v1-printer" role="region" aria-label={t({ en: 'Printer control panel', es: 'Panel de la impresora' })}>
      <div className="slot" aria-hidden="true" />
      <div className="body">
        <div className="rail" aria-hidden="true">
          <motion.div className="carriage" style={{ left }} />
        </div>
        <div className="panel">
          <span className="brand">
            <b>EC-132</b> · {t({ en: 'line printer', es: 'impresora de línea' })}
          </span>
          <span className="lcd" aria-live="off">
            <span>
              <span className="led" aria-hidden="true" />
              ONLINE
            </span>
            <span className="flex items-center gap-1.5">
              {t({ en: 'LINE', es: 'LÍNEA' })}
              <Counter value={line} minDigits={5} format={{ useGrouping: false }} fontSize={11} duration={0.25} intro={false} fade={0} textColor="#a8c49a" padding={0} gap={0} tabular />
            </span>
            <span className="sheet">
              {t({ en: 'SHEET', es: 'HOJA' })} {String(sheet).padStart(2, '0')}/{String(total).padStart(2, '0')}
            </span>
          </span>
          <span className="keys">
            <button type="button" className="key" onClick={onTop}>
              {t({ en: 'Top', es: 'Inicio' })}
            </button>
            <button type="button" className="key" onClick={onFeed}>
              {t({ en: 'Form feed ↓', es: 'Avance de hoja ↓' })}
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}

type Fall = { dir: number }
const slipVariants = {
  gone: (f: Fall) => ({
    y: 900,
    x: 120 * f.dir,
    rotate: 26 * f.dir,
    opacity: 0,
    transition: { duration: 1.1, ease: [0.55, 0, 1, 0.45] as const },
  }),
}

function Slip({ copy, onTear }: { copy: number; onTear: (dir: number) => void }) {
  const { t, c } = useLang()
  const controls = useDragControls()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-160, 160], [-9, 9])
  return (
    <motion.div
      className="v1-slip"
      drag
      dragListener={false}
      dragControls={controls}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      dragElastic={{ top: 0.04, bottom: 0.85, left: 0.25, right: 0.25 }}
      style={{ x, y, rotate }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 90 || info.velocity.y > 650) onTear(Math.sign(info.velocity.x || info.offset.x || 1))
      }}
      variants={slipVariants}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.9, ease: 'linear', delay: 0.35 } }}
      exit="gone"
    >
      <div className="perf" onPointerDown={(e) => controls.start(e)} aria-hidden="true">
        ✂ {t({ en: 'tear here — drag down', es: 'arrancar aquí — tirá hacia abajo' })}
      </div>
      <span className="k">{t({ en: 'Contact slip', es: 'Talón de contacto' })} · {t({ en: 'copy', es: 'copia' })} {String(copy).padStart(3, '0')}</span>
      <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <span className="k">LinkedIn</span>
      <a className="mail" style={{ fontSize: 15 }} href={LINKEDIN} target="_blank" rel="noopener">
        {LINKEDIN_LABEL}
      </a>
      <div className="row">
        <span>{c.contact.row}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </motion.div>
  )
}

/* ── Talón de contacto: se arranca por la perforación y se reimprime ─────── */
function TearSlip() {
  const { t } = useLang()
  const [copy, setCopy] = useState(1)
  const [fall, setFall] = useState<Fall>({ dir: 1 })
  const tear = (dir = 1) => {
    setFall({ dir })
    setCopy((n) => n + 1)
  }
  return (
    <div className="v1-slipzone">
      <AnimatePresence initial={false} custom={fall}>
        <Slip key={copy} copy={copy} onTear={tear} />
      </AnimatePresence>
      <button type="button" className="v1-tearbtn absolute -bottom-12 left-1/2 -translate-x-1/2" onClick={() => tear(1)}>
        {t({ en: 'Tear off a copy', es: 'Arrancar una copia' })}
      </button>
    </div>
  )
}

/* ── Página ───────────────────────────────────────────────────────────────── */
export default function Listado() {
  const { c, t } = useLang()
    const sections = useRef<(HTMLElement | null)[]>([])
  const [sheet, setSheet] = useState(1)
  const total = 6
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setSheet(Number((e.target as HTMLElement).dataset.sheet))
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    sections.current.forEach((s) => s && io.observe(s))
    return () => io.disconnect()
  }, [])

  const feed = () => {
    const next = sections.current.find((s) => s && s.getBoundingClientRect().top > 60)
    ;(next ?? sections.current[sections.current.length - 1])?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const reg = (i: number) => (el: HTMLElement | null) => {
    sections.current[i] = el
  }
  const pgh = (n: number, label: string) => (
    <Printed className="v1-pgh">
      <span><b>PORTFOLIO.PRT</b></span>
      <span>{t({ en: 'SHEET', es: 'HOJA' })} {String(n).padStart(2, '0')}/{String(total).padStart(2, '0')} · {label}</span>
      <span>GREENBAR · 132 COL</span>
    </Printed>
  )
  const title = (n: number, text: string) => (
    <Printed as="h2" className="v1-title" speed={1.4}>
      <span className="n">{String(n).padStart(2, '0')}</span>
      <span className="t">{text}</span>
    </Printed>
  )
  const toneTip: Record<Tone, string> = {
    green: t({ en: 'Status as declared on the project page.', es: 'Estado tal como lo declara la página del proyecto.' }),
    amber: t({ en: 'Status as declared on the project page: still in development.', es: 'Estado tal como lo declara la página del proyecto: todavía en desarrollo.' }),
    red: '',
  }

  return (
    <div className="v1">
      <ScrollProgress className="h-[3px] from-[#b4402c] via-[#b4402c] to-[#b4402c]" />
      <div className="v1-feed">
        <div className="v1-strip l" aria-hidden="true" />
        <div className="v1-strip r" aria-hidden="true" />
        <div className="v1-grain" aria-hidden="true">
          <Noise fps={0} opacity={0.07} blendMode="multiply" size={1.2} contrast={0.5} />
        </div>
        <div className="v1-sheet">
          <Gutter />

          {/* HOJA 01 · CARÁTULA */}
          <header ref={reg(0)} data-sheet={1} className="relative z-[2] pt-[26px]">
            <Printed className="v1-jobhead" speed={1.6}>
              <span><b>JOB</b>{c.hero.job}</span>
              <span><b>USER</b>E.CHYRNIA</span>
              <span><b>{c.hero.area}</b>BACKEND · APIS · CLOUD</span>
              <span><b>{c.hero.date}</b>{today}</span>
            </Printed>
            <div className="v1-hero">
              <div>
                <h1 className="v1-name" aria-label="Enrique Chyrnia">
                  <Printed className="row" speed={0.7} delay={0.15}>Enrique</Printed>
                  <Printed className="row" speed={0.7} delay={0.6}>Chyrnia</Printed>
                </h1>
                <p className="v1-role">
                  <DecryptedText
                    text={c.hero.role}
                    animateOn="view"
                    sequential
                    speed={22}
                    revealDirection="start"
                    characters="░▒▓█#*+=-:."
                    encryptedClassName="opacity-60"
                  />
                </p>
                <Printed as="p" className="v1-lead" delay={0.3}>
                  <Rich text={c.hero.lead} hl={hl} />
                </Printed>
                <ul className="v1-facts">
                  {c.hero.facts.map((f, i) => (
                    <Printed as="li" key={f.k} delay={0.15 * i} speed={1.3}>
                      <b>{f.k}</b>
                      <span className="dots" aria-hidden="true" />
                      <span className="v">{f.v}</span>
                    </Printed>
                  ))}
                </ul>
              </div>
              <Printed className="v1-photo" delay={0.2} speed={0.45}>
                <figure className="m-0">
                  <div className="frame" role="img" aria-label={c.hero.photoAlt}>
                    <HalftoneReveal
                      src={PORTRAIT}
                      cellSize={5}
                      angle={45}
                      shape="dot"
                      inkColor="#22261d"
                      paperColor="#f4f0de"
                      contrast={1.1}
                      brightness={0.16}
                      revealRadius={120}
                      softness={0.7}
                      roughness={0.25}
                    />
                  </div>
                  <figcaption>
                    <b>FIG. 01 · {c.hero.photoCaption}</b>
                    <span>{t({ en: 'halftone · hover to develop', es: 'trama · pasá el cursor para revelar' })}</span>
                  </figcaption>
                </figure>
              </Printed>
            </div>
          </header>

          <div className="v1-tear" aria-hidden="true" />

          {/* HOJA 02 · PERFIL */}
          <section ref={reg(1)} data-sheet={2} id="perfil" aria-labelledby="v1-perfil" className="relative z-[2]">
            {pgh(2, c.profile.sheet)}
            <span id="v1-perfil" className="sr-only">{c.profile.title}</span>
            {title(1, c.profile.title)}
            <div className="v1-two">
              <div>
                <Printed as="p" className="lede"><Rich text={c.profile.lede} /></Printed>
                {c.profile.notes.map((n, i) => (
                  <Printed as="p" className="note" key={i} delay={0.1 * i}>
                    <Rich text={n} hl={hl} />
                  </Printed>
                ))}
              </div>
              <div>
                {c.profile.boxes.map((b, i) => (
                  <Printed className="v1-box" key={b.t} delay={0.12 * i}>
                    <b><span className="chk">[x]</span>{b.t}</b>
                    <span>{b.d}</span>
                  </Printed>
                ))}
              </div>
            </div>
          </section>

          <div className="v1-tear" aria-hidden="true" />

          {/* HOJA 03 · STACK */}
          <section ref={reg(2)} data-sheet={3} id="stack" className="relative z-[2]">
            {pgh(3, c.stack.sheet)}
            {title(2, c.stack.title)}
            <table className="v1-table">
              <thead>
                <PrintedRow>
                  <th scope="col">{t({ en: 'Area', es: 'Área' })}</th>
                  <th scope="col">{t({ en: 'Tools', es: 'Herramientas' })}</th>
                </PrintedRow>
              </thead>
              <tbody>
                {c.stack.groups.map((g) => (
                  <PrintedRow key={g.h}>
                    <td>{g.h}</td>
                    <td>
                      {g.items.map((it) => (
                        <span className="pill" key={it}>{it}</span>
                      ))}
                    </td>
                  </PrintedRow>
                ))}
              </tbody>
            </table>
            <Printed as="p" className="note"><Rich text={c.stack.note} /></Printed>
          </section>

          <div className="v1-tear" aria-hidden="true" />

          {/* HOJA 04 · EXPERIENCIA */}
          <section ref={reg(3)} data-sheet={4} id="experiencia" className="v1-log relative z-[2]">
            {pgh(4, c.experience.sheet)}
            {title(3, c.experience.title)}
            <Printed className="head" speed={1.2}>
              <span className="co">{c.experience.company}</span>
              <span className="dots" aria-hidden="true" />
              <span className="st">[ <i>●</i> {t({ en: 'ACTIVE', es: 'ACTIVO' })} ]</span>
            </Printed>
            <Printed className="flex flex-wrap gap-x-6 text-[12.5px] tracking-[0.12em] uppercase" delay={0.1}>
              <span>{c.experience.role}</span>
              <span className="text-[var(--faint)]">{c.experience.dates}</span>
            </Printed>
            <Printed as="p" className="note"><Rich text={c.experience.note} /></Printed>
            <ul className="v1-tags">
              {c.experience.tags.map((tg, i) => (
                <Printed as="li" key={tg} delay={0.1 * i}>{tg}</Printed>
              ))}
            </ul>
            <Printed as="p" className="v1-disc">{c.experience.disclaimer}</Printed>
            <Printed>
              <a className="v1-cta" href={c.experience.href}>{c.experience.cta}</a>
            </Printed>
          </section>

          <div className="v1-tear" aria-hidden="true" />

          {/* HOJA 05 · PROYECTOS */}
          <section ref={reg(4)} data-sheet={5} id="proyectos" className="relative z-[2]">
            {pgh(5, c.projects.sheet)}
            {title(4, c.projects.title)}
            {c.projects.items.map((p) => (
              <article className="v1-proj" key={p.id} aria-label={p.name}>
                <div>
                  <Printed className="flex flex-wrap items-center justify-between gap-3">
                    <HyperText
                      as="h3"
                      className="pname v1-hyper py-0"
                      startOnView
                      duration={900}
                      characterSet={'ABCDEFGHIJKLMNOPQRSTUVWXYZ#*+=-'.split('')}
                    >
                      {p.name}
                    </HyperText>
                    <Stamp tone={p.tone} tip={toneTip[p.tone]}>{p.stamp}</Stamp>
                  </Printed>
                  <Printed className="prole">{p.role}</Printed>
                  <Printed as="p" className="note"><Rich text={p.note} hl={hl} /></Printed>
                  {p.figures.length > 0 && (
                    <Printed className="v1-figs">
                      {p.figures.map((f) => (
                        <div key={f.label}>
                          <b>{f.value}</b>
                          <span>{f.label}</span>
                        </div>
                      ))}
                    </Printed>
                  )}
                  <Printed as="p" className="mt-[26px] mb-0 text-[12px] text-[var(--faint)]">
                    {p.tags.map((tg) => `[ ${tg} ]`).join('  ')}
                  </Printed>
                  <Printed>
                    <a className="v1-cta" href={p.href}>{c.projects.cta}</a>
                  </Printed>
                </div>
                <Printed speed={0.5}>
                  <figure className="v1-shot" tabIndex={0}>
                    <img src={p.shot} alt={p.shotAlt} loading="lazy" />
                    <figcaption>FIG. {p.name.toUpperCase()}</figcaption>
                  </figure>
                </Printed>
              </article>
            ))}
          </section>

          <div className="v1-tear" aria-hidden="true" />

          {/* HOJA 06 · FIN DEL TRABAJO */}
          <footer ref={reg(5)} data-sheet={6} id="contacto" className="v1-eoj relative z-[2] pb-[78px]">
            <Printed className="stars">*** *** *** END OF JOB *** *** ***</Printed>
            <Printed as="h2" speed={0.8}>{c.contact.title}</Printed>
            <Printed as="p">{c.contact.p}</Printed>
            <TearSlip />
          </footer>
        </div>
      </div>
      <Printer
        sheet={sheet}
        total={total}
        onFeed={feed}
        onTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  )
}

function PrintedRow({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <tr>{children}</tr>
  return (
    <motion.tr
      initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
      viewport={{ once: true, margin: PRINT_MARGIN }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.tr>
  )
}
