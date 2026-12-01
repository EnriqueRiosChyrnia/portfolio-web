import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Highlighter } from '@/components/ui/highlighter'
import { MagicCard } from '@/components/ui/magic-card'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { useLang } from '@/lib/i18n'
import { CHAMBITO as K } from './chambito'
import './mesa.css'
import './perfil-alt.css'
import { ChambitoCard, Cta, Diagrams, Logo, Stores } from './ChambitoCard'
import './chambito-alt.css'

/* Tres maneras de ordenar la misma ficha «Experiencia en Chambito» (contenido en chambito.ts).
   Página de prueba. El dueño eligió C (01/12/2026): es ChambitoCard, la que usa el home. */

function Head({ title }: { title: string }) {
  return (
    <header className="v6-sechead">
      <span className="no">DOC. 03</span>
      <h2>{title}</h2>
    </header>
  )
}

function Band({ id, code, name, idea, tools, children }: { id: string; code: string; name: string; idea: string; tools: string[]; children: ReactNode }) {
  return (
    <section id={id} className="pa-band" aria-labelledby={`${id}-t`}>
      <div className="pa-band-head">
        <span className="pa-code">{code}</span>
        <div>
          <h1 id={`${id}-t`}>{name}</h1>
          <p>{idea}</p>
        </div>
        <ul className="pa-tools" aria-label="Componentes">
          {tools.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <div className="pa-stage">{children}</div>
    </section>
  )
}

/* ── A · Ficha y adjunto: el formato actual, ordenado ── */
function FichaAdjunto() {
  const { lang, t } = useLang()
  return (
    <div className="pa-sec">
      <Head title={K.title[lang]} />
      <div className="v6-sheet ch-a" data-folio="EC · 03">
        <div className="ch-a-form">
          <div className="role">
            <small>{t({ en: 'Role', es: 'Puesto' })}</small>
            <span>
              <Highlighter action="underline" color="#a8322a" strokeWidth={2} iterations={1} padding={1} isView>
                {K.role[lang]}
              </Highlighter>
            </span>
          </div>
          <div><small>{t({ en: 'Company', es: 'Empresa' })}</small><span>{K.company}</span></div>
          <div><small>{t({ en: 'Period', es: 'Período' })}</small><span>{K.dates[lang]}</span></div>
        </div>
        <div className="ch-a-body">
          <div className="ch-a-mine">
            <small className="ch-k">{t({ en: 'My part', es: 'Mi aporte' })}</small>
            <p className="ch-contrib">{K.contribution[lang]}</p>
            <div className="ch-actions">
              <Cta />
              <Diagrams />
            </div>
          </div>
          <motion.div
            className="ch-a-app"
            initial={{ y: 30, rotate: 3, opacity: 0 }}
            whileInView={{ y: 0, rotate: 0.8, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 140, damping: 15, delay: 0.15 }}
          >
            <span className="staple" aria-hidden="true" />
            <small className="ch-k">{t({ en: 'Attachment · the app', es: 'Adjunto · la app' })}</small>
            <Logo />
            <p className="ch-product">{K.product[lang]}</p>
            <Stores />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

/* ── B · Producto primero: la app y las tiendas abren la ficha ── */
function ProductoPrimero() {
  const { lang, t } = useLang()
  return (
    <div className="pa-sec">
      <Head title={K.title[lang]} />
      <div className="v6-sheet ch-b" data-folio="EC · 03">
        <MagicCard className="ch-b-product" gradientColor="#e8dcbc" gradientOpacity={0.7} gradientFrom="#a8322a" gradientTo="#2c4f86" gradientSize={260}>
          <div className="ch-b-inner">
            <Logo big />
            <div>
              <p className="ch-product">{K.product[lang]}</p>
              <Stores big magnet />
            </div>
          </div>
        </MagicCard>
        <div className="ch-b-job">
          <div className="ch-b-who">
            <small className="ch-k">{t({ en: 'My role', es: 'Mi rol' })}</small>
            <p className="ch-role">{K.role[lang]}</p>
            <p className="ch-meta">{K.company} · {K.dates[lang]}</p>
          </div>
          <div className="ch-b-mine">
            <p className="ch-contrib">{K.contribution[lang]}</p>
            <div className="ch-actions">
              <Cta />
              <Diagrams />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ChambitoAlternativas() {
  const { lang } = useLang()
  const es = lang === 'es'
  const [cur, setCur] = useState('alt-a')
  const items = [
    { id: 'alt-a', code: 'A', label: es ? 'Ficha y adjunto' : 'Form and attachment' },
    { id: 'alt-b', code: 'B', label: es ? 'Producto primero' : 'Product first' },
    { id: 'alt-c', code: 'C', label: es ? 'Rol y aporte primero' : 'Role and part first' },
  ]
  useEffect(() => {
    const io = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el) })
    return () => io.disconnect()
  })
  useEffect(() => { document.title = 'Chambito · 3 alternativas — UI Lab' }, [])

  return (
    <div className="v6 pa">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />
      <nav className="pa-nav" aria-label="Alternativas">
        <span className="pa-nav-t">{es ? 'Chambito · comparar' : 'Chambito · compare'}</span>
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} className="v6-dymo" aria-current={cur === it.id ? 'true' : undefined}>
            {it.code} · {it.label}
          </a>
        ))}
      </nav>
      <p className="pa-intro">
        {es
          ? 'Misma información, tres órdenes. Los enlaces funcionan: tiendas, caso y el desplegable «Sobre los diagramas». Cambiá el idioma con el botón de abajo.'
          : 'Same information, three orders. Links work: stores, case and the «About the diagrams» disclosure. Switch language with the button below.'}
      </p>
      <Band
        id="alt-a"
        code="A"
        name={es ? 'Ficha y adjunto' : 'Form and attachment'}
        idea={es ? 'El formato actual, ordenado: el puesto ocupa la fila del formulario y se subraya; mi aporte abre el cuerpo y la app va abrochada al costado.' : 'The current format, tidied: the role takes the form row and gets underlined; my part opens the body and the app is stapled alongside.'}
        tools={['Highlighter · Magic UI', 'Motion']}
      >
        <FichaAdjunto />
      </Band>
      <Band
        id="alt-b"
        code="B"
        name={es ? 'Producto primero' : 'Product first'}
        idea={es ? 'La app abre la ficha: logo grande y tiendas con atracción al cursor. Debajo, el rol y mi aporte en dos columnas.' : 'The app opens the card: large logo and stores that lean toward the cursor. Below, the role and my part in two columns.'}
        tools={['Magic Card · Magic UI', 'Magnet · React Bits']}
      >
        <ProductoPrimero />
      </Band>
      <Band
        id="alt-c"
        code="C"
        name={es ? 'Rol y aporte primero' : 'Role and part first'}
        idea={es ? 'El puesto sube como titular, mi aporte se enfoca palabra por palabra La app cuelga al lado y se arma sola: el ícono salta, el nombre se revela y entran las tiendas, que siguen al cursor. Se balancea con el cursor y con un toque.' : 'The role rises as the headline, my part focuses word by word The app hangs alongside and assembles itself: the icon pops, the name wipes in and the stores slide up and follow the cursor. It swings with the cursor and with a tap.'}
        tools={['Magnet · React Bits', 'Enfoque por palabra · patrón BlurText (React Bits)', 'Péndulo y entrada · Motion']}
      >
        <div className="pa-sec">
          <Head title={K.title[lang]} />
          <div className="v6-sheet ch-c" data-folio="EC · 03">
            <ChambitoCard />
          </div>
        </div>
      </Band>
      <p className="pa-foot">*** END OF JOB ***</p>
    </div>
  )
}
