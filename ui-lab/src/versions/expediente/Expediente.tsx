import { useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import Folder from '@/components/Folder'
import Stack from '@/components/Stack'
import StickerPeel from '@/components/StickerPeel'
import TearTicket from '@/components/TearTicket'
import Magnet from '@/components/Magnet'
import { Lens } from '@/components/ui/lens'
import { Highlighter } from '@/components/ui/highlighter'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, PORTRAIT, type Project } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import './expediente.css'

/* ── Pegatina circular generada en SVG (textura para StickerPeel) ─────────── */
const SEAL = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <defs><path id="c" d="M200,200 m-140,0 a140,140 0 1,1 280,0 a140,140 0 1,1 -280,0"/></defs>
  <circle cx="200" cy="200" r="196" fill="#f3e9cf"/>
  <circle cx="200" cy="200" r="184" fill="none" stroke="#9b2a24" stroke-width="6"/>
  <circle cx="200" cy="200" r="104" fill="none" stroke="#9b2a24" stroke-width="3"/>
  <text font-family="IBM Plex Sans Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="34" letter-spacing="9" fill="#9b2a24">
    <textPath href="#c">CONTRACT FIRST · CODE SECOND · </textPath></text>
  <text x="200" y="196" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="74" fill="#1f2520">API</text>
  <text x="200" y="244" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="30" letter-spacing="6" fill="#1f2520">FIRST</text>
</svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
})()

/* ── Un papel suelto: arrastrable, con inercia y giro según la velocidad ─── */
function Loose({ children, className, style, base, deskRef, z, onFront }: {
  children: ReactNode
  className: string
  style: CSSProperties
  base: number
  deskRef: RefObject<HTMLDivElement | null>
  z: number
  onFront: () => void
}) {
  const x = useMotionValue(0)
  const vx = useVelocity(x)
  const tilt = useSpring(useTransform(vx, [-2200, 0, 2200], [-16, 0, 16]), { stiffness: 220, damping: 18 })
  const rotate = useTransform(tilt, (t) => base + t)
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ ...style, x, rotate, zIndex: z }}
      drag
      dragConstraints={deskRef}
      dragElastic={0.12}
      dragTransition={{ power: 0.32, timeConstant: 280, bounceStiffness: 280, bounceDamping: 22 }}
      initial={{ boxShadow: '0 10px 16px -10px rgba(0,0,0,.6)', scale: 1 }}
      whileDrag={{ scale: 1.07, boxShadow: '0 46px 44px -22px rgba(0,0,0,.55)' }}
      onPointerDown={onFront}
    >
      {children}
    </motion.div>
  )
}

/* ── Sello de goma: lo arrastrás, lo soltás y estampa donde queda ─────────── */
type Impression = { id: number; x: number; y: number; r: number; text: string }

function RubberStamp({ deskRef, onStamp, label, hint }: {
  deskRef: RefObject<HTMLDivElement | null>
  onStamp: (x: number, y: number) => void
  label: string
  hint: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const vx = useVelocity(x)
  const rotate = useSpring(useTransform(vx, [-2000, 0, 2000], [-22, 0, 22]), { stiffness: 260, damping: 16 })
  const press = useAnimationControls()
  const [used, setUsed] = useState(false)
  const last = useRef(0)

  const stamp = async () => {
    const now = performance.now()
    if (now - last.current < 450) return
    last.current = now
    const el = ref.current
    const desk = deskRef.current
    if (!el || !desk) return
    await press.start({ y: 10, scaleY: 0.92, transition: { duration: 0.09, ease: 'easeIn' } })
    const r = el.getBoundingClientRect()
    const d = desk.getBoundingClientRect()
    onStamp(r.left + r.width / 2 - d.left, r.bottom - 14 - d.top)
    setUsed(true)
    await press.start({ y: 0, scaleY: 1, transition: { type: 'spring', stiffness: 500, damping: 14 } })
  }

  return (
    <motion.div
      ref={ref}
      className="v2-tool v2-loose"
      style={{ left: 'calc(50% + 560px)', top: 120, x, rotate }}
      drag
      dragConstraints={deskRef}
      dragElastic={0.1}
      dragTransition={{ power: 0.25, timeConstant: 240 }}
      whileDrag={{ scale: 1.12, filter: 'drop-shadow(0 30px 18px rgba(0,0,0,.45))' }}
      initial={{ filter: 'drop-shadow(0 8px 6px rgba(0,0,0,.45))' }}
      onDragTransitionEnd={stamp}
      onTap={stamp}
      role="button"
      tabIndex={0}
      aria-label={hint}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          stamp()
        }
      }}
    >
      <motion.svg animate={press} width="96" height="132" viewBox="0 0 96 132" aria-hidden="true" style={{ originY: 1 }}>
        <defs>
          <linearGradient id="v2wood" x1="0" x2="1">
            <stop offset="0" stopColor="#6b3f22" />
            <stop offset=".45" stopColor="#a8693d" />
            <stop offset="1" stopColor="#5a321a" />
          </linearGradient>
        </defs>
        <ellipse cx="48" cy="22" rx="24" ry="20" fill="url(#v2wood)" />
        <rect x="40" y="36" width="16" height="44" rx="3" fill="url(#v2wood)" />
        <rect x="6" y="80" width="84" height="30" rx="3" fill="#2a2b2d" />
        <rect x="6" y="80" width="84" height="8" rx="2" fill="#3b3d40" />
        <rect x="10" y="110" width="76" height="12" rx="1.5" fill="#9b2a24" />
        <text x="48" y="100" textAnchor="middle" fontFamily="IBM Plex Sans Condensed" fontWeight="700" fontSize="11" letterSpacing="2" fill="#d9d6cc">{label}</text>
      </motion.svg>
      {!used && <span className="hint">{hint} ↓</span>}
    </motion.div>
  )
}

/* ── Foto con clip y lupa ─────────────────────────────────────────────────── */
function Portrait({ alt, cap }: { alt: string; cap: string }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null)
  return (
    <div className="v2-print">
      <svg className="clip" viewBox="0 0 34 76" aria-hidden="true">
        <path d="M9 22 v34 a8 8 0 0 0 16 0 V14 a11 11 0 0 0 -22 0 v44" fill="none" stroke="#9aa1a6" strokeWidth="4" strokeLinecap="round" />
        <path d="M9 22 v34 a8 8 0 0 0 16 0 V14" fill="none" stroke="#e3e7ea" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      <div
        className="relative [&_[role=region]]:rounded-none [&_[role=region]]:cursor-none"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
        }}
        onMouseLeave={() => setPos(null)}
      >
        <Lens zoomFactor={2.1} lensSize={150} ariaLabel={alt}>
          <img src={PORTRAIT} alt={alt} />
        </Lens>
        <AnimatePresence>
          {pos && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute z-[60]"
              style={{ left: pos.x, top: pos.y }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            >
              <div className="absolute -top-[78px] -left-[78px] size-[156px] rounded-full border-[6px] border-[#b08a3c] shadow-[0_0_0_1px_#6e5520,inset_0_0_12px_rgba(0,0,0,.35),0_12px_18px_rgba(0,0,0,.35)]" />
              <div className="absolute top-[52px] left-[52px] h-[70px] w-[16px] origin-top -rotate-45 rounded-[4px] bg-[linear-gradient(90deg,#3a2414,#6b4426,#3a2414)]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="cap" aria-hidden="true">
        <span>E. Chyrnia</span>
        <span>{cap}</span>
      </div>
    </div>
  )
}

/* ── Página ───────────────────────────────────────────────────────────────── */
export default function Expediente() {
  const { c, t, lang } = useLang()
  const deskRef = useRef<HTMLDivElement>(null)
  const [imps, setImps] = useState<Impression[]>([])
  const [front, setFront] = useState<string>('')
  const [openP, setOpenP] = useState<Project | null>(null)
  const [copied, setCopied] = useState(false)
  const stampTexts = ['BACKEND', 'API-FIRST', 'CLOUD']
  const today = new Date().toLocaleDateString(lang === 'es' ? 'es-PY' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  const ticketW = typeof window !== 'undefined' ? Math.min(460, window.innerWidth - 40) : 460

  const addImpression = (x: number, y: number) =>
    setImps((list) => [
      ...list.slice(-11),
      { id: Date.now(), x, y, r: -14 + Math.random() * 20, text: stampTexts[list.length % stampTexts.length] },
    ])

  const marker = (s: string) => (
    <Highlighter action="highlight" color="rgba(240,214,92,.7)" isView padding={2} animationDuration={900}>
      <b>{s}</b>
    </Highlighter>
  )
  const pencil = (s: string) => (
    <Highlighter action="circle" color="#b23a2f" strokeWidth={1.6} isView padding={6} animationDuration={1100} iterations={2}>
      <b>{s}</b>
    </Highlighter>
  )
  const zOf = (id: string, base: number) => (front === id ? 30 : base)
  const cardStyle: CSSProperties[] = [
    { left: 'calc(50% - 700px)', top: 140 },
    { left: 'calc(50% - 690px)', top: 380 },
    { left: 'calc(50% + 548px)', top: 380 },
  ]

  return (
    <div className="v2">
      <NoiseTexture className="v2-noise" frequency={0.85} octaves={3} noiseOpacity={0.5} />
      <div className="v2-ruler" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i}>{i * 5} cm</span>
        ))}
      </div>

      <div className="v2-top">
        <a className="v2-dymo red" href="#top">E·CHYRNIA</a>
        <nav className="v2-nav" aria-label={t({ en: 'Sections', es: 'Secciones' })}>
          {[
            ['#perfil', c.nav.profile],
            ['#stack', c.nav.stack],
            ['#experiencia', c.nav.experience],
            ['#proyectos', c.nav.projects],
            ['#contacto', c.nav.contact],
          ].map(([href, label]) => (
            <Magnet key={href} padding={40} magnetStrength={3}>
              <a className="v2-dymo" href={href}>{label}</a>
            </Magnet>
          ))}
        </nav>
      </div>

      {/* ── HERO: el expediente cae sobre la mesa y se abre ── */}
      <div className="v2-desk" ref={deskRef} id="top">
        <div className="v2-impressions" aria-hidden="true">
          <AnimatePresence>
            {imps.map((m) => (
              <motion.span
                key={m.id}
                className="v2-impr"
                style={{ left: m.x, top: m.y, rotate: m.r }}
                initial={{ opacity: 0, scale: 1.25 }}
                animate={{ opacity: 0.88, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                {m.text}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <motion.article
          className="v2-dossier"
          initial={{ y: -120, rotate: -5, opacity: 0, scale: 1.04 }}
          animate={{ y: 0, rotate: -0.6, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 90, damping: 15, mass: 1.1 }}
          aria-label={t({ en: 'Personal file', es: 'Expediente personal' })}
        >
          <div className="v2-spread">
            <span className="v2-tab">{t({ en: 'File', es: 'Expediente' })} · EC-{new Date().getFullYear()}</span>
            <div className="v2-page left">
              <Portrait alt={c.hero.photoAlt} cap={c.hero.photoCaption.split('·')[1]?.trim() ?? ''} />
              <p className="v2-margin">
                <small>{t({ en: 'margin note', es: 'nota al margen' })}</small>
                API-first → {c.hero.facts[1].v}
              </p>
            </div>
            <div className="v2-page right">
              <div className="v2-fileno v2-kicker">
                <span>{c.hero.job}</span>
                <span>{today}</span>
              </div>
              <h1 className="v2-name">
                Enrique <em>Chyrnia</em>
              </h1>
              <p className="v2-role">{c.hero.role}</p>
              <p className="v2-lead">
                <Rich text={c.hero.lead} hl={marker} />
              </p>
              <ul className="v2-facts">
                {c.hero.facts.map((f, i) => (
                  <motion.li
                    key={f.k}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.7 + i * 0.18 }}
                  >
                    <span className="box" aria-hidden="true">✓</span>
                    <b>{f.k}</b>
                    <span>{f.v}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.span
                className="v2-impr v2-pressed"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 2.4 }}
                animate={{ opacity: 0.85, scale: 1 }}
                transition={{ type: 'spring', stiffness: 650, damping: 20, delay: 2.2 }}
                style={{ transform: 'rotate(-8deg)' }}
              >
                Backend
              </motion.span>
            </div>
            {/* Tapa que se abre en 3D */}
            <motion.div
              className="v2-cover"
              aria-hidden="true"
              initial={{ rotateY: 0 }}
              animate={{ rotateY: -179 }}
              transition={{ delay: 0.85, type: 'spring', stiffness: 46, damping: 13, mass: 1.2 }}
            >
              <div className="face front">
                <div className="label">
                  {t({ en: 'Personal file', es: 'Expediente personal' })}
                  <b>Chyrnia, E.</b>
                </div>
                <span className="v2-kicker">Backend · APIs · Cloud</span>
              </div>
            </motion.div>
          </div>
        </motion.article>

        {/* Objetos sueltos (solo escritorio ancho) */}
        <RubberStamp
          deskRef={deskRef}
          onStamp={addImpression}
          label="BACKEND"
          hint={t({ en: 'drag me and let go', es: 'arrastrame y soltá' })}
        />
        {c.hero.facts.map((f, i) => (
          <Loose
            key={f.k}
            className="v2-card v2-loose"
            style={cardStyle[i]}
            base={[-6, 4, -3][i]}
            deskRef={deskRef}
            z={zOf('card' + i, 12 + i)}
            onFront={() => setFront('card' + i)}
          >
            <b>{f.k}</b>
            <span>{f.v}</span>
          </Loose>
        ))}
        <div className="v2-loose absolute inset-0" style={{ pointerEvents: 'none', zIndex: 25 }}>
          <StickerPeel
            imageSrc={SEAL}
            width={150}
            rotate={-12}
            peelDirection={210}
            finish="matte"
            initialPosition={{ x: 140, y: 650 }}
            backColor="#efe6cd"
            shadowIntensity={0.55}
          />
        </div>
      </div>

      {/* ── 01 PERFIL: carta mecanografiada con lápiz rojo ── */}
      <section id="perfil" className="v2-sec">
        <header className="v2-sechead">
          <span className="no">DOC. 01</span>
          <h2>{c.profile.title}</h2>
        </header>
        <motion.div
          className="v2-sheet"
          initial={{ y: 60, rotate: 1.2, opacity: 0 }}
          whileInView={{ y: 0, rotate: 0.3, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
        >
          <div className="v2-letter">
            <div className="body">
              <p className="lede"><Rich text={c.profile.lede} /></p>
              {c.profile.notes.map((n, i) => (
                <p key={i}><Rich text={n} hl={pencil} /></p>
              ))}
            </div>
            <div className="v2-tabs">
              {c.profile.boxes.map((b, i) => (
                <motion.div
                  key={b.t}
                  className="v2-tabcard"
                  initial={{ x: 40, opacity: 0, rotate: 3 }}
                  whileInView={{ x: 0, opacity: 1, rotate: [0.8, -0.6, 1.1][i] }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 140, damping: 15, delay: 0.15 * i }}
                  whileHover={{ x: -6, rotate: 0 }}
                >
                  <b>{b.t}</b>
                  <span>{b.d}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── 02 STACK: pila de fichas ── */}
      <section id="stack" className="v2-sec">
        <header className="v2-sechead">
          <span className="no">DOC. 02</span>
          <h2>{c.stack.title}</h2>
        </header>
        <div className="v2-stackwrap">
          <div className="v2-pile" role="group" aria-label={c.stack.title}>
            <Stack
              layout="pile"
              radius={2}
              frame={0}
              visible={4}
              spread={0.6}
              sendToBackOnClick
              cards={c.stack.groups.map((g, i) => (
                <div className="v2-index" key={g.h}>
                  <div className="h">
                    <span>{g.h}</span>
                    <span aria-hidden="true">{String(i + 1).padStart(2, '0')}/06</span>
                  </div>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            />
          </div>
          <div className="v2-side">
            <p className="text-[15px]">
              {t({
                en: 'Six index cards, one per area. Flick the top card away or click it to send it to the back of the pile.',
                es: 'Seis fichas, una por área. Arrojá la de arriba o hacé clic para mandarla al fondo de la pila.',
              })}
            </p>
            <div className="note mt-8">
              <span className="v2-tape" style={{ top: -12, left: '40%', transform: 'rotate(-4deg)' }} aria-hidden="true" />
              <Rich text={c.stack.note} />
            </div>
            <ul className="sr-only">
              {c.stack.groups.map((g) => (
                <li key={g.h}>{g.h}: {g.items.join(', ')}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 03 EXPERIENCIA: formulario + post-it ── */}
      <section id="experiencia" className="v2-sec">
        <header className="v2-sechead">
          <span className="no">DOC. 03</span>
          <h2>{c.experience.title}</h2>
        </header>
        <motion.div
          className="v2-sheet"
          initial={{ y: 60, rotate: -1.4, opacity: 0 }}
          whileInView={{ y: 0, rotate: -0.4, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
        >
          <div className="v2-form">
            <div><small>{t({ en: 'Company', es: 'Empresa' })}</small><span>{c.experience.company}</span></div>
            <div><small>{t({ en: 'Role', es: 'Puesto' })}</small><span>{c.experience.role}</span></div>
            <div><small>{t({ en: 'Period', es: 'Período' })}</small><span>{c.experience.dates}</span></div>
          </div>
          <div className="mt-7 grid items-start gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="m-0 max-w-[64ch]"><Rich text={c.experience.note} /></p>
              <ul className="v2-checks">
                {c.experience.tags.map((tg, i) => (
                  <motion.li key={tg} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.25 }}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                      <rect x="1" y="1" width="16" height="16" fill="none" stroke="#1f2520" strokeWidth="1.5" />
                      <motion.path
                        d="M4 9.5 L7.5 13 L14.5 3.5"
                        fill="none"
                        stroke="#2c4f86"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.45 + i * 0.25, duration: 0.35 }}
                      />
                    </svg>
                    {tg}
                  </motion.li>
                ))}
              </ul>
              <a className="v2-open mt-8 inline-block no-underline" href={c.experience.href}>{c.experience.cta}</a>
            </div>
            <motion.aside
              className="v2-postit"
              initial={{ rotate: -14, y: -30, opacity: 0 }}
              whileInView={{ rotate: -1.6, y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.4 }}
            >
              <span className="v2-tape" style={{ top: -13, left: 'calc(50% - 48px)', transform: 'rotate(3deg)' }} aria-hidden="true" />
              {c.experience.disclaimer}
            </motion.aside>
          </div>
        </motion.div>
      </section>

      {/* ── 04 PROYECTOS: carpetas físicas ── */}
      <section id="proyectos" className="v2-sec">
        <header className="v2-sechead">
          <span className="no">DOC. 04</span>
          <h2>{c.projects.title}</h2>
        </header>
        <div className="v2-folders">
          {c.projects.items.map((p, i) => (
            <div className="v2-fslot" key={p.id}>
              <div className="stage">
                <Folder
                  label={p.name}
                  color={['#cdb47a', '#7b8f6a', '#a35a43'][i]}
                  paperColor="#f7f2e5"
                  size={1.35}
                  tabPosition={(['left', 'center', 'right'] as const)[i]}
                  theme="dark"
                  layout="spread"
                  items={[
                    { image: p.shot, alt: p.shotAlt, title: p.name },
                    { title: p.role, description: p.tags.slice(0, 3).join(' · ') },
                    { title: p.stamp, description: p.figures.map((f) => `${f.value} ${f.label}`).join(' · ') || p.tags.slice(3).join(' · ') },
                  ]}
                  onItemClick={() => setOpenP(p)}
                />
              </div>
              <span className={`v2-stamp ${p.tone}`}>{p.stamp}</span>
              <span className="meta">{p.role}</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button type="button" className="v2-open" onClick={() => setOpenP(p)}>
                    {t({ en: 'Open file', es: 'Abrir expediente' })}
                  </button>
                </TooltipTrigger>
                <TooltipContent>{t({ en: 'Or open the folder and click a sheet', es: 'O abrí la carpeta y hacé clic en una hoja' })}</TooltipContent>
              </Tooltip>
            </div>
          ))}
        </div>
      </section>

      <Dialog open={!!openP} onOpenChange={(o) => !o && setOpenP(null)}>
        {openP && (
          <DialogContent className="v2-dlg max-h-[88vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <span className="v2-kicker">{openP.role}</span>
              <DialogTitle>{openP.name}</DialogTitle>
              <DialogDescription className="sr-only">{openP.stamp}</DialogDescription>
            </DialogHeader>
            <img className="shot" src={openP.shot} alt={openP.shotAlt} />
            <p className="m-0 text-[14px] leading-7"><Rich text={openP.note} /></p>
            {openP.figures.length > 0 && (
              <div className="figs">
                {openP.figures.map((f) => (
                  <div key={f.label}><b>{f.value}</b><span>{f.label}</span></div>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {openP.tags.map((tg) => (
                <Badge key={tg} variant="outline" className="rounded-[2px] border-[#1f2520]/40 font-[family-name:var(--font-plex)] text-[11px]">
                  {tg}
                </Badge>
              ))}
            </div>
            <a className="v2-open inline-block self-start no-underline" href={openP.href}>{c.projects.cta}</a>
          </DialogContent>
        )}
      </Dialog>

      {/* ── CONTACTO: ticket con talón arrancable ── */}
      <section id="contacto" className="v2-sec pb-10">
        <div className="v2-contact">
          <div>
            <h2>{c.contact.title}</h2>
            <p>{c.contact.p}</p>
            <p className="text-[13px]">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={LINKEDIN} target="_blank" rel="noopener">{LINKEDIN_LABEL}</a>
            </p>
            <p className="v2-copied" aria-live="polite">
              {copied ? t({ en: 'Email copied to the clipboard ✓', es: 'Email copiado al portapapeles ✓' }) : ''}
            </p>
          </div>
          <div className="v2-ticket">
            <TearTicket
              width={ticketW}
              height={220}
              stubSize={120}
              radius={6}
              holes={10}
              background="#f7f2e5"
              color="#1f2520"
              border
              borderColor="rgba(31,37,32,.25)"
              stubBackground="#9b2a24"
              ariaLabel={t({ en: 'Tear off the stub to copy the email', es: 'Arrancá el talón para copiar el email' })}
              onTear={() => {
                navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => setCopied(false))
              }}
              stub={
                <div className="flex h-full flex-col items-center justify-center gap-1 text-[#f7f2e5]">
                  <span className="font-[family-name:var(--font-cond)] text-[11px] tracking-[0.2em] uppercase">
                    {t({ en: 'tear', es: 'arrancar' })}
                  </span>
                  <span className="font-[family-name:var(--font-hand)] text-[22px] leading-none">✂</span>
                </div>
              }
            >
              <div className="flex h-full flex-col justify-between p-5">
                <span className="k">{t({ en: 'Admit one · contact', es: 'Pase · contacto' })}</span>
                <div>
                  <span className="k">Email</span>
                  <div className="v">{EMAIL}</div>
                  <span className="k mt-2 block">LinkedIn</span>
                  <div className="v text-[13px]">{LINKEDIN_LABEL}</div>
                </div>
                <span className="k">{c.contact.row}</span>
              </div>
            </TearTicket>
          </div>
        </div>
      </section>
    </div>
  )
}
