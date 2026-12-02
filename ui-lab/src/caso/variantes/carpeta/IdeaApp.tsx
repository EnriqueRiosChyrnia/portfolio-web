import { MapPin } from 'lucide-react'
import { Ripple } from '@/components/ui/ripple'
import { useLang } from '@/lib/i18n'
import { MATCH } from '../content'
import clipAcero from './nota-clip-acero.webp'
import './idea-app.css'

/* «La idea de la app es:» (hoja 01 de la carpeta).
   Ficha a todo el ancho. A la izquierda, las ondas (Magic UI · ripple) alrededor de un pedido y los
   prestadores a distintas distancias, que se encienden por oleada: primero los más cercanos.
   A la derecha, el texto. Ilustrativo y decorativo: el contenido está en el texto. */

const TITLE = { en: 'The idea behind the app:', es: 'La idea de la app es:' }
const LEGEND = {
  order: { en: 'request', es: 'pedido' },
  wave1: { en: 'wave 1', es: 'oleada 1' },
  wave2: { en: 'wave 2', es: 'oleada 2' },
}
// Prestadores: posición relativa al pedido (px) y oleada en la que se les ofrece el trabajo (0 = fuera de alcance)
const PROVIDERS: { x: number; y: number; w: 0 | 1 | 2 }[] = [
  { x: -30, y: -22, w: 1 }, { x: 34, y: 14, w: 1 },
  { x: 62, y: -46, w: 2 }, { x: -68, y: 30, w: 2 }, { x: 12, y: 70, w: 2 },
  { x: -104, y: -58, w: 0 }, { x: 108, y: 54, w: 0 },
]

export function IdeaApp() {
  const { lang } = useLang()
  return (
    <div className="ia-wrap">
    <aside className="ia" aria-labelledby="ia-title">
      <span className="ia-clip" aria-hidden="true" />
      <img className="ia-clip-img" src={clipAcero} alt="" aria-hidden="true" width={22} height={65} />
      <div className="ia-visual" aria-hidden="true">
        <Ripple className="ia-rings" mainCircleSize={84} mainCircleOpacity={0.22} numCircles={4} />
        {PROVIDERS.map((p, i) => (
          <span key={i} className={`ia-dot w${p.w}`} style={{ left: `calc(50% + ${p.x}px)`, top: `calc(50% - 12px + ${p.y}px)` }} />
        ))}
        <span className="ia-pin"><MapPin size={16} strokeWidth={2.4} /></span>
        <span className="ia-legend">
          <span><i className="k pin" />{LEGEND.order[lang]}</span>
          <span><i className="k w1" />{LEGEND.wave1[lang]}</span>
          <span><i className="k w2" />{LEGEND.wave2[lang]}</span>
        </span>
      </div>
      <div className="ia-text">
        <h3 id="ia-title">{TITLE[lang]}</h3>
        <p>{MATCH.body[lang]}</p>
      </div>
    </aside>
    </div>
  )
}
