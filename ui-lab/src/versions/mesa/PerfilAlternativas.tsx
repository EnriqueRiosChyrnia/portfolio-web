import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedList } from '@/components/ui/animated-list'
import { MagicCard } from '@/components/ui/magic-card'
import { BorderBeam } from '@/components/ui/border-beam'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { PORTRAIT } from '@/content'
import { useLang } from '@/lib/i18n'
import { PROFILE_CARDS, PROFILE_INTRO, PROFILE_TEAM, type ProfileCard } from './profile'
import { ProfileLetter } from './ProfileLetter'
import './mesa.css'
import './perfil-alt.css'

/* Comparación de cuatro presentaciones de «Quién soy y cómo trabajo».
   El contenido es el mismo en todas (profile.ts); solo cambia la presentación. */

function useLinks() {
  const { c } = useLang()
  const emurv = c.projects.items.find((p) => p.id === 'emurv')?.href
  return (card: ProfileCard) => (card.link?.to === 'experience' ? '/mesa#experiencia' : emurv)
}

/** Mantiene «RISC-V» en una sola línea */
const nb = (s: string) => s.split(/(RISC-V)/).map((p, k) => (p === 'RISC-V' ? <span key={k} className="whitespace-nowrap">{p}</span> : p))

function Head({ title }: { title: string }) {
  return (
    <header className="v6-sechead">
      <span className="no">DOC. 01</span>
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

/* ── ACTUAL: lo que hoy está en el home ─────────────────────────────── */
function Actual() {
  const { c, lang } = useLang()
  const href = useLinks()
  return (
    <div className="pa-sec">
      <Head title={c.profile.title} />
      <div className="v6-sheet" data-folio="EC · 01">
        <div className="v6-letter">
          <div className="body">
            <p className="lede">{PROFILE_INTRO[lang]}</p>
            <p className="team">{PROFILE_TEAM[lang]}</p>
          </div>
          <div className="v6-pcards">
            {PROFILE_CARDS.map((card) => (
              <article key={card.id} className="v6-pcard">
                <h3>{card.title[lang]}</h3>
                <p>{nb(card.text[lang])}</p>
                {card.link && <a className="go" href={href(card)}>{card.link.label[lang]} <span aria-hidden="true">→</span></a>}
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── A · CARTA CON FOTO (componente compartido con el home) ── */
function CartaConFoto() {
  const { c } = useLang()
  return (
    <div className="pa-sec">
      <Head title={c.profile.title} />
      <div className="v6-sheet pa-a" data-folio="EC · 01">
        <ProfileLetter experienceHref="/mesa#experiencia" />
      </div>
    </div>
  )
}

/* ── B · CONVERSACIÓN: lo que contaría en una charla, mensaje a mensaje ── */
function Conversacion() {
  const { c, lang } = useLang()
  const href = useLinks()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '-120px' })
  const [replay, setReplay] = useState(0)

  const me = (key: string, body: ReactNode, big = false) => (
    <div key={key} className="pa-b-row me">
      <img className="pa-b-avatar" src={PORTRAIT} alt="" />
      <div className={`pa-b-bubble ${big ? 'big' : ''}`}>{body}</div>
    </div>
  )
  const topic = (key: string, text: string) => (
    <div key={key} className="pa-b-row you">
      <div className="pa-b-topic">{text}</div>
    </div>
  )
  const messages = [
    me('intro', <p>{PROFILE_INTRO[lang]}</p>, true),
    me('team', <p>{PROFILE_TEAM[lang]}</p>),
    ...PROFILE_CARDS.flatMap((card) => [
      topic(`${card.id}-q`, card.title[lang]),
      me(
        `${card.id}-a`,
        <>
          <p>{nb(card.text[lang])}</p>
          {card.link && (
            <a className="go" href={href(card)}>
              {card.link.label[lang]} <span aria-hidden="true">→</span>
            </a>
          )}
        </>,
      ),
    ]),
  ]

  return (
    <div className="pa-sec">
      <Head title={c.profile.title} />
      <div className="v6-sheet pa-b" data-folio="EC · 01">
        <div className="pa-b-who">
          <img src={PORTRAIT} alt="" />
          <div>
            <b>Enrique Chyrnia</b>
            <span>{c.hero.role}</span>
          </div>
          {!reduce && seen && (
            <button type="button" className="pa-b-replay" onClick={() => setReplay((r) => r + 1)}>
              ↺ {lang === 'es' ? 'Repetir' : 'Replay'}
            </button>
          )}
        </div>
        <div ref={ref} className="pa-b-thread">
          {reduce ? (
            <div className="pa-b-static">{messages}</div>
          ) : seen ? (
            <AnimatedList key={replay} delay={700} className="pa-b-list flex-col-reverse items-stretch gap-3.5">
              {messages}
            </AnimatedList>
          ) : (
            <div className="pa-b-placeholder" aria-hidden="true" />
          )}
        </div>
      </div>
    </div>
  )
}

/* ── C · MESA CON LÁMPARA: mosaico sobre la plancha, una luz cálida sigue al cursor ── */
function MesaConLampara() {
  const { c, lang } = useLang()
  const href = useLinks()
  const lamp = {
    gradientSize: 260,
    gradientColor: 'rgba(240, 206, 88, 0.22)',
    gradientOpacity: 1,
    gradientFrom: '#a8322a',
    gradientTo: '#f0ce58',
  }
  return (
    <div className="pa-sec">
      <Head title={c.profile.title} />
      <div className="pa-c">
        <MagicCard {...lamp} className="pa-c-tile intro">
          <div className="pa-c-intro">
            <img src={PORTRAIT} alt={c.hero.photoAlt} />
            <p>{PROFILE_INTRO[lang]}</p>
          </div>
        </MagicCard>
        <MagicCard {...lamp} className="pa-c-tile team">
          <p className="pa-c-team">{PROFILE_TEAM[lang]}</p>
        </MagicCard>
        {PROFILE_CARDS.map((card) => (
          <MagicCard key={card.id} {...lamp} className={`pa-c-tile card ${card.id}`}>
            <article className="pa-c-card">
              <h3>{card.title[lang]}</h3>
              <p>{nb(card.text[lang])}</p>
              {card.link && (
                <a className="go" href={href(card)}>
                  {card.link.label[lang]} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </article>
            {card.id === 'chambito' && <BorderBeam size={90} duration={9} colorFrom="#a8322a" colorTo="#f0ce58" borderWidth={2} />}
          </MagicCard>
        ))}
      </div>
    </div>
  )
}

export default function PerfilAlternativas() {
  const { lang } = useLang()
  const es = lang === 'es'
  const [cur, setCur] = useState('actual')
  const items = [
    { id: 'actual', code: '0', label: es ? 'Actual' : 'Current' },
    { id: 'alt-a', code: 'A', label: es ? 'Carta con foto' : 'Letter with photo' },
    { id: 'alt-b', code: 'B', label: es ? 'Conversación' : 'Conversation' },
    { id: 'alt-c', code: 'C', label: es ? 'Mesa con lámpara' : 'Desk lamp' },
  ]
  useEffect(() => {
    const io = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    items.forEach((it) => { const el = document.getElementById(it.id); if (el) io.observe(el) })
    return () => io.disconnect()
  })
  useEffect(() => { document.title = 'Quién soy · 4 alternativas — UI Lab' }, [])

  return (
    <div className="v6 pa">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />
      <nav className="pa-nav" aria-label="Alternativas">
        <span className="pa-nav-t">{es ? 'Quién soy · comparar' : 'Who I am · compare'}</span>
        {items.map((it) => (
          <a key={it.id} href={`#${it.id}`} className="v6-dymo" aria-current={cur === it.id ? 'true' : undefined}>
            {it.code} · {it.label}
          </a>
        ))}
      </nav>

      <p className="pa-intro">
        {es
          ? 'Mismo contenido en las cuatro; solo cambia la presentación. Bajá o usá los rótulos para comparar una a una.'
          : 'Same content in all four; only the presentation changes. Scroll or use the labels to compare them one by one.'}
      </p>

      <Band id="actual" code="0" name={es ? 'Actual (en el home)' : 'Current (on the home)'} idea={es ? 'Dos párrafos y tres tarjetas abiertas, sobre la hoja de papel.' : 'Two paragraphs and three open cards on the paper sheet.'} tools={['Motion']}>
        <Actual />
      </Band>
      <Band
        id="alt-a"
        code="A"
        name={es ? 'Carta con foto' : 'Letter with photo'}
        idea={es ? 'Tu retrato sujeto a la carta, inclinándose hacia quien lee; la presentación se enfoca palabra por palabra y cierra con tu firma. Las tarjetas son fichas con pestaña de color, los mismos tonos de las carpetas de proyectos.' : 'Your portrait clipped to the letter, tilting towards the reader; the introduction comes into focus word by word and ends with your signature. The cards are tabbed index cards in the same colours as the project folders.'}
        tools={['TiltedCard · React Bits', 'BlurText · React Bits', 'Motion']}
      >
        <CartaConFoto />
      </Band>
      <Band
        id="alt-b"
        code="B"
        name={es ? 'Conversación' : 'Conversation'}
        idea={es ? 'Lo mismo que contarías en una charla cara a cara: tus mensajes llegan de a uno, y cada tema de las tarjetas aparece como pregunta del lector con tu respuesta.' : 'What you would say in a face-to-face chat: your messages arrive one by one, and each card topic shows up as the reader’s prompt with your answer.'}
        tools={['Animated List · Magic UI', 'Motion']}
      >
        <Conversacion />
      </Band>
      <Band
        id="alt-c"
        code="C"
        name={es ? 'Mesa con lámpara' : 'Desk lamp'}
        idea={es ? 'Un mosaico más audaz directamente sobre la plancha: foto y presentación en grande, y una luz cálida que sigue al cursor como una lámpara de escritorio. Un haz recorre el borde de tu trabajo actual.' : 'A bolder mosaic straight on the cutting mat: photo and introduction in large type, and a warm light that follows the cursor like a desk lamp. A beam runs along the edge of your current work.'}
        tools={['Magic Card · Magic UI', 'Border Beam · Magic UI', 'Motion']}
      >
        <MesaConLampara />
      </Band>
      <footer className="pa-foot">UI Lab · {es ? 'prueba de presentación, no aplicada al home' : 'presentation test, not applied to the home'}</footer>
    </div>
  )
}
