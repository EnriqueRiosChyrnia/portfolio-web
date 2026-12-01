import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Images, RotateCcw } from 'lucide-react'
import Folder from '@/components/Folder'
import TearTicket from '@/components/TearTicket'
import { Highlighter } from '@/components/ui/highlighter'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, PORTRAIT, type Project } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import { SCREENS } from './screens'
import { SystemMap } from './SystemMap'
import { STACK_TITLE } from './stack'
import { PROFILE_CARDS, PROFILE_INTRO, PROFILE_TEAM } from './profile'
import { AppleIcon, GooglePlayIcon } from './StoreIcons'
import { Viewer } from './Viewer'
import './mesa.css'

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

function useWidth() {
  const [w, setW] = useState(() => window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

const spring = { type: 'spring', stiffness: 110, damping: 18 } as const

/** Una línea que sale de la impresora: se descubre de izquierda a derecha. */
function Printed({ children, delay = 0, className, as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'p' | 'span' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: 'inset(0 0% 0 0)' }}
      transition={{ duration: 0.55, delay, ease: [0.3, 0, 0.2, 1] }}
    >
      {children}
    </M>
  )
}

/** Hoja de papel que se apoya sobre la mesa al entrar en vista. */
function Sheet({ children, className = '', tilt = 0.3, folio }: { children: ReactNode; className?: string; tilt?: number; folio: string }) {
  return (
    <motion.div
      className={`v6-sheet ${className}`}
      data-folio={`EC · ${folio}`}
      initial={{ y: 56, rotate: tilt * 4, opacity: 0 }}
      whileInView={{ y: 0, rotate: tilt, opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={spring}
    >
      {children}
    </motion.div>
  )
}

function SecHead({ no, title, aside }: { no: string; title: string; aside?: ReactNode }) {
  return (
    <header className="v6-sechead">
      <span className="no">{no}</span>
      <h2>{title}</h2>
      {aside && <span className="aside">{aside}</span>}
    </header>
  )
}

export default function Mesa() {
  const { c, t, lang, toggle } = useLang()
  const reduce = useReducedMotion()
  const wide = useMedia('(min-width: 901px)')
  const mapWide = useMedia('(min-width: 1080px)')
  const vw = useWidth()
  const [view, setView] = useState<{ p: Project; i: number } | null>(null)
  const [copied, setCopied] = useState(false)
  const [ticket, setTicket] = useState(0)
  const today = new Date().toISOString().slice(0, 10)
  const year = new Date().getFullYear()
  const folderSize = vw < 420 ? 1.02 : vw < 1000 ? 1.25 : vw < 1200 ? 1.12 : 1.3
  const ticketW = Math.min(460, vw - 56)

  const marker = (s: string) => (
    <Highlighter action="highlight" color="rgba(240,206,88,.62)" isView padding={2} animationDuration={900}>
      <b>{s}</b>
    </Highlighter>
  )

  const [active, setActive] = useState('')
  useEffect(() => {
    const ids = ['perfil', 'stack', 'experiencia', 'proyectos', 'contacto']
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
        else if (window.scrollY < 300) setActive('')
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // En pantallas angostas la barra se desplaza sola hasta el rótulo activo
  useEffect(() => {
    const navEl = document.querySelector<HTMLElement>('.v6-nav')
    const cur = navEl?.querySelector<HTMLElement>('[aria-current]')
    if (!navEl || !cur || navEl.scrollWidth <= navEl.clientWidth) return
    navEl.scrollTo({ left: cur.offsetLeft - (navEl.clientWidth - cur.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, reduce])

  const nav: [string, string][] = [
    ['#perfil', c.nav.profile],
    ['#stack', c.nav.stack],
    ['#experiencia', c.nav.experience],
    ['#proyectos', c.nav.projects],
    ['#contacto', c.nav.contact],
  ]

  return (
    <div className="v6" id="top">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />

      {/* ── Barra fija: rótulos Dymo pegados en la plancha ── */}
      <div className="v6-top">
        <a className="v6-dymo red" href="#top" aria-label="Enrique Chyrnia — inicio">E·CHYRNIA</a>
        <nav className="v6-nav" aria-label={t({ en: 'Sections', es: 'Secciones' })}>
          {nav.map(([href, label]) => (
            <a key={href} className="v6-dymo" href={href} aria-current={active === href.slice(1) ? 'location' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="v6-dymo lang"
          onClick={toggle}
          aria-label={lang === 'en' ? 'Cambiar el sitio a español' : 'Switch the site to English'}
        >
          {lang === 'en' ? 'ES' : 'EN'}
        </button>
      </div>

      {/* ── CARÁTULA: hoja de papel continuo sobre la plancha ── */}
      <motion.header
        className="v6-cover v6-paper"
        initial={reduce ? false : { y: 90, opacity: 0, rotate: 0.8 }}
        animate={{ y: 0, opacity: 1, rotate: -0.35 }}
        transition={{ type: 'spring', stiffness: 70, damping: 16, mass: 1.1 }}
      >
        <div className="v6-cover-in" data-folio="EC · 00">
          <dl className="v6-jobhead">
            <div><dt>JOB</dt><dd>{c.hero.job}</dd></div>
            <div><dt>{c.hero.area}</dt><dd>Backend · APIs</dd></div>
            <div><dt>{c.hero.date}</dt><dd>{today}</dd></div>
          </dl>
          <div className="v6-cover-grid">
            <div className="v6-cover-text">
              <h1 className="v6-name" aria-label="Enrique Chyrnia">
                <Printed delay={0.35}>ENRIQUE</Printed>
                <Printed delay={0.6}>CHYRNIA</Printed>
              </h1>
              <Printed as="p" className="v6-role" delay={0.85}>{c.hero.role}</Printed>
              <motion.p
                className="v6-lead"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.5 }}
              >
                <Rich text={c.hero.lead} hl={marker} />
              </motion.p>
              <ul className="v6-facts">
                {c.hero.facts.map((f, i) => (
                  <motion.li
                    key={f.k}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.25 + i * 0.12 }}
                  >
                    <b>{f.k}</b>
                    <span>{f.v}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.figure
              className="v6-photo"
              initial={reduce ? false : { y: -70, rotate: -9, opacity: 0 }}
              animate={{ y: 0, rotate: 2.2, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.55 }}
              whileHover={{ rotate: 0.6, y: -4 }}
            >
              <svg className="clip" viewBox="0 0 34 76" aria-hidden="true">
                <path d="M9 22 v34 a8 8 0 0 0 16 0 V14 a11 11 0 0 0 -22 0 v44" fill="none" stroke="#8f979c" strokeWidth="4" strokeLinecap="round" />
                <path d="M9 22 v34 a8 8 0 0 0 16 0 V14" fill="none" stroke="#e3e7ea" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <img src={PORTRAIT} alt={c.hero.photoAlt} width={900} height={1199} />
              <figcaption>{c.hero.photoCaption}</figcaption>
            </motion.figure>
          </div>
          <motion.span
            className="v6-stamp-hero"
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0, scale: 2.6, rotate: -14 }}
            animate={{ opacity: 0.9, scale: 1, rotate: -7 }}
            transition={{ type: 'spring', stiffness: 600, damping: 22, delay: 1.6 }}
          >
            API-FIRST
          </motion.span>
        </div>
      </motion.header>

      {/* ── 01 PERFIL: carta ── */}
      <section id="perfil" className="v6-sec">
        <SecHead no="DOC. 01" title={c.profile.title} />
        <Sheet tilt={0.25} folio="01">
          <div className="v6-letter">
            <div className="body">
              <p className="lede">{PROFILE_INTRO[lang]}</p>
              <p className="team">{PROFILE_TEAM[lang]}</p>
            </div>
            <div className="v6-pcards">
              {PROFILE_CARDS.map((card, i) => {
                const href = card.link?.to === 'experience' ? '#experiencia' : c.projects.items.find((p) => p.id === 'emurv')?.href
                return (
                  <motion.article
                    key={card.id}
                    className="v6-pcard"
                    aria-labelledby={`v6-pc-${card.id}`}
                    initial={{ y: 18, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ type: 'spring', stiffness: 170, damping: 20, delay: 0.08 * i }}
                  >
                    <h3 id={`v6-pc-${card.id}`}>{card.title[lang]}</h3>
                    <p>
                      {card.text[lang].split(/(RISC-V)/).map((part, k) =>
                        part === 'RISC-V' ? <span key={k} className="whitespace-nowrap">{part}</span> : part,
                      )}
                    </p>
                    {card.link && href && (
                      <a className="go" href={href}>
                        {card.link.label[lang]} <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </motion.article>
                )
              })}
            </div>
          </div>
        </Sheet>
      </section>

      {/* ── 02 STACK: mapa de sistema en papel de dibujo ── */}
      <section id="stack" className="v6-sec">
        <SecHead no="DWG. 02" title={STACK_TITLE[lang]} aside={t({ en: 'System map', es: 'Mapa de sistema' })} />
        <Sheet className="v6-draft" tilt={-0.2} folio="02">
          <SystemMap wide={mapWide} />
        </Sheet>
      </section>

      {/* ── 03 EXPERIENCIA: formulario + post-it ── */}
      <section id="experiencia" className="v6-sec">
        <SecHead no="DOC. 03" title={c.experience.title} />
        <Sheet tilt={-0.35} folio="03">
          <div className="v6-form">
            <div><small>{t({ en: 'Company', es: 'Empresa' })}</small><span>{c.experience.company}</span></div>
            <div><small>{t({ en: 'Role', es: 'Puesto' })}</small><span>{c.experience.role}</span></div>
            <div><small>{t({ en: 'Period', es: 'Período' })}</small><span>{c.experience.dates}</span></div>
          </div>
          <div className="v6-exp">
            <div>
              <p className="m-0 max-w-[64ch]"><Rich text={c.experience.note} /></p>
              <ul className="v6-checks">
                {c.experience.tags.map((tg, i) => (
                  <li key={tg}>
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                      <rect x="1" y="1" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <motion.path
                        d="M4 9.5 L7.5 13 L14.5 3.5"
                        fill="none"
                        stroke="#2c4f86"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35 + i * 0.22, duration: 0.35 }}
                      />
                    </svg>
                    {tg}
                  </li>
                ))}
              </ul>
              <a className="v6-btn ink mt-7" href={c.experience.href}>
                {c.experience.cta.replace(' →', '')}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="v6-exp-side">
            <motion.div
              className="v6-app"
              initial={{ y: 30, rotate: 3, opacity: 0 }}
              whileInView={{ y: 0, rotate: 0.8, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 140, damping: 15, delay: 0.15 }}
            >
              <span className="staple" aria-hidden="true" />
              <span className="k">{t({ en: 'Attachment · the app I work on', es: 'Adjunto · la app en la que trabajo' })}</span>
              <div className="id">
                <img className="icon" src="/media/v6/chambito-icon.svg" alt="" width={56} height={56} />
                <div>
                  <img className="word" src="/media/v6/chambito-logotipo.png" alt="Chambito" width={150} height={22} />
                  <span className="by">Mas Que Bien Service</span>
                </div>
              </div>
              <div className="stores">
                <a className="v6-store" href="https://apps.apple.com/py/app/chambito/id6793927577" target="_blank" rel="noopener" aria-label={t({ en: 'Chambito on the App Store', es: 'Chambito en App Store' })}>
                  <AppleIcon />
                  <span><small>{t({ en: 'Download on the', es: 'Descargar en' })}</small>App Store</span>
                </a>
                <a className="v6-store" href="https://play.google.com/store/apps/details?id=com.masquebienservice.chambito" target="_blank" rel="noopener" aria-label={t({ en: 'Chambito on Google Play', es: 'Chambito en Google Play' })}>
                  <GooglePlayIcon />
                  <span><small>{t({ en: 'Get it on', es: 'Disponible en' })}</small>Google Play</span>
                </a>
              </div>
            </motion.div>
            <motion.aside
              className="v6-postit"
              initial={{ rotate: -12, y: -26, opacity: 0 }}
              whileInView={{ rotate: -1.6, y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.3 }}
            >
              <span className="v6-tape" aria-hidden="true" />
              {c.experience.disclaimer}
            </motion.aside>
            </div>
          </div>
        </Sheet>
      </section>

      {/* ── 04 PROYECTOS: carpetas con pantallas reales ── */}
      <section id="proyectos" className="v6-sec">
        <SecHead no="DOC. 04" title={c.projects.title} />
        <p className="v6-hint">
          {wide
            ? t({
                en: 'Hover a folder to peek inside, click it to spread the screens, then pick any screen to see it full size.',
                es: 'Pasá el mouse para espiar la carpeta, hacé clic para desplegar las pantallas y elegí cualquiera para verla en grande.',
              })
            : t({
                en: 'Tap a folder to spread the screens, then tap any screen to see it full size.',
                es: 'Tocá una carpeta para desplegar las pantallas y tocá cualquiera para verla en grande.',
              })}
        </p>
        <div className="v6-folders">
          {c.projects.items.map((p, i) => {
            const screens = SCREENS[p.id]
            return (
              <article className="v6-fslot" key={p.id} aria-labelledby={`v6-p-${p.id}`}>
                <div className="col">
                <div className="stage">
                  <Folder
                    label={p.name}
                    color={['#c9ae72', '#7b8f6a', '#a35a43'][i]}
                    paperColor="#f7f2e5"
                    size={folderSize}
                    tabPosition={(['left', 'center', 'right'] as const)[i]}
                    theme="dark"
                    layout="spread"
                    zoomOnClick={false}
                    items={screens.map((s) => ({ image: s.thumb[lang], alt: s.alt[lang], title: s.title[lang] }))}
                    onItemClick={(_, index) => setView({ p, i: index })}
                  />
                </div>
                <div className="v6-label">
                  <span className={`v6-stamp ${p.tone}`}>{p.stamp}</span>
                  <h3 id={`v6-p-${p.id}`}>{p.name}</h3>
                  <p>{p.role}</p>
                  <div className="actions">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button type="button" className="v6-btn ink" onClick={() => setView({ p, i: 0 })}>
                          <Images size={16} aria-hidden="true" />
                          {t({ en: 'Screens', es: 'Pantallas' })} · {screens.length}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>{t({ en: 'Opens the first screen; use ← → to browse', es: 'Abre la primera pantalla; usá ← → para recorrerlas' })}</TooltipContent>
                    </Tooltip>
                    <a className="v6-btn line" href={p.href}>
                      {c.projects.cta.replace(' →', '')}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <Viewer project={view?.p ?? null} start={view?.i ?? 0} onClose={() => setView(null)} />

      {/* ── CONTACTO: ticket con talón ── */}
      <section id="contacto" className="v6-sec">
        <div className="v6-contact">
          <div>
            <h2>{c.contact.title}</h2>
            <p>{c.contact.p}</p>
            <ul className="v6-links">
              <li><span>Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><span>LinkedIn</span><a href={LINKEDIN} target="_blank" rel="noopener">{LINKEDIN_LABEL}</a></li>
            </ul>
            <p className="v6-copied" aria-live="polite">
              {copied && (
                <>
                  {t({ en: 'Email copied to the clipboard ✓', es: 'Email copiado al portapapeles ✓' })}
                  <button
                    type="button"
                    className="v6-reprint"
                    onClick={() => {
                      setCopied(false)
                      setTicket((k) => k + 1)
                    }}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    {t({ en: 'New ticket', es: 'Otro ticket' })}
                  </button>
                </>
              )}
            </p>
          </div>
          <motion.div
            className="v6-ticket"
            key={ticket}
            initial={{ y: -40, rotate: -6, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 140, damping: 14 }}
          >
            <TearTicket
              width={ticketW}
              height={224}
              stubSize={ticketW < 400 ? 96 : 120}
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
                <div className="flex h-full flex-col items-center justify-center gap-1.5 text-[#fbf6ea]">
                  <span className="font-[family-name:var(--font-cond)] text-[12px] font-semibold tracking-[0.22em] uppercase">
                    {t({ en: 'Tear', es: 'Arrancar' })}
                  </span>
                  <span className="text-[22px] leading-none" aria-hidden="true">✂</span>
                </div>
              }
            >
              <div className="v6-tk">
                <span className="k">{t({ en: 'Admit one · contact', es: 'Pase · contacto' })}</span>
                <div>
                  <span className="k">Email</span>
                  <div className="v">{EMAIL}</div>
                  <span className="k mt-2 block">LinkedIn</span>
                  <div className="v sm">{LINKEDIN_LABEL}</div>
                </div>
                <span className="k">{c.contact.row}</span>
              </div>
            </TearTicket>
          </motion.div>
        </div>
      </section>

      <footer className="v6-foot">
        <span>*** END OF JOB ***</span>
        <span>© {year} Enrique Chyrnia</span>
        <a href="#top">{t({ en: 'Back to top ↑', es: 'Volver arriba ↑' })}</a>
      </footer>
    </div>
  )
}
