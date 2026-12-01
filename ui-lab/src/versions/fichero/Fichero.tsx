import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import SplitFlapText from '@/components/SplitFlapText'
import FlipCard from '@/components/FlipCard'
import Counter from '@/components/Counter'
import { Marquee } from '@/components/ui/marquee'
import { DotPattern } from '@/components/ui/dot-pattern'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Kbd } from '@/components/ui/kbd'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, PORTRAIT, type Project } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import './fichero.css'

/* ── Código Hollerith (IBM 029). Filas: 12, 11, 0, 1 … 9 → índices 0 … 11 ── */
const ROW = (r: number | '12' | '11') => (r === '12' ? 0 : r === '11' ? 1 : (r as number) + 2)
function hollerith(ch: string): number[] {
  if (/[0-9]/.test(ch)) return [ROW(Number(ch))]
  const code = ch.charCodeAt(0)
  if (ch >= 'A' && ch <= 'I') return [ROW('12'), ROW(code - 64)]
  if (ch >= 'J' && ch <= 'R') return [ROW('11'), ROW(code - 73)]
  if (ch >= 'S' && ch <= 'Z') return [ROW(0), ROW(code - 81)]
  const special: Record<string, number[]> = {
    '&': [ROW('12')],
    '-': [ROW('11')],
    '/': [ROW(0), ROW(1)],
    '.': [ROW('12'), ROW(3), ROW(8)],
    ',': [ROW(0), ROW(3), ROW(8)],
    '@': [ROW(4), ROW(8)],
    ':': [ROW(2), ROW(8)],
  }
  return special[ch] ?? []
}
const ROW_NAME = ['12', '11', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
const toCard = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[·—–]/g, (m) => (m === '·' ? '.' : '-'))
    .replace(/[^A-Z0-9 &\-/.,@:]/g, ' ')
    .slice(0, 80)

/* ── Geometría real de la tarjeta: 7⅜" × 3¼" a 254 px/pulgada ───────────── */
const W = 1873
const H = 825
const colX = (i: number) => 64 + i * 22.1
const rowY = (r: number) => 63.5 + r * 63.5
const XS = Array.from({ length: 80 }, (_, i) => colX(i).toFixed(1)).join(' ')

function PunchCard({ text, onProgress }: { text: string; onProgress?: (holes: number) => void }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const chars = useMemo(() => Array.from(text.padEnd(80, ' ')), [text])
  const codes = useMemo(() => chars.map(hollerith), [chars])
  const [k, setK] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (reduce) {
      setK(80)
      return
    }
    setK(0)
    let i = 0
    const start = setTimeout(function tick() {
      i += 1
      setK(i)
      if (i < 80) timer = setTimeout(tick, chars[i - 1] === ' ' ? 12 : 34)
    }, 900)
    let timer = start
    return () => clearTimeout(timer)
  }, [text, reduce, chars])

  useEffect(() => {
    onProgress?.(codes.slice(0, k).reduce((a, c) => a + c.length, 0))
  }, [k, codes, onProgress])

  const onMove = (e: React.PointerEvent) => {
    const svg = svgRef.current
    if (!svg) return
    const p = svg.createSVGPoint()
    p.x = e.clientX
    p.y = e.clientY
    const m = svg.getScreenCTM()
    if (!m) return
    const { x } = p.matrixTransform(m.inverse())
    const col = Math.round((x - 64) / 22.1)
    setHover(col >= 0 && col < 80 ? col : null)
  }

  const hc = hover != null ? chars[hover] : null
  return (
    <figure className="v3-punch m-0">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={t({ en: `80-column punched card encoding: ${text.trim()}`, es: `Tarjeta perforada de 80 columnas que codifica: ${text.trim()}` })}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <path d={`M44 0 H${W} V${H} H0 V44 Z`} fill="#eedfb9" />
        <path d={`M44 0 H${W} V${H} H0 V44 Z`} fill="none" stroke="rgba(0,0,0,.18)" strokeWidth="2" />
        {hover != null && <rect x={colX(hover) - 10} y={40} width={20} height={H - 60} fill="rgba(155,58,38,.13)" />}
        {/* Texto interpretado en el borde superior */}
        <text x={XS} y={30} fontFamily="IBM Plex Mono" fontWeight={600} fontSize={17} fill="#2a2620" textAnchor="middle" aria-hidden="true">
          {chars.slice(0, k).join('').replace(/ /g, ' ')}
        </text>
        {/* Dígitos impresos de las filas 0–9 */}
        {Array.from({ length: 10 }, (_, d) => (
          <text key={d} x={XS} y={rowY(d + 2) + 5} fontFamily="IBM Plex Mono" fontSize={14} fill="#9b3a26" textAnchor="middle" aria-hidden="true">
            {String(d).repeat(80)}
          </text>
        ))}
        {/* Números de columna bajo la fila 0 y la fila 9 */}
        {[rowY(2) + 24, rowY(11) + 26].map((y) => (
          <text key={y} x={XS} y={y} fontFamily="IBM Plex Mono" fontSize={7.5} fill="#9b3a26" textAnchor="middle" aria-hidden="true">
            {Array.from({ length: 80 }, (_, i) => String((i + 1) % 10)).join('')}
          </text>
        ))}
        <text x={W - 40} y={H - 16} fontFamily="IBM Plex Sans Condensed" fontSize={18} letterSpacing={4} fill="#9b3a26" textAnchor="end" aria-hidden="true">
          IBM 029 · HOLLERITH · E. CHYRNIA
        </text>
        {/* Perforaciones */}
        {codes.slice(0, k).map((rows, c) =>
          rows.map((r) => (
            <motion.rect
              key={`${c}-${r}`}
              x={colX(c) - 7}
              y={rowY(r) - 16}
              width={14}
              height={32}
              rx={1.5}
              fill="#1c1d1f"
              initial={reduce ? false : { scaleY: 0.2, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 900, damping: 24 }}
              style={{ originY: 0.5, transformBox: 'fill-box' }}
            />
          )),
        )}
        {/* Estación de perforado */}
        <AnimatePresence>
          {k < 80 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, x: colX(Math.max(0, k)) - 18 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ x: { type: 'spring', stiffness: 600, damping: 40 } }}
            >
              <rect x={0} y={-6} width={36} height={H + 12} fill="rgba(28,29,31,.08)" />
              <rect x={6} y={-14} width={24} height={30} rx={3} fill="#5c6166" />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>
      <figcaption className="v3-readout">
        {hover != null ? (
          <span>
            {t({ en: 'Column', es: 'Columna' })} <b>{String(hover + 1).padStart(2, '0')}</b> · {t({ en: 'char', es: 'carácter' })}{' '}
            <b>“{hc === ' ' ? '␣' : hc}”</b> · {t({ en: 'punches', es: 'perforaciones' })}{' '}
            <b>{codes[hover].length ? codes[hover].map((r) => ROW_NAME[r]).join('-') : '—'}</b>
          </span>
        ) : (
          <span>{t({ en: 'Point at a column to decode it', es: 'Señalá una columna para decodificarla' })}</span>
        )}
        <span>80 COL · 12 {t({ en: 'rows', es: 'filas' })} · IBM 029</span>
      </figcaption>
    </figure>
  )
}

/* ── Tarjeta de apertura con la foto en la ventana de microfilm ───────────── */
function ApertureCard({ alt, caption }: { alt: string; caption: string }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 160, damping: 14 })
  const sy = useSpring(ry, { stiffness: 160, damping: 14 })
  return (
    <motion.div
      className="v3-aperture"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 16)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
      initial={{ opacity: 0, y: 50, rotate: 6 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ type: 'spring', stiffness: 80, damping: 14, delay: 0.4 }}
    >
      <motion.div className="cardbody" style={{ rotateX: sx, rotateY: sy }}>
        <div className="fields">
          <span>{caption}<b>E. CHYRNIA</b></span>
          <span>{'AREA'}<b>BACKEND · APIS</b></span>
          <span>{'FORM'}<b>APERTURE · 35 MM</b></span>
        </div>
        <div className="window" tabIndex={0}>
          <img src={PORTRAIT} alt={alt} />
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ── Una tarjeta del mazo: pegajosa, se hunde cuando la tapa la siguiente ── */
function useWide() {
  const [w, setW] = useState(() => window.matchMedia('(min-width: 801px)').matches)
  useEffect(() => {
    const m = window.matchMedia('(min-width: 801px)')
    const on = () => setW(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return w
}

function DeckCard({ index, id, nextRef, selfRef, children, label }: {
  index: number
  id: string
  nextRef?: RefObject<HTMLElement | null>
  selfRef: RefObject<HTMLElement | null>
  children: ReactNode
  label: string
}) {
  const wide = useWide()
  const [top, setTop] = useState(90)
  useLayoutEffect(() => {
    const el = selfRef.current
    if (!el) return
    const calc = () => setTop(Math.min(84 + index * 16, window.innerHeight - el.offsetHeight - 24))
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(el)
    window.addEventListener('resize', calc)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', calc)
    }
  }, [index, selfRef])
  const { scrollYProgress } = useScroll({ target: nextRef ?? selfRef, offset: ['start end', 'start 20%'] })
  const active = wide && !!nextRef
  const scale = useTransform(scrollYProgress, [0, 1], [1, active ? 0.93 : 1])
  const bright = useTransform(scrollYProgress, [0, 1], [1, active ? 0.62 : 1])
  const filter = useTransform(bright, (b) => `brightness(${b})`)
  return (
    <motion.section
      ref={selfRef as RefObject<HTMLElement>}
      id={id}
      aria-label={label}
      className="v3-card"
      style={{ top, scale, filter, zIndex: index + 1 }}
      initial={{ y: 80, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 18 }}
    >
      <div className="v3-colnums" aria-hidden="true">
        {Array.from({ length: 80 }, (_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
      {children}
    </motion.section>
  )
}

function Figure({ value }: { value: string }) {
  const frac = value.match(/^(\d+)\/(\d+)$/)
  if (frac) return <b><NumberTicker value={Number(frac[1])} className="text-inherit" />/{frac[2]}</b>
  if (/^\d+$/.test(value)) return <b><NumberTicker value={Number(value)} className="text-inherit" /></b>
  return <b>{value}</b>
}

function ProjectFlip({ p, cta, w }: { p: Project; cta: string; w: number }) {
  const { t } = useLang()
  const nameCodes = useMemo(() => Array.from(toCard(p.name).padEnd(24, ' ')).slice(0, 24).map(hollerith), [p.name])
  return (
    <FlipCard
      width={w}
      height={540}
      radius={0}
      background="transparent"
      shadow
      shadowOpacity={0.5}
      tiltMax={8}
      glare={false}
      ariaLabel={t({ en: `${p.name}: flip card for details`, es: `${p.name}: dar vuelta para ver el detalle` })}
      front={
        <div className="v3-face">
          <span className="pr">{p.role}</span>
          <h3 className="pn">{p.name}</h3>
          <span className={`stamp ${p.tone}`}>{p.stamp}</span>
          <ul className="ftags">
            {p.tags.map((tg) => (
              <li key={tg}>{tg}</li>
            ))}
          </ul>
          <div className="holes" aria-hidden="true">
            {Array.from({ length: 12 }, (_, r) =>
              nameCodes.map((codes, c) => <i key={`${r}-${c}`} className={codes.includes(r) ? 'on' : ''} />),
            )}
          </div>
          <span className="hint">
            <span>{toCard(p.name)}</span>
            <span>↻ {t({ en: 'flip', es: 'girar' })}</span>
          </span>
        </div>
      }
      back={
        <div className="v3-face back">
          <span className="pr">{p.name} · {p.stamp}</span>
          <p className="note mt-3 mb-0"><Rich text={p.note} /></p>
          {p.figures.length > 0 && (
            <div className="figs">
              {p.figures.map((f) => (
                <div key={f.label}>
                  <Figure value={f.value} />
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          )}
          <span className="tg">{p.tags.join(' · ')}</span>
          <a className="v3-btn mt-3 self-start" href={p.href} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
            {cta}
          </a>
        </div>
      }
    />
  )
}

/* ── Página ───────────────────────────────────────────────────────────────── */
export default function Fichero() {
  const { c, t, lang } = useLang()
  const [holes, setHoles] = useState(0)
  const r1 = useRef<HTMLElement>(null)
  const r2 = useRef<HTMLElement>(null)
  const r3 = useRef<HTMLElement>(null)
  const r4 = useRef<HTMLElement>(null)
  const cardText = toCard(`Enrique Chyrnia - ${c.hero.role}`)
  const flipW = typeof window !== 'undefined' ? Math.min(308, window.innerWidth - 56) : 308
  const words = lang === 'es' ? ['BACKEND', 'APIS', 'INTEGRACION', 'CLOUD'] : ['BACKEND', 'APIS', 'INTEGRATION', 'CLOUD']
  const allItems = c.stack.groups.flatMap((g) => g.items)
  const flapSize = typeof window !== 'undefined' ? Math.max(22, Math.min(62, (window.innerWidth - 60) / 17)) : 56

  return (
    <div className="v3">
      <div className="v3-floor" aria-hidden="true">
        <DotPattern width={20} height={20} cr={1.6} className="opacity-100 [mask-image:radial-gradient(1100px_circle_at_50%_20%,white,transparent)]" />
      </div>
      <div className="v3-wrap">
        <header className="v3-console">
          <span><span className="lamp" aria-hidden="true" /><b>EC/360</b> · {t({ en: 'operator console', es: 'consola de operador' })}</span>
          <span>{t({ en: 'Job', es: 'Trabajo' })} <b>PORTFOLIO</b></span>
          <nav aria-label={t({ en: 'Sections', es: 'Secciones' })}>
            <a href="#perfil">{c.nav.profile}</a>
            <a href="#stack">{c.nav.stack}</a>
            <a href="#experiencia">{c.nav.experience}</a>
            <a href="#proyectos">{c.nav.projects}</a>
            <a href="#contacto">{c.nav.contact}</a>
          </nav>
        </header>

        {/* Tablero split-flap */}
        <section className="v3-board" aria-label="Enrique Chyrnia">
          <span className="v3-board-label">{t({ en: 'Now operating', es: 'En operación' })}</span>
          <h1 className="m-0">
            <SplitFlapText text="ENRIQUE CHYRNIA" loop={false} padTo={15} fontSize={flapSize} tileColor="#141516" textColor="#f1ebdc" tileRadius={4} gap={4} />
          </h1>
          <SplitFlapText words={words} padTo={15} fontSize={flapSize * 0.62} tileColor="#2a1813" textColor="#f0b27a" tileRadius={3} gap={3} cycleDelay={2600} />
        </section>

        <PunchCard text={cardText} onProgress={setHoles} />
        <div className="v3-readout" style={{ marginTop: 6 }}>
          <span className="flex items-center gap-2">
            {t({ en: 'Holes punched', es: 'Perforaciones' })}
            <Counter value={holes} minDigits={3} fontSize={13} intro={false} duration={0.18} textColor="#f1ebdc" padding={0} gap={0} fade={0} tabular />
          </span>
          <span>{t({ en: 'Real encoding, real geometry: 7⅜ × 3¼ in', es: 'Codificación y geometría reales: 7⅜ × 3¼ in' })}</span>
        </div>

        <div className="v3-hero2">
          <div>
            <p className="v3-role">{c.hero.role}</p>
            <p className="v3-lead"><Rich text={c.hero.lead} /></p>
            <div className="v3-facts">
              {c.hero.facts.map((f) => (
                <div key={f.k}>
                  <b>{f.k}</b>
                  <span>{f.v}</span>
                </div>
              ))}
            </div>
          </div>
          <ApertureCard alt={c.hero.photoAlt} caption={c.hero.photoCaption} />
        </div>

        {/* Mazo */}
        <div className="v3-deck">
          <div className="v3-deckhead">
            <span>{t({ en: 'Card deck · 4 cards in hopper', es: 'Mazo · 4 tarjetas en la tolva' })}</span>
            <span>↓ {t({ en: 'scroll to feed', es: 'bajá para alimentar' })}</span>
          </div>

          <DeckCard index={0} id="perfil" selfRef={r1} nextRef={r2} label={c.profile.title}>
            <div className="v3-cardhead">
              <h2>{c.profile.title}</h2>
              <span className="seq">SEQ<b>01</b></span>
            </div>
            <div className="v3-cols2">
              <div>
                <p className="lede"><Rich text={c.profile.lede} /></p>
                {c.profile.notes.map((n, i) => (
                  <p key={i}><Rich text={n} /></p>
                ))}
              </div>
              <div>
                {c.profile.boxes.map((b, i) => (
                  <div className="v3-field" key={b.t}>
                    <small>{t({ en: 'Field', es: 'Campo' })} {String(i + 1).padStart(2, '0')}</small>
                    <b>{b.t}</b>
                    <span>{b.d}</span>
                  </div>
                ))}
              </div>
            </div>
          </DeckCard>

          <DeckCard index={1} id="stack" selfRef={r2} nextRef={r3} label={c.stack.title}>
            <div className="v3-cardhead">
              <h2>{c.stack.title}</h2>
              <span className="seq">SEQ<b>02</b></span>
            </div>
            <div className="v3-cols2">
              <Tabs defaultValue="0" className="v3-drawer gap-0">
                <TabsList aria-label={c.stack.title}>
                  {c.stack.groups.map((g, i) => (
                    <TabsTrigger key={g.h} value={String(i)}>{g.h}</TabsTrigger>
                  ))}
                </TabsList>
                {c.stack.groups.map((g, i) => (
                  <TabsContent key={g.h} value={String(i)} className="mt-0">
                    <motion.div
                      className="tray"
                      initial={{ y: 46, rotate: -1.2, opacity: 0.4 }}
                      animate={{ y: 0, rotate: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    >
                      <ol>
                        {g.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ol>
                    </motion.div>
                  </TabsContent>
                ))}
              </Tabs>
              <div>
                <p className="text-[13.5px]"><Rich text={c.stack.note} /></p>
                <p className="flex flex-wrap items-center gap-1.5 text-[12px] text-[#7d7160]">
                  {t({ en: 'Drawer dividers work with', es: 'Los separadores responden a' })} <Kbd>←</Kbd> <Kbd>→</Kbd>
                </p>
              </div>
            </div>
            <div className="v3-hopper" aria-hidden="true">
              <Marquee className="p-0 [--duration:38s] [--gap:18px]" pauseOnHover repeat={3}>
                {allItems.map((it) => (
                  <span key={it}>{it}</span>
                ))}
              </Marquee>
            </div>
          </DeckCard>

          <DeckCard index={2} id="experiencia" selfRef={r3} nextRef={r4} label={c.experience.title}>
            <div className="v3-cardhead">
              <h2>{c.experience.title}</h2>
              <span className="seq">SEQ<b>03</b></span>
            </div>
            <div className="v3-jcl" aria-hidden="true">
              <span className="k">//CHYRNIA  JOB</span> (BACKEND),'{toCard(c.experience.company.split('·')[0].trim())}',CLASS=A{'\n'}
              <span className="c">//* {toCard(c.experience.role)} · {toCard(c.experience.dates)}</span>{'\n'}
              <span className="k">//STEP01   EXEC</span> PGM=BACKEND{'\n'}
              <span className="k">//STEP02   EXEC</span> PGM=ONBOARD{'\n'}
              <span className="k">//STEP03   EXEC</span> PGM=BACKOFF
            </div>
            <div className="v3-cols2">
              <div>
                <p className="m-0 flex flex-wrap gap-x-6 font-[family-name:var(--font-cond)] text-[16px] font-semibold tracking-[0.06em] uppercase">
                  <span>{c.experience.company}</span>
                  <span>{c.experience.role}</span>
                  <span className="text-[#9b3a26]">{c.experience.dates}</span>
                </p>
                <p className="mt-4"><Rich text={c.experience.note} /></p>
                <ul className="v3-tags">
                  {c.experience.tags.map((tg) => (
                    <li key={tg}>{tg}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="v3-disc">{c.experience.disclaimer}</p>
                <a className="v3-btn" href={c.experience.href}>{c.experience.cta}</a>
              </div>
            </div>
          </DeckCard>

          <DeckCard index={3} id="proyectos" selfRef={r4} label={c.projects.title}>
            <div className="v3-cardhead">
              <h2>{c.projects.title}</h2>
              <span className="seq">SEQ<b>04</b></span>
            </div>
            <div className="v3-flips">
              {c.projects.items.map((p) => (
                <Tooltip key={p.id}>
                  <TooltipTrigger asChild>
                    <div>
                      <ProjectFlip p={p} cta={c.projects.cta} w={flipW} />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>{t({ en: 'Click or drag sideways to flip', es: 'Clic o arrastrá de costado para girar' })}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </DeckCard>
        </div>

        <footer id="contacto" className="v3-eof">
          <div className="v3-deckhead"><span>/* END OF FILE */</span><span>EOF</span></div>
          <h2>{c.contact.title}</h2>
          <p>{c.contact.p}</p>
          <p className="flex flex-col gap-3">
            <a className="v3-mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className="v3-mail text-[16px]" href={LINKEDIN} target="_blank" rel="noopener">{LINKEDIN_LABEL}</a>
          </p>
          <p className="text-[12px] tracking-[0.14em] text-[#8f897c] uppercase">{c.contact.row} · © {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  )
}
