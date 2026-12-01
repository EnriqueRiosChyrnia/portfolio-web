import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, GraduationCap, Images, Pause, RotateCcw } from 'lucide-react'
import Folder from '@/components/Folder'
import TearTicket from '@/components/TearTicket'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { EMAIL, LINKEDIN, LINKEDIN_LABEL, type Project } from '@/content'
import { useLang } from '@/lib/i18n'
import { SCREENS } from './screens'
import { SystemMap } from './SystemMap'
import { STACK_TITLE } from './stack'
import { Opening } from './Opening'
import { CHAMBITO } from './chambito'
import { PROJECT_CARD, PROJECTS_INTRO, PROJECTS_TITLE } from './projects'
import { ChambitoCard } from './ChambitoCard'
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
  const mapWide = useMedia('(min-width: 1080px)')
  const vw = useWidth()
  const [view, setView] = useState<{ p: Project; i: number } | null>(null)
  // El visor se abre por código: guardamos el control que lo abrió (botón o miniatura) para devolverle el foco al cerrar.
  const opener = useRef<HTMLElement | null>(null)
  const openView = (p: Project, i: number) => {
    opener.current = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null
    setView({ p, i })
  }
  const closeView = () => {
    setView(null)
    const el = opener.current
    opener.current = null
    if (el) requestAnimationFrame(() => requestAnimationFrame(() => el.isConnected && el.focus({ preventScroll: true })))
  }
  const [copied, setCopied] = useState(false)
  const [ticket, setTicket] = useState(0)
  const year = new Date().getFullYear()
  const folderSize = vw < 420 ? 1.02 : vw < 1000 ? 1.25 : vw < 1200 ? 1.12 : 1.3
  const ticketW = Math.min(460, vw - 56)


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

      {/* ── APERTURA (opción C): ficha de identidad + «Quién soy y cómo trabajo» ── */}
      <Opening />

      {/* ── 02 STACK: mapa de sistema en papel de dibujo ── */}
      <section id="stack" className="v6-sec">
        <SecHead no="DWG. 02" title={STACK_TITLE[lang]} aside={t({ en: 'System map', es: 'Mapa de sistema' })} />
        <Sheet className="v6-draft" tilt={-0.2} folio="02">
          <SystemMap wide={mapWide} />
        </Sheet>
      </section>

      {/* ── 03 EXPERIENCIA: rol y aporte primero, con la app colgada al lado (ChambitoCard) ── */}
      <section id="experiencia" className="v6-sec">
        <SecHead no="DOC. 03" title={CHAMBITO.title[lang]} />
        <Sheet className="ch-c" tilt={-0.35} folio="03">
          <ChambitoCard />
        </Sheet>
      </section>

      {/* ── 04 PROYECTOS: carpetas con pantallas y diagramas reales (texto en projects.ts) ── */}
      <section id="proyectos" className="v6-sec">
        <SecHead no="DOC. 04" title={PROJECTS_TITLE[lang]} />
        <p className="v6-hint">{PROJECTS_INTRO[lang]}</p>
        <div className="v6-folders">
          {c.projects.items.map((p, i) => {
            const screens = SCREENS[p.id]
            const card = PROJECT_CARD[p.id]
            return (
              <article className="v6-fslot" key={p.id} aria-labelledby={`v6-p-${p.id}`}>
                <div className="col">
                <div className="stage">
                  <Folder
                    label={p.name}
                    toggleLabels={{
                      open: t({ en: `Open ${p.name} folder`, es: `Abrir carpeta de ${p.name}` }),
                      close: t({ en: `Close ${p.name} folder`, es: `Cerrar carpeta de ${p.name}` }),
                    }}
                    color={['#c9ae72', '#7b8f6a', '#a35a43'][i]}
                    paperColor="#f7f2e5"
                    size={folderSize}
                    tabPosition={(['left', 'center', 'right'] as const)[i]}
                    theme="dark"
                    layout="spread"
                    zoomOnClick={false}
                    items={screens.map((s) => ({ image: s.thumb[lang], alt: s.alt[lang], title: s.title[lang] }))}
                    onItemClick={(_, index) => openView(p, index)}
                  />
                </div>
                <div className="v6-label">
                  <h3 id={`v6-p-${p.id}`}>{p.name}</h3>
                  <span className={`v6-tag ${card.kind}`}>
                    {card.kind === 'paused' ? <Pause size={11} aria-hidden="true" /> : <GraduationCap size={13} aria-hidden="true" />}
                    {card.label[lang]}
                  </span>
                  <p>{card.desc[lang]}</p>
                  <div className="actions">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button type="button" className="v6-btn ink" onClick={() => openView(p, 0)}>
                          <Images size={16} aria-hidden="true" />
                          {t({ en: 'View gallery', es: 'Ver galería' })}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>{t({ en: `${screens.length} images · use ← → to browse`, es: `${screens.length} imágenes · usá ← → para recorrerlas` })}</TooltipContent>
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

      <Viewer project={view?.p ?? null} start={view?.i ?? 0} onClose={closeView} />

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
