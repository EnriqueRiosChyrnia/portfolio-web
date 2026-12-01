import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import Crosshair from '@/components/Crosshair'
import StrokeText from '@/components/StrokeText'
import FoldText from '@/components/FoldText'
import Noise from '@/components/Noise'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { GridPattern } from '@/components/ui/grid-pattern'
import { TextAnimate } from '@/components/ui/text-animate'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Separator } from '@/components/ui/separator'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, PORTRAIT } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import './plano.css'

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}

type Variant = 'cian' | 'crema'
/** Colores que necesitan valor real (canvas, gsap, atributos de componentes de terceros) */
const PALETTES: Record<Variant, { line: string; rev: string; strong: string }> = {
  cian: { line: '#e8eef7', rev: '#f2c14e', strong: '#f3f6fb' },
  crema: { line: '#3a2c1f', rev: '#a8402a', strong: '#2a1f15' },
}

/** Línea que se traza (pathLength) al entrar en vista */
function Draw({ d, delay = 0, dash, color = 'var(--line)', w = 1.5, marker }: {
  d: string
  delay?: number
  dash?: string
  color?: string
  w?: number
  marker?: string
}) {
  return (
    <motion.path
      d={d}
      fill="none"
      style={{ stroke: color }}
      strokeWidth={w}
      strokeDasharray={dash}
      markerEnd={marker}
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ pathLength: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.1, delay } }}
    />
  )
}

function Balloon({ n, rev = false, delay = 0, style }: { n: number | string; rev?: boolean; delay?: number; style?: CSSProperties }) {
  return (
    <motion.span
      className={`v4-balloon ${rev ? 'rev' : ''}`}
      style={style}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 520, damping: 14, delay }}
      aria-hidden="true"
    >
      {n}
    </motion.span>
  )
}

/** Desenrollado: un rodillo baja y deja el plano a la vista */
function useUnroll() {
  const reduce = useReducedMotion()
  const [done, setDone] = useState(!!reduce)
  return { reduce, done, setDone }
}

export default function Plano({ variant = 'cian' }: { variant?: Variant }) {
  const { c, t } = useLang()
  const P = PALETTES[variant]
  const fine = useMedia('(pointer: fine)')
  const wide = useMedia('(min-width: 901px)')
  const { reduce, done, setDone } = useUnroll()
  const today = new Date().toISOString().slice(0, 10)

  // Parallax de la grilla
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const gx = useSpring(px, { stiffness: 60, damping: 18 })
  const gy = useSpring(py, { stiffness: 60, damping: 18 })
  useEffect(() => {
    const on = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * -24)
      py.set((e.clientY / window.innerHeight - 0.5) * -24)
    }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [px, py])

  // Mapa de sistema
  const mapRef = useRef<HTMLDivElement>(null)
  const coreRef = useRef<HTMLDivElement>(null)
  const n1 = useRef<HTMLDivElement>(null)
  const n2 = useRef<HTMLDivElement>(null)
  const n3 = useRef<HTMLDivElement>(null)
  const n4 = useRef<HTMLDivElement>(null)
  const n5 = useRef<HTMLDivElement>(null)
  const nodeRefs: RefObject<HTMLDivElement | null>[] = [n1, n2, n3, n4, n5]
  // posiciones en la grilla 3×3: APIs, Datos, Seguridad, Cloud, Frontend
  const place: CSSProperties[] = [
    { gridColumn: 1, gridRow: 1 },
    { gridColumn: 3, gridRow: 1 },
    { gridColumn: 3, gridRow: 2 },
    { gridColumn: 2, gridRow: 3 },
    { gridColumn: 1, gridRow: 2 },
  ]
  const [core, ...rest] = c.stack.groups

  const zonesX = ['1', '2', '3', '4', '5', '6', '7', '8']
  const zonesY = ['A', 'B', 'C', 'D', 'E', 'F']
  const flowLabels = [
    t({ en: 'Requirement', es: 'Requerimiento' }),
    t({ en: 'Contract', es: 'Contrato' }),
    t({ en: 'Code', es: 'Código' }),
    t({ en: 'Deploy', es: 'Deploy' }),
  ]

  return (
    <div className={`v4 ${variant}`}>
      {/* Material y entorno */}
      <motion.div className="v4-grid" aria-hidden="true" style={{ x: gx, y: gy }}>
        <GridPattern width={24} height={24} className="fill-transparent stroke-[var(--g1)]" />
        <GridPattern width={120} height={120} className="fill-transparent stroke-[var(--g2)]" />
      </motion.div>
      <div className="v4-vignette" aria-hidden="true" />
      {variant === 'crema' ? (
        <Noise fixed fps={0} opacity={0.055} blendMode="multiply" size={1.3} contrast={0.35} dust={0.08} zIndex={1} />
      ) : (
        <Noise fixed fps={0} opacity={0.06} blendMode="overlay" size={1.6} contrast={0.5} dust={0.08} zIndex={1} />
      )}
      <div className="v4-frame" aria-hidden="true">
        <div className="zx t">{zonesX.map((z) => <span key={z}>{z}</span>)}</div>
        <div className="zx b">{zonesX.map((z) => <span key={z}>{z}</span>)}</div>
        <div className="zy l">{zonesY.map((z) => <span key={z}>{z}</span>)}</div>
        <div className="zy r">{zonesY.map((z) => <span key={z}>{z}</span>)}</div>
      </div>
      {fine && <Crosshair color={P.line} opacity={0.45} lineStyle="dashed" thickness={1} smoothing={0.25} showCoordinates targetEffect="lock" />}

      {!reduce && !done && (
        <motion.div
          className="v4-roll"
          aria-hidden="true"
          initial={{ top: 0 }}
          animate={{ top: '100vh' }}
          transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
          onAnimationComplete={() => setDone(true)}
        />
      )}

      <motion.div
        className="v4-wrap"
        initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.35, ease: [0.65, 0, 0.35, 1] }}
        style={{ position: 'relative', zIndex: 2 }}
      >
        <header className="v4-head">
          <span>{t({ en: 'Drawing', es: 'Plano' })} <b>EC-{new Date().getFullYear()}-001</b></span>
          <span>REV <b>A</b></span>
          <span>{t({ en: 'Scale', es: 'Escala' })} <b>1:1</b></span>
          <Separator orientation="vertical" className="!h-3 bg-[var(--line-3)]" />
          <span>{today}</span>
          <nav aria-label={t({ en: 'Sections', es: 'Secciones' })}>
            <a href="#perfil">{c.nav.profile}</a>
            <a href="#stack">{c.nav.stack}</a>
            <a href="#experiencia">{c.nav.experience}</a>
            <a href="#proyectos">{c.nav.projects}</a>
            <a href="#contacto">{c.nav.contact}</a>
          </nav>
        </header>

        {/* HERO · disposición general */}
        <section className="v4-hero" aria-label="Enrique Chyrnia">
          <div>
            <h1 className="v4-name">
              <StrokeText
                className="stroke-line"
                text="ENRIQUE"
                fontFamily="IBM Plex Sans Condensed"
                fontWeight={700}
                fontSize={170}
                letterSpacing={2}
                strokeColor={P.line}
                fillColor={P.line}
                strokeWidth={1.6}
                fillMode="none"
                drawDuration={2.1}
                stagger={0.1}
                trigger="mount"
                hoverRedraw
              />
              <StrokeText
                className="stroke-line"
                text="CHYRNIA"
                fontFamily="IBM Plex Sans Condensed"
                fontWeight={700}
                fontSize={170}
                letterSpacing={2}
                strokeColor={P.line}
                fillColor={P.line}
                strokeWidth={1.6}
                fillMode="wipe"
                wipeFrom="left"
                drawDuration={2.1}
                fillDelay={0.4}
                stagger={0.1}
                trigger="mount"
                hoverRedraw
              />
            </h1>
            <div className="v4-dim">
              <svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
                <Draw d="M1 0 V40" delay={1.4} w={1} color="var(--line-2)" />
                <Draw d="M599 0 V40" delay={1.4} w={1} color="var(--line-2)" />
                <motion.path
                  d="M1 20 H599"
                  style={{ stroke: 'var(--line)' }}
                  strokeWidth="1.2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.6, duration: 0.8 }}
                  vectorEffect="non-scaling-stroke"
                />
                <Draw d="M-5 27 L7 13" delay={2.2} w={1.6} />
                <Draw d="M593 27 L605 13" delay={2.2} w={1.6} />
              </svg>
              <TextAnimate as="span" className="lbl" animation="blurInUp" by="character" delay={2.1} duration={0.6} once>
                {c.hero.role}
              </TextAnimate>
            </div>
            <p className="v4-lead"><Rich text={c.hero.lead} /></p>
            <div className="v4-notes">
              <h3>{t({ en: 'GENERAL NOTES:', es: 'NOTAS GENERALES:' })}</h3>
              <ol className="m-0 list-none p-0">
                {c.hero.facts.map((f, i) => (
                  <motion.li key={f.k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 + i * 0.2 }}>
                    <span>{i + 1}.</span>
                    <b>{f.k.toUpperCase()}</b>
                    <span>{f.v}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>

          <figure className="v4-photo m-0">
            <div className="img">
              <img src={PORTRAIT} alt={c.hero.photoAlt} />
            </div>
            {/* Ejes y cotas */}
            <svg className="cl" style={{ inset: '-30px -34px -40px -40px', width: 'calc(100% + 74px)', height: 'calc(100% + 70px)' }} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <Draw d="M53 2 V98" dash="6 2 1 2" w={0.6} color="var(--rev)" delay={1.8} />
              <Draw d="M2 46 H98" dash="6 2 1 2" w={0.6} color="var(--rev)" delay={1.9} />
            </svg>
            <span className="ann" style={{ right: -30, top: '50%', transform: 'rotate(90deg) translateX(-50%)', transformOrigin: 'right top' }}>4 ———— 4</span>
            <span className="ann" style={{ left: '50%', bottom: -30, transform: 'translateX(-50%)' }}>|←— 3 —→|</span>
            <Balloon n={1} rev delay={2.4} style={{ position: 'absolute', left: -46, top: -16 }} />
            <figcaption className="ann" style={{ left: -6, top: -40 }}>
              {t({ en: 'SECTION A-A · ', es: 'CORTE A-A · ' })}{c.hero.photoCaption}
            </figcaption>
          </figure>
        </section>

        {/* 01 · PERFIL */}
        <section id="perfil" className="v4-sec">
          <div className="v4-sechead">
            <span className="dwg">DWG 01</span>
            <h2>{c.profile.title}</h2>
            <span className="scale">{t({ en: 'Detail · not to scale', es: 'Detalle · sin escala' })}</span>
          </div>
          <div className="v4-two">
            <div>
              <p className="v4-lede"><Rich text={c.profile.lede} /></p>
              {c.profile.notes.map((n, i) => (
                <p key={i} className="text-[14px] text-[var(--line-2)]"><Rich text={n} /></p>
              ))}
            </div>
            <div>
              <svg className="v4-flow" viewBox="0 0 600 250" role="img" aria-label={flowLabels.join(' → ')}>
                <defs>
                  <marker id="v4b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                    <path d="M0 0 L10 5 L0 10 Z" style={{ fill: 'var(--line)' }} />
                  </marker>
                </defs>
                {/* corchete ① */}
                <Draw d="M10 30 V18 H590 V30" w={1} color="var(--line-2)" />
                <circle cx="300" cy="18" r="13" style={{ fill: 'var(--blue)', stroke: 'var(--rev)' }} strokeWidth="1.5" />
                <text x="300" y="22.5" textAnchor="middle" fontSize="12" style={{ fill: 'var(--rev)' }}>1</text>
                {flowLabels.map((l, i) => (
                  <g key={l}>
                    <motion.rect
                      x={10 + i * 150}
                      y={48}
                      width={130}
                      height={46}
                      style={{ fill: 'var(--blue)', stroke: i === 1 ? 'var(--rev)' : 'var(--line)' }}
                      strokeWidth={i === 1 ? 2.2 : 1.5}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 * i, type: 'spring', stiffness: 260, damping: 18 }}
                    />
                    <text x={75 + i * 150} y={76} textAnchor="middle" fontSize="12.5" letterSpacing="1.5">{l.toUpperCase()}</text>
                    {i < 3 && <Draw d={`M${142 + i * 150} 71 H${158 + i * 150}`} delay={0.3 + 0.2 * i} marker="url(#v4b)" />}
                    <Draw d={`M${75 + i * 150} 94 V130 L300 170`} dash="4 4" w={1} color="var(--line-3)" delay={0.9 + 0.1 * i} />
                  </g>
                ))}
                <text x="225" y="40" textAnchor="middle" fontSize="10" letterSpacing="1.5" style={{ fill: 'var(--rev)' }}>API-FIRST</text>
                {/* ② sobre código */}
                <circle cx="438" cy="48" r="13" style={{ fill: 'var(--blue)', stroke: 'var(--line)' }} strokeWidth="1.5" />
                <text x="438" y="52.5" textAnchor="middle" fontSize="12">2</text>
                {/* Registro de decisiones */}
                <Draw d="M200 170 H400 V222 H200 Z" delay={1.2} />
                <Draw d="M380 170 L400 190" delay={1.4} w={1} />
                <text x="300" y="194" textAnchor="middle" fontSize="11.5" letterSpacing="1.5">{t({ en: 'DECISIONS', es: 'DECISIONES' })}</text>
                <text x="300" y="211" textAnchor="middle" fontSize="10" letterSpacing="1" style={{ fill: 'var(--line-2)' }}>{t({ en: '+ alternatives · trade-offs', es: '+ alternativas · trade-offs' })}</text>
                <circle cx="420" cy="214" r="13" style={{ fill: 'var(--blue)', stroke: 'var(--line)' }} strokeWidth="1.5" />
                <text x="420" y="218.5" textAnchor="middle" fontSize="12">3</text>
              </svg>
              {c.profile.boxes.map((b, i) => (
                <motion.div
                  className="v4-call"
                  key={b.t}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                >
                  <Balloon n={i + 1} rev={i === 0} delay={0.1 * i} />
                  <div>
                    <b>{b.t}</b>
                    <span>{b.d}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 · STACK como mapa de sistema */}
        <section id="stack" className="v4-sec">
          <div className="v4-sechead">
            <span className="dwg">DWG 02</span>
            <h2>{c.stack.title}</h2>
            <span className="scale">{t({ en: 'System map', es: 'Mapa de sistema' })}</span>
          </div>
          <div className="v4-map" ref={mapRef}>
            <GridPattern width={16} height={16} className="gp fill-transparent stroke-[var(--g3)]" />
            <div className="v4-node core" ref={coreRef} data-tag="CORE" style={wide ? { gridColumn: 2, gridRow: 2 } : undefined}>
              <h3>{core.h}</h3>
              <ul>{core.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </div>
            {rest.map((g, i) => (
              <motion.div
                key={g.h}
                ref={nodeRefs[i]}
                className={`v4-node ${i === 4 ? 'dim' : ''}`}
                data-tag={`N-${String(i + 2).padStart(2, '0')}`}
                style={wide ? place[i] : undefined}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.08 * i }}
              >
                <h3>{g.h}</h3>
                <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </motion.div>
            ))}
            {nodeRefs.map((r, i) => (
              <AnimatedBeam
                key={i}
                containerRef={mapRef}
                fromRef={r}
                toRef={coreRef}
                curvature={i % 2 ? 30 : -30}
                pathColor={P.line}
                pathOpacity={0.28}
                pathWidth={1.5}
                gradientStartColor={P.rev}
                gradientStopColor={P.line}
                duration={4 + i * 0.6}
                delay={i * 0.4}
                reverse={i === 3}
              />
            ))}
          </div>
          <p className="mt-6 max-w-[80ch] text-[13px] text-[var(--line-2)]"><Rich text={c.stack.note} /></p>
        </section>

        {/* 03 · EXPERIENCIA como bloque de revisiones */}
        <section id="experiencia" className="v4-sec">
          <div className="v4-sechead">
            <span className="dwg">DWG 03</span>
            <h2>{c.experience.title}</h2>
            <span className="scale">{t({ en: 'Revision history', es: 'Historial de revisiones' })}</span>
          </div>
          <table className="v4-rev">
            <thead>
              <tr>
                <th scope="col">REV</th>
                <th scope="col">{t({ en: 'Period', es: 'Período' })}</th>
                <th scope="col">{t({ en: 'Description', es: 'Descripción' })}</th>
                <th scope="col">{t({ en: 'By', es: 'Por' })}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="r">A</td>
                <td>{c.experience.dates}</td>
                <td><b>{c.experience.role}</b> — {c.experience.company}</td>
                <td>E.C.</td>
              </tr>
            </tbody>
          </table>
          <div className="v4-two">
            <div>
              <p><Rich text={c.experience.note} /></p>
              <a className="v4-btn" href={c.experience.href}>{c.experience.cta}</a>
            </div>
            <div>
              <h3 className="m-0 mb-2 text-[11px] font-normal tracking-[0.2em] text-[var(--line-2)]">{t({ en: 'SCOPE:', es: 'ALCANCE:' })}</h3>
              <ol className="v4-scope">
                {c.experience.tags.map((tg) => <li key={tg}>{tg}</li>)}
              </ol>
              <motion.div
                className="v4-notebox mt-8"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {c.experience.disclaimer}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 04 · PROYECTOS como detalles A, B, C */}
        <section id="proyectos" className="v4-sec">
          <div className="v4-sechead">
            <span className="dwg">DWG 04</span>
            <h2>{c.projects.title}</h2>
            <span className="scale">{t({ en: 'Details A · B · C', es: 'Detalles A · B · C' })}</span>
          </div>
          <div className="v4-details">
            {c.projects.items.map((p, i) => {
              const letter = 'ABC'[i]
              return (
                <article className="v4-detail" key={p.id} aria-label={p.name}>
                  <div className="viewport" tabIndex={0}>
                    <div className="shot"><img src={p.shot} alt={p.shotAlt} loading="lazy" /></div>
                    <div className="cap">
                      <span>{t({ en: 'Detail', es: 'Detalle' })} {letter}</span>
                      <span>{t({ en: 'Scale 2:1', es: 'Escala 2:1' })}</span>
                    </div>
                    <Balloon n={letter} rev delay={0.2} style={{ position: 'absolute', top: -15, right: -15 }} />
                  </div>
                  <div>
                    <div className="dtitle">
                      <FoldText
                        text={p.name.toUpperCase()}
                        className="dname"
                        fontSize="clamp(40px, 6vw, 72px)"
                        fontWeight={700}
                        color={P.strong}
                        trigger="scroll"
                        foldStyle="paper"
                        hinge="top"
                        stagger={0.05}
                        duration={0.9}
                        style={{ fontFamily: 'var(--font-b612)' }}
                      />
                      <span className={`status ${p.tone}`}>{p.stamp}</span>
                    </div>
                    <div className="drole">{p.role}</div>
                    <p className="mt-4 text-[14px]"><Rich text={p.note} /></p>
                    {p.figures.length > 0 && (
                      <div className="v4-figs">
                        {p.figures.map((f) => (
                          <div key={f.label}><b>{f.value}</b><span>{f.label}</span></div>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      <HoverCard openDelay={120} closeDelay={80}>
                        <HoverCardTrigger asChild>
                          <button type="button" className="v4-spec">{t({ en: 'Spec sheet', es: 'Ficha de materiales' })} ⌄</button>
                        </HoverCardTrigger>
                        <HoverCardContent className="v4-hc w-72 text-[12px]">
                          <p className="m-0 mb-2 text-[10px] tracking-[0.2em] text-[var(--line-2)]">
                            {t({ en: 'BILL OF MATERIALS · DETAIL', es: 'LISTA DE MATERIALES · DETALLE' })} {letter}
                          </p>
                          <ol className="m-0 list-none space-y-1 p-0">
                            {p.tags.map((tg, k) => (
                              <li key={tg} className="flex gap-3 border-b border-dashed border-[var(--line-3)] pb-1">
                                <span className="text-[var(--line-2)]">{String(k + 1).padStart(2, '0')}</span>
                                {tg}
                              </li>
                            ))}
                          </ol>
                        </HoverCardContent>
                      </HoverCard>
                      <a className="v4-btn" href={p.href}>{c.projects.cta}</a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Rótulo con el contacto */}
        <footer id="contacto" className="v4-foot">
          <div className="v4-sechead">
            <span className="dwg">{t({ en: 'Title block', es: 'Rótulo' })}</span>
            <h2>{c.contact.title}</h2>
          </div>
          <p className="max-w-[60ch] text-[15px]">{c.contact.p}</p>
          <motion.div
            className="v4-tb"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          >
            <div className="title">
              <small>{t({ en: 'Title', es: 'Título' })}</small>
              <span>Enrique Chyrnia</span>
              <small>{c.contact.row}</small>
            </div>
            <div className="wide">
              <small>Email</small>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </TooltipTrigger>
                <TooltipContent>{t({ en: 'Opens your mail client', es: 'Abre tu cliente de correo' })}</TooltipContent>
              </Tooltip>
            </div>
            <div className="wide">
              <small>LinkedIn</small>
              <a href={LINKEDIN} target="_blank" rel="noopener">{LINKEDIN_LABEL}</a>
            </div>
            <div><small>{t({ en: 'Drawn by', es: 'Dibujó' })}</small><span>E. CHYRNIA</span></div>
            <div><small>{t({ en: 'Date', es: 'Fecha' })}</small><span>{today}</span></div>
            <div><small>{t({ en: 'Sheet', es: 'Hoja' })}</small><span>05 / 05</span></div>
            <div><small>REV</small><span style={{ color: 'var(--rev)' }}>A</span></div>
            <div className="wide">
              <small>{t({ en: 'Print', es: 'Imprimir' })}</small>
              <KbdGroup className="mt-1">
                <Kbd>⌘</Kbd>
                <Kbd>P</Kbd>
                <span className="text-[11px] font-normal">/</span>
                <Kbd>Ctrl</Kbd>
                <Kbd>P</Kbd>
              </KbdGroup>
            </div>
            <div className="wide"><small>©</small><span>{new Date().getFullYear()} · Portfolio</span></div>
          </motion.div>
        </footer>
      </motion.div>
    </div>
  )
}
