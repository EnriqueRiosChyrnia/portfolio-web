import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Check, Mail } from 'lucide-react'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { File, Folder, Tree } from '@/components/ui/file-tree'
import { AnimatedSpan, Terminal } from '@/components/ui/terminal'
import { EMAIL, LINKEDIN } from '@/content'
import { useLang } from '@/lib/i18n'
import { Logo, Stores } from '@/versions/mesa/ChambitoCard'
import { ArchMap } from './ArchMap'
import { StateFlow } from './StateFlow'
import { ReviewQueue } from './ReviewQueue'
import { ARCH, CHAMBITO, CLOSE, HERO, INSIDE, META, NAV, PANEL, SHIP, SIGNUP, STACK } from './content'
import '@/versions/mesa/mesa.css'
import '@/versions/mesa/chambito.css'
import './caso.css'

/* Caso Chambito · experiencia laboral en Mas Que Bien Service.
   Mismo material que el HOME 06 «Mesa de trabajo»: plancha verde, hojas de papel, rótulos Dymo.
   Recursos de Magic UI (vía shadcn): animated-beam (arquitectura), file-tree (un servicio por dentro), terminal (corrida de pruebas). */

const HOME = import.meta.env.DEV ? '/mesa' : './'
const spring = { type: 'spring', stiffness: 110, damping: 18 } as const

function Sheet({ children, className = '', tilt = 0.3, folio, still = false }: { children: ReactNode; className?: string; tilt?: number; folio: string; still?: boolean }) {
  // La portada no entra animada: tiene que estar a la vista apenas carga la página.
  if (still) return <div className={`v6-sheet ${className}`} data-folio={`EC · ${folio}`} style={{ rotate: `${tilt}deg` }}>{children}</div>
  return (
    <motion.div
      className={`v6-sheet ${className}`}
      data-folio={`EC · ${folio}`}
      initial={{ y: 48, rotate: tilt * 4, opacity: 0 }}
      whileInView={{ y: 0, rotate: tilt, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={spring}
    >
      {children}
    </motion.div>
  )
}

function SecHead({ no, title, aside }: { no: string; title: string; aside?: string }) {
  return (
    <header className="v6-sechead">
      <span className="no">{no}</span>
      <h2>{title}</h2>
      {aside && <span className="aside">{aside}</span>}
    </header>
  )
}

function useActive(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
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
  }, [ids])
  return active
}

const NAV_IDS = NAV.map((n) => n.id)

export default function Caso() {
  const { lang, t, toggle } = useLang()
  const reduce = useReducedMotion()
  const active = useActive(NAV_IDS)
  const [focus, setFocus] = useState<string | null>(null)
  const T = INSIDE.tree

  useEffect(() => { document.title = META.title[lang] }, [lang])

  return (
    <div className="v6 caso" id="top">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />

      <div className="v6-top">
        <a className="v6-dymo red" href={HOME} aria-label={t({ en: 'Back to the portfolio', es: 'Volver al portafolio' })}>
          <ArrowLeft size={13} aria-hidden="true" className="cs-back" /> E·CHYRNIA
        </a>
        <nav className="v6-nav" aria-label={t({ en: 'Sections', es: 'Secciones' })}>
          {NAV.map((n) => (
            <a key={n.id} className="v6-dymo" href={`#${n.id}`} aria-current={active === n.id ? 'location' : undefined}>
              {n.label[lang]}
            </a>
          ))}
        </nav>
        <button type="button" className="v6-dymo lang" onClick={toggle} aria-label={lang === 'en' ? 'Cambiar el sitio a español' : 'Switch the site to English'}>
          {lang === 'en' ? 'ES' : 'EN'}
        </button>
      </div>

      <main>
        {/* ── Portada del expediente ── */}
        <header className="v6-sec cs-hero">
          <Sheet className="cs-cover" tilt={-0.25} folio="00" still>
            <div className="cs-cover-main">
              <p className="ch-meta">{HERO.kicker[lang]}</p>
              <h1 className="cs-h1">
                <span className="sr-only">Chambito · </span>
                <span className="ch-role big">{CHAMBITO.role[lang]}</span>
              </h1>
              <p className="cs-contrib">{CHAMBITO.contribution[lang]}</p>
              <dl className="cs-facts">
                {HERO.facts.map((f) => (
                  <div key={f.k.en}><dt>{f.k[lang]}</dt><dd>{f.v[lang]}</dd></div>
                ))}
              </dl>
            </div>
            <aside className="cs-app" aria-label={t({ en: 'The app', es: 'La app' })}>
              <Logo />
              <p className="ch-product">{CHAMBITO.product[lang]}</p>
              <Stores />
            </aside>
            <span className="v6-stamp cs-stamp" aria-hidden="true">{HERO.stamp[lang]}</span>
          </Sheet>
        </header>

        {/* ── DWG. 01 · Arquitectura ── */}
        <section id="arquitectura" className="v6-sec">
          <SecHead no={ARCH.no} title={ARCH.title[lang]} aside={ARCH.aside[lang]} />
          <Sheet className="v6-draft cs-draft" tilt={0.15} folio="01">
            <ArchMap focus={focus} />
          </Sheet>
          <p className="cs-hint">{ARCH.hint[lang]}</p>
          <div className="cs-decisions" onMouseLeave={() => setFocus(null)}>
            {ARCH.decisions.map((d, i) => (
              <motion.button
                key={d.id}
                type="button"
                className={`cs-dec ${focus === d.id ? 'on' : ''}`}
                aria-pressed={focus === d.id}
                onMouseEnter={() => setFocus(d.id)}
                onFocus={() => setFocus(d.id)}
                onBlur={() => setFocus(null)}
                onClick={() => setFocus((f) => (f === d.id ? null : d.id))}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ ...spring, delay: i * 0.06 }}
              >
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <span className="t">{d.title[lang]}</span>
                <span className="b">{d.body[lang]}</span>
              </motion.button>
            ))}
          </div>
          <div className="v6-postit cs-postit">
            <span className="v6-tape" aria-hidden="true" />
            <strong>{ARCH.note.title[lang]}</strong>
            <p>{ARCH.note.body[lang]}</p>
          </div>
        </section>

        {/* ── DWG. 02 · Un servicio por dentro ── */}
        <section className="v6-sec" aria-labelledby="adentro-title">
          <header className="v6-sechead">
            <span className="no">{INSIDE.no}</span>
            <h2 id="adentro-title">{INSIDE.title[lang]}</h2>
            <span className="aside">{INSIDE.aside[lang]}</span>
          </header>
          <Sheet className="cs-inside" tilt={-0.2} folio="02">
            <div className="cs-tree">
              <Tree
                key={lang}
                className="cs-tree-root"
                initialExpandedItems={['ctx', 'web', 'app', 'infra', 'storage']}
                indicator
              >
                <Folder element={T.context[lang] + '/'} value="ctx">
                  <Folder element={T.web[lang] + '/'} value="web">
                    {T.webFiles.map((f, i) => <File key={i} value={`w${i}`}><p>{f[lang]}</p></File>)}
                  </Folder>
                  <Folder element={T.app[lang] + '/'} value="app">
                    {T.appFiles.map((f, i) => <File key={i} value={`a${i}`}><p>{f[lang]}</p></File>)}
                  </Folder>
                  <Folder element={T.infra[lang] + '/'} value="infra">
                    {T.infraFiles.map((f, i) => <File key={i} value={`i${i}`}><p>{f[lang]}</p></File>)}
                    <Folder element={T.storage[lang] + '/'} value="storage">
                      {T.storageFiles.map((f, i) => <File key={i} value={`s${i}`}><p>{f[lang]}</p></File>)}
                    </Folder>
                  </Folder>
                </Folder>
              </Tree>
            </div>
            <div className="cs-inside-text">
              <p className="lede">{INSIDE.p1[lang]}</p>
              <dl className="cs-legend">
                {INSIDE.legend.map((l) => (
                  <div key={l.k}><dt>{l.k}/</dt><dd>{l.v[lang]}</dd></div>
                ))}
              </dl>
              <p>{INSIDE.p2[lang]}</p>
            </div>
          </Sheet>
        </section>

        {/* ── DOC. 03 · Registro ── */}
        <section id="registro" className="v6-sec">
          <SecHead no={SIGNUP.no} title={SIGNUP.title[lang]} aside={SIGNUP.aside[lang]} />
          <Sheet className="cs-doc" tilt={0.2} folio="03">
            <p className="cs-lede">{SIGNUP.lede[lang]}</p>
            <StateFlow />
            <ul className="cs-points">
              {SIGNUP.points.map((p, i) => (
                <li key={i}><strong>{p.t[lang]}</strong><span>{p.d[lang]}</span></li>
              ))}
            </ul>
          </Sheet>
        </section>

        {/* ── DOC. 04 · Panel interno ── */}
        <section id="panel" className="v6-sec">
          <SecHead no={PANEL.no} title={PANEL.title[lang]} aside={PANEL.aside[lang]} />
          <Sheet className="cs-doc" tilt={-0.2} folio="04">
            <p className="cs-lede">{PANEL.lede[lang]}</p>
            <ReviewQueue />
            <ul className="cs-points two">
              {PANEL.points.map((p, i) => (
                <li key={i}><strong>{p.t[lang]}</strong><span>{p.d[lang]}</span></li>
              ))}
            </ul>
          </Sheet>
        </section>

        {/* ── FORM 05 · Antes de subir ── */}
        <section id="entrega" className="v6-sec">
          <SecHead no={SHIP.no} title={SHIP.title[lang]} aside={SHIP.aside[lang]} />
          <div className="cs-ship">
            <Sheet className="cs-form" tilt={0.15} folio="05">
              <p className="cs-lede">{SHIP.lede[lang]}</p>
              <table className="cs-table">
                <thead><tr><th scope="col">{SHIP.head[0][lang]}</th><th scope="col">{SHIP.head[1][lang]}</th><th scope="col"><span className="sr-only">OK</span></th></tr></thead>
                <tbody>
                  {SHIP.rows.map(([a, b], i) => (
                    <tr key={i}>
                      <th scope="row">{a[lang]}</th>
                      <td>{b[lang]}</td>
                      <td className="ok"><Check size={16} aria-label="OK" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Sheet>
            <div className="cs-term">
              <span className="cs-term-label">{SHIP.term.title[lang]}</span>
              <Terminal key={lang} className="cs-terminal" sequence={!reduce}>
                {SHIP.term.lines.map((l, i) => (
                  <AnimatedSpan key={i} className={i === 2 ? 'ok' : ''}>{`> ${l[lang]}`}</AnimatedSpan>
                ))}
                <AnimatedSpan className="note">{SHIP.term.note[lang]}</AnimatedSpan>
              </Terminal>
            </div>
          </div>
        </section>

        {/* ── INV. 06 · Stack ── */}
        <section className="v6-sec" aria-labelledby="stack-title">
          <header className="v6-sechead">
            <span className="no">{STACK.no}</span>
            <h2 id="stack-title">{STACK.title[lang]}</h2>
          </header>
          <div className="cs-stack">
            {STACK.groups.map((g, i) => (
              <motion.div
                key={g.t.en}
                className="v6-label cs-label"
                initial={reduce ? false : { opacity: 0, y: 20, rotate: i % 2 ? 1.2 : -1.2 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.6 : -0.6 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ ...spring, delay: i * 0.06 }}
              >
                <h3>{g.t[lang]}</h3>
                <ul>{g.items.map((it, j) => <li key={j}>{typeof it === 'string' ? it : it[lang]}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── Cierre y contacto ── */}
        <section id="contacto" className="v6-sec cs-close-sec">
          <Sheet className="cs-close" tilt={-0.15} folio="END">
            <h2 className="cs-close-h">{CLOSE.title[lang]}</h2>
            <ul className="cs-ready">
              {CLOSE.items.map((it, i) => <li key={i}><Check size={15} aria-hidden="true" />{it[lang]}</li>)}
            </ul>
            <p className="cs-contact-p">{CLOSE.contact[lang]}</p>
            <div className="ch-actions">
              <a className="v6-btn ink" href={`mailto:${EMAIL}`}><Mail size={16} aria-hidden="true" /> {CLOSE.email[lang]}</a>
              <a className="v6-btn line" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className="cs-backlink" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {CLOSE.back[lang]}</a>
            </div>
            <p className="cs-disc">{CLOSE.disc[lang]}</p>
          </Sheet>
        </section>
      </main>
    </div>
  )
}
