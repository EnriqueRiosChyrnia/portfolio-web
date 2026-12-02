import type { ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react'
import { EMAIL, LINKEDIN } from '@/content'
import { useLang } from '@/lib/i18n'
import { CHAMBITO, CLOSE, DECISIONS, HERO, MATCH, PANEL, PLAN, SIGNUP, STACK, UI, type NodeId } from '../content'
import { Brand, DecisionItem, HOME, LangButton, Plan, Points, ReviewQueue, ShipTable, StateFlow, Stores, useActive, useDecision, useMedia, useTitle } from '../shared'
import './cuaderno.css'

/* Variante 2 · Cuaderno de ingeniería.
   El plano es la pieza central: cada decisión es una llamada numerada en el dibujo y una nota en el margen.
   En móvil la nota baja al lado del nodo que explica. Registro y Panel quedan como ejemplos del sistema.
   La tabla verde solo asoma en el perímetro de la hoja. */

const COLORS = { path: '#1b2d4f', a: '#2f5fa8', b: '#1b2d4f', alt: '#b3402f', altB: '#e08a3a' }
const NAV = [
  { id: 'plano', l: { en: 'Blueprint', es: 'Plano' } },
  { id: 'ejemplo-a', l: { en: 'Example A · Sign-up', es: 'Ejemplo A · Registro' } },
  { id: 'ejemplo-b', l: { en: 'Example B · Queue', es: 'Ejemplo B · Cola' } },
  { id: 'materiales', l: { en: 'Materials', es: 'Materiales' } },
]
const IDS = NAV.map((n) => n.id)

export default function Cuaderno() {
  const { lang, t } = useLang()
  useTitle({ en: 'Chambito case · Engineering notebook', es: 'Caso Chambito · Cuaderno de ingeniería' })
  const dec = useDecision()
  const narrow = useMedia('(max-width: 900px)')
  const active = useActive(IDS)

  // En móvil, cada nota se inserta debajo de su nodo ancla.
  const inline: Partial<Record<NodeId, ReactNode>> | undefined = narrow
    ? Object.fromEntries(DECISIONS.map((d, i) => [d.anchor, (
        <div key={d.id} className="cn-inline"><DecisionItem d={d} i={i} on={dec.sel === d.id} onSelect={dec.select} /></div>
      )]))
    : undefined

  return (
    <div className="k-root k-mat cn">
      <div className="cn-pad">
        <header className="cn-ruler">
          <a className="cn-back" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {UI.back[lang]}</a>
          <nav className="cn-nav" aria-label={UI.sections[lang]}>
            {NAV.map((n, i) => (
              <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? 'location' : undefined}><span>{i + 1}</span> {n.l[lang]}</a>
            ))}
          </nav>
          <LangButton className="cn-lang" />
        </header>

        <main>
          {/* Cajetín: qué es, quién, qué hago */}
          <section className="cn-title" aria-labelledby="cn-h1">
            <div className="cn-title-main">
              <p className="cn-kicker">{HERO.kicker[lang]} · {t({ en: 'Engineering notebook', es: 'Cuaderno de ingeniería' })}</p>
              <h1 id="cn-h1">{CHAMBITO.role[lang]}</h1>
              <p className="cn-contrib">{CHAMBITO.contribution[lang]}</p>
            </div>
            <div className="cn-title-app">
              <Brand size={48} />
              <p>{CHAMBITO.product[lang]}</p>
              <Stores />
            </div>
            <dl className="cn-block">
              {HERO.facts.map((f) => <div key={f.k.en}><dt>{f.k[lang]}</dt><dd>{f.v[lang]}</dd></div>)}
              <div><dt>{t({ en: 'Sheet', es: 'Hoja' })}</dt><dd>1 / 4</dd></div>
            </dl>
          </section>

          {/* Plano con llamadas y notas al margen */}
          <section id="plano" className="cn-sec" aria-labelledby="cn-plano">
            <header className="cn-head"><span className="no">1</span><h2 id="cn-plano">{PLAN.title[lang]}</h2></header>
            <div className="cn-drawing">
              <div className="cn-sheet">
                <Plan focus={dec.focus} colors={COLORS} badges onBadge={dec.select} after={inline} />
              </div>
              {!narrow && (
                <aside className="cn-margin" aria-label={t({ en: 'Margin notes', es: 'Notas al margen' })}>
                  <p className="cn-hint">{UI.pick[lang]}</p>
                  {DECISIONS.map((d, i) => (
                    <DecisionItem key={d.id} d={d} i={i} on={dec.sel === d.id} onSelect={dec.select} onPreview={dec.setPeek} />
                  ))}
                </aside>
              )}
            </div>
            <aside className="cn-annot">
              <span className="mark" aria-hidden="true">✎</span>
              <div><strong>{MATCH.title[lang]}</strong><p>{MATCH.body[lang]}</p></div>
            </aside>
          </section>

          {/* Ejemplos del sistema */}
          <section id="ejemplo-a" className="cn-sec" aria-labelledby="cn-a">
            <header className="cn-head"><span className="no">2</span><h2 id="cn-a"><small>{t({ en: 'Example A', es: 'Ejemplo A' })}</small>{SIGNUP.title[lang]}</h2></header>
            <p className="cn-lede">{SIGNUP.lede[lang]}</p>
            <StateFlow />
            <Points items={SIGNUP.points} className="cn-points" />
          </section>

          <section id="ejemplo-b" className="cn-sec" aria-labelledby="cn-b">
            <header className="cn-head"><span className="no">3</span><h2 id="cn-b"><small>{t({ en: 'Example B', es: 'Ejemplo B' })}</small>{PANEL.title[lang]}</h2></header>
            <p className="cn-lede">{PANEL.lede[lang]}</p>
            <ReviewQueue />
            <Points items={PANEL.points} className="cn-points" />
          </section>

          {/* Lista de materiales */}
          <section id="materiales" className="cn-sec" aria-labelledby="cn-m">
            <header className="cn-head"><span className="no">4</span><h2 id="cn-m">{STACK.title[lang]}</h2></header>
            <table className="cn-bom">
              <thead><tr><th scope="col">{t({ en: 'Group', es: 'Grupo' })}</th><th scope="col">{t({ en: 'Parts', es: 'Piezas' })}</th><th scope="col">{t({ en: 'Used for', es: 'Para qué' })}</th></tr></thead>
              <tbody>
                {STACK.groups.map((g) => (
                  <tr key={g.t.en}>
                    <th scope="row">{g.t[lang]}</th>
                    <td>{g.items.map((it) => (typeof it === 'string' ? it : it[lang])).join(' · ')}</td>
                    <td>{g.use[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="cn-ship"><ShipTable /></div>
          </section>

          <footer className="cn-foot">
            <p className="cn-contact">{CLOSE.contact[lang]}</p>
            <div className="cn-actions">
              <a className="cn-btn ink" href={`mailto:${EMAIL}`}><Mail size={15} aria-hidden="true" /> {CLOSE.email[lang]}</a>
              <a className="cn-btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={14} aria-hidden="true" /></a>
              <a className="cn-btn" href={HOME}><ArrowLeft size={14} aria-hidden="true" /> {UI.back[lang]}</a>
            </div>
            <p className="cn-disc">{CLOSE.disc[lang]}</p>
          </footer>
        </main>
      </div>
    </div>
  )
}
