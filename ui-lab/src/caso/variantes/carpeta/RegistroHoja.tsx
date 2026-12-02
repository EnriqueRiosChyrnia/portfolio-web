import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { Points } from '../shared'
import { REGISTRO as R, RUN, type State } from './registro'
import './registro.css'

/* Hoja 02 · Registro de prestadores (solo la carpeta).
   El diagrama es una grilla con los estados como texto; los conectores son un SVG decorativo que se
   calcula a partir de la posición real de cada estado, así cada flecha llega a su destino en cualquier
   ancho. Ancho: recorrido en una fila y la devolución como rama debajo. Angosto: recorrido vertical con
   la devolución al costado de «En verificación». El historial se ve completo desde el inicio; «Reproducir
   ejemplo» solo resalta la fila y el estado de cada paso, sin agregar filas ni mover la hoja. */

const MAIN: State[] = ['draft', 'submitted', 'verifying', 'approved']
type Pt = { x: number; y: number }
type Geo = { w: number; h: number; main: string[]; branch: string; ret: string; sendAt: (Pt & { a: 'start' | 'middle' }) | null; resAt: Pt & { maxW: number } }

function useGeometry(box: RefObject<HTMLDivElement | null>, nodes: RefObject<Record<State, HTMLElement | null>>, deps: unknown[]) {
  const [geo, setGeo] = useState<Geo | null>(null)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const calc = () => {
      // Coordenadas de layout (offset*), no getBoundingClientRect: la hoja entra con una leve rotación animada
      // y las medidas transformadas dejaban flechas torcidas.
      const o = { width: el.clientWidth, height: el.clientHeight }
      const r = (s: State) => {
        const n = nodes.current[s]!
        let x = 0, y = 0
        for (let e: HTMLElement | null = n; e && e !== el; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop }
        const w = n.offsetWidth, h = n.offsetHeight
        return { l: x, r: x + w, t: y, b: y + h, cx: x + w / 2, cy: y + h / 2 }
      }
      const d = r('draft'), s = r('submitted'), v = r('verifying'), a = r('approved'), k = r('back')
      const vertical = s.t > d.b - 1
      const G = 3 // margen para que la punta quede pegada al borde sin taparlo
      let main: string[], branch: string, ret: string, sendAt: Geo['sendAt'], resAt: Geo['resAt']
      if (!vertical) {
        main = [[d, s], [s, v], [v, a]].map(([p, q]) => `M${p.r + G},${p.cy} L${q.l - G},${q.cy}`)
        branch = `M${v.cx},${v.b + G} L${v.cx},${k.t - G}`
        const y = k.cy
        ret = `M${k.l - G},${y} L${d.cx},${y} L${d.cx},${d.b + G}`
        sendAt = { x: v.cx + 8, y: (v.b + k.t) / 2 + 4, a: 'start' }
        resAt = { x: (d.cx + k.l) / 2, y: y - 8, maxW: Math.max(90, k.l - d.cx - 24) }
      } else {
        main = [[d, s], [s, v], [v, a]].map(([p, q]) => `M${p.cx},${p.b + G} L${q.cx},${q.t - G}`)
        branch = `M${v.r + G},${v.cy} L${k.l - G},${k.cy}`
        ret = `M${k.cx},${k.t - G} L${k.cx},${d.cy} L${d.r + G},${d.cy}`
        sendAt = null // en vertical el hueco es angosto: la rama punteada llega a «↺ Devuelto», que ya lo dice
        resAt = { x: (d.r + k.cx) / 2, y: d.cy - 8, maxW: Math.max(80, k.cx - d.r - 8) }
      }
      setGeo({ w: o.width, h: o.height, main, branch, ret, sendAt, resAt })
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(el)
    Object.values(nodes.current).forEach((n) => n && ro.observe(n))
    document.fonts?.ready.then(calc)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return geo
}

// Alternativas en evaluación (02/12/2026): ?registro=a (teletipo), b (recibo plegado), c (dos columnas).
type Variant = 'actual' | 'a' | 'b' | 'c'
const VARIANT: Variant = (() => {
  const v = new URLSearchParams(window.location.search).get('registro')
  return v === 'a' || v === 'b' || v === 'c' ? v : 'actual'
})()
const L2 = { showAll: { en: 'Show full history', es: 'Ver historial completo' } }

export function RegistroHoja() {
  const variant = VARIANT
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const mk = useId().replace(/:/g, '')
  const box = useRef<HTMLDivElement>(null)
  const nodes = useRef<Record<State, HTMLElement | null>>({ draft: null, submitted: null, verifying: null, approved: null, back: null })
  const geo = useGeometry(box, nodes, [lang])

  // -1 = sin reproducir: el historial se ve completo y sin resaltar.
  // Al abrir la hoja el ejemplo se reproduce solo, salvo con movimiento reducido (ahí espera al botón).
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(!reduce)
  const [manual, setManual] = useState(false) // el aviso para lectores de pantalla solo habla si lo pidió la persona
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      if (step >= RUN.length - 1) { setPlaying(false); return }
      setStep((s) => s + 1)
    }, step < 0 ? (manual ? 0 : 700) : reduce ? 1600 : 1300)
    return () => window.clearTimeout(id)
  }, [playing, step, reduce, manual])
  const toggle = () => {
    setManual(true)
    if (playing) return setPlaying(false)
    if (step >= RUN.length - 1) setStep(-1)
    setPlaying(true)
  }
  const done = !playing && step >= RUN.length - 1
  const cur: State | null = step >= 0 ? RUN[step].to : null
  const node = (s: State) => (
    <div
      ref={(el) => { nodes.current[s] = el }}
      className={`rg-node ${s} ${cur === s ? 'is-now' : ''}`}
      aria-current={cur === s ? 'step' : undefined}
    >
      {cur === s && <span className="rg-now" aria-hidden="true">{R.now[lang]}</span>}
      <span className="rg-name">{R.states[s][lang]}</span>
      {s === 'back' && <span className="rg-sub">{R.backNote[lang]}</span>}
    </div>
  )

  const logHead = (
    <div className="k-log-head">
      <span className="k-tag">{R.illustrative[lang]}</span>
      <span className="k-log-title">{R.logTitle[lang]}</span>
    </div>
  )
  const rows = (
    <ol className="rg-rows" aria-label={`${R.logTitle[lang]} · ${R.illustrative[lang]}`}>
      {RUN.map((r, i) => (
        <li key={i} className={`${i === step ? 'is-now' : ''} ${r.nextDay ? 'next-day' : ''}`} aria-current={i === step ? 'step' : undefined}>
          {r.nextDay && <span className="nd-line" aria-hidden="true">{R.nextDay[lang]} ·</span>}
          <span className="at">{r.nextDay ? <><span className="nd">{R.nextDay[lang]} · </span>{r.at}</> : r.at}</span>
          <span className="mv">{R.states[r.from][lang]} <span aria-hidden="true">→</span><span className="sr-only">→</span> <b className={r.to === 'back' ? 'bad' : r.to === 'approved' ? 'good' : ''}>{R.states[r.to][lang]}</b></span>
          <span className="by">{R.actors[r.by][lang]}</span>
        </li>
      ))}
    </ol>
  )
  const lineText = (i: number) => {
    const r = RUN[i]
    return `${r.nextDay ? R.nextDay[lang] + ' · ' : ''}${r.at} · ${R.states[r.from][lang]} → ${R.states[r.to][lang]} · ${R.actors[r.by][lang]}`
  }
  const line = (i: number) => {
    const r = RUN[i]
    return (
      <>
        <span className="at">{r.nextDay ? `${R.nextDay[lang]} · ` : ''}{r.at}</span>{' '}
        <span className="mv">{R.states[r.from][lang]} → <b className={r.to === 'back' ? 'bad' : r.to === 'approved' ? 'good' : ''}>{R.states[r.to][lang]}</b></span>{' '}
        <span className="by">· {R.actors[r.by][lang]}</span>
      </>
    )
  }

  return (
    <div className={`rg v-${variant} ${reduce ? 'still' : ''}`}>
      <figure className="rg-figure">
        <figcaption className="sr-only">{R.flowLabel[lang]}. {R.flowText[lang]}</figcaption>
        <div className="rg-flow" ref={box}>
          <ol className="rg-grid" aria-label={R.flowLabel[lang]}>
            {MAIN.map((s) => <li key={s} className={`rg-cell ${s}`}>{node(s)}</li>)}
            <li className="rg-cell back">{node('back')}</li>
          </ol>
          {geo && (
            <svg className="rg-lines" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true" focusable="false">
              <defs>
                <marker id={`${mk}a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" className="rg-head" /></marker>
                <marker id={`${mk}b`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" className="rg-head back" /></marker>
              </defs>
              {geo.main.map((d, i) => <path key={i} d={d} className="rg-path" markerEnd={`url(#${mk}a)`} />)}
              <path d={geo.branch} className="rg-path back" markerEnd={`url(#${mk}b)`} />
              <path d={geo.ret} className="rg-path back ret" markerEnd={`url(#${mk}b)`} />
            </svg>
          )}
          {geo && (
            <>
              {geo.sendAt && <span className="rg-tag send" aria-hidden="true" style={{ left: geo.sendAt.x, top: geo.sendAt.y, transform: geo.sendAt.a === 'middle' ? 'translate(-50%, -100%)' : 'translateY(-50%)' }}>{R.sendBack[lang]}</span>}
              <span className="rg-tag res" aria-hidden="true" style={{ left: geo.resAt.x, top: geo.resAt.y, maxWidth: geo.resAt.maxW, transform: 'translate(-50%, -100%)' }}>↺ {R.resubmit[lang]}</span>
            </>
          )}
          <button
            type="button"
            className={`rg-play ${playing ? 'is-playing' : ''}`}
            onClick={toggle}
            aria-label={playing ? R.pause[lang] : done ? R.replay[lang] : R.play[lang]}
            title={playing ? R.pause[lang] : done ? R.replay[lang] : R.play[lang]}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        </div>
      </figure>

      {variant === 'actual' && (
        <>
          <div className="rg-receipt-wrap">
            <div className="k-log receipt rg-receipt">
              {logHead}
              {rows}
              <div className="rg-receipt-foot"><p className="k-log-cap">{R.logCap[lang]}</p></div>
            </div>
          </div>
          <Points items={R.points} className="cf-points rg-points" />
        </>
      )}

      {/* A · Teletipo: una sola línea pegada al diagrama con el cambio actual y siete puntos de avance */}
      {variant === 'a' && (
        <>
          <div className="rg-ticker" role="group" aria-label={`${R.logTitle[lang]} · ${R.illustrative[lang]}`}>
            <span className="k-tag">{R.illustrative[lang]}</span>
            <ol className="rg-ticks" aria-hidden="true">
              {RUN.map((r, i) => <li key={i} className={`${i <= step ? 'on' : ''} ${i === step ? 'now' : ''} ${r.to === 'back' ? 'bad' : r.to === 'approved' ? 'good' : ''}`} />)}
            </ol>
            <p className="rg-ticker-line">
              {step >= 0 ? line(step) : R.logCap[lang]}
            </p>
          </div>
          <Points items={R.points} className="cf-points rg-points two" />
        </>
      )}

      {/* B · Recibo plegado: el talón muestra el último cambio; el historial completo se despliega */}
      {variant === 'b' && (
        <>
          <div className="rg-stub k-log receipt">
            {logHead}
            <p className="rg-stub-line">{line(step >= 0 ? step : RUN.length - 1)}</p>
            <details className="rg-stub-more">
              <summary>{L2.showAll[lang]} ({RUN.length})</summary>
              {rows}
              <p className="k-log-cap">{R.logCap[lang]}</p>
            </details>
          </div>
          <Points items={R.points} className="cf-points rg-points two" />
        </>
      )}

      {/* C · Dos columnas: recibo compacto a la izquierda, los dos textos a la derecha */}
      {variant === 'c' && (
        <div className="rg-duo">
          <div className="k-log receipt rg-receipt compact">
            {logHead}
            {rows}
            <div className="rg-receipt-foot"><p className="k-log-cap">{R.logCap[lang]}</p></div>
          </div>
          <Points items={R.points} className="cf-points rg-points stacked" />
        </div>
      )}

      <p className="sr-only" aria-live="polite">{manual && step >= 0 ? lineText(step) : ''}</p>
    </div>
  )
}
