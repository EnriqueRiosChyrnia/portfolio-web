import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

/* Variantes 4A–4C: papeles colgados con pinzas.
   - 4A · binder: pinza negra (binder clip) colgada de un clavo.
   - 4B · bulldog: pinza cromada; el clavo pasa por su agujero.
   - 4C · wood: pinzas de madera sobre un cable tensado entre dos clavos. */

export type HangFinish = 'binder' | 'bulldog' | 'wood'

/** Dónde cuelga: centro arriba (ficha de identidad) o arriba a la derecha (tarjetas, lejos de la pestaña) */
export type HangSpot = 'center' | 'right'
const SPOT_X: Record<HangSpot, number> = { center: 50, right: 86 }
/** Altura del pivote sobre el borde superior del papel (clavo o cable), en px */
const PIVOT_Y: Record<HangFinish, number> = { binder: -61, bulldog: -38, wood: -24 }

/* ── Rotación compuesta (giro de péndulo + inclinación + levantamiento) en una sola `rotate` CSS ── */
type Q = [number, number, number, number]
const qmul = (a: Q, b: Q): Q => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
  a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
]
const axisQ = (deg: number, ax: 0 | 1 | 2): Q => {
  const h = (deg * Math.PI) / 360
  const q: Q = [Math.cos(h), 0, 0, 0]
  q[ax + 1] = Math.sin(h)
  return q
}
function rotateCss(lift: number, turn: number, swing: number) {
  const q = qmul(qmul(axisQ(swing, 2), axisQ(turn, 1)), axisQ(lift, 0))
  const w = Math.min(1, Math.max(-1, q[0]))
  const ang = (2 * Math.acos(w) * 180) / Math.PI
  const s = Math.sqrt(1 - w * w)
  if (ang < 0.01 || s < 1e-6) return 'none'
  return `${(q[1] / s).toFixed(4)} ${(q[2] / s).toFixed(4)} ${(q[3] / s).toFixed(4)} ${ang.toFixed(2)}deg`
}

/**
 * Papel colgante con física de péndulo amortiguado, alrededor del pivote (clavo o pinza del cable).
 * Al aparecer se balancea y se detiene; al pasar el cursor recibe un empujón proporcional a la
 * velocidad, se inclina hacia el cursor y se separa un poco más de la plancha.
 * Con movimiento reducido o pantalla táctil queda quieto en la pose de reposo.
 */
export function Hanger({ finish, spot, lift = 7 }: { finish: HangFinish; spot: HangSpot; lift?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const paper = ref.current?.parentElement
    if (!paper) return
    const px = SPOT_X[spot]
    paper.style.transformOrigin = `${px}% ${PIVOT_Y[finish]}px`
    paper.style.setProperty('--px', `${px}%`)
    const st = { swing: 0, w: 0, turn: 0, vt: 0, lift, vl: 0 }
    const tgt = { turn: 0, lift }
    let raf = 0
    let last = 0
    const apply = () => {
      paper.style.rotate = rotateCss(st.lift, st.turn, st.swing)
      paper.style.setProperty('--sx', `${(px + st.turn * 6 - st.swing * 4).toFixed(1)}%`)
      paper.style.setProperty('--sy', `${(st.lift * 3).toFixed(1)}%`)
      paper.style.setProperty('--lift', `${(st.lift / 9).toFixed(3)}`)
    }
    const step = (t: number) => {
      const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016)
      last = t
      // péndulo: rigidez y amortiguación de una hoja de papel colgada
      st.w += (-62 * st.swing - 3.6 * st.w) * dt
      st.swing += st.w * dt
      // inclinación y levantamiento: resortes casi críticos
      st.vt += (140 * (tgt.turn - st.turn) - 22 * st.vt) * dt
      st.turn += st.vt * dt
      st.vl += (140 * (tgt.lift - st.lift) - 22 * st.vl) * dt
      st.lift += st.vl * dt
      apply()
      const energy = Math.abs(st.swing) + Math.abs(st.w) * 0.1 + Math.abs(tgt.turn - st.turn) + Math.abs(tgt.lift - st.lift) + Math.abs(st.vt) + Math.abs(st.vl)
      if (energy > 0.02) raf = requestAnimationFrame(step)
      else {
        raf = 0
        last = 0
      }
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    apply()
    if (reduce) return
    // entrada: se balancea al aparecer
    const io = new IntersectionObserver(
      (en) => {
        if (!en[0].isIntersecting) return
        io.disconnect()
        st.swing = spot === 'center' ? -4.5 : 5
        st.lift = lift + 8
        wake()
      },
      { threshold: 0.35 },
    )
    io.observe(paper)
    const fine = window.matchMedia('(pointer: fine)').matches
    let lx = 0
    let lt = 0
    const move = (e: PointerEvent) => {
      const r = paper.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const now = performance.now()
      if (lt) {
        const vx = ((e.clientX - lx) / Math.max(8, now - lt)) * 1000
        st.w = Math.max(-26, Math.min(26, st.w + vx * 0.0045))
      }
      lx = e.clientX
      lt = now
      tgt.turn = nx * 5
      tgt.lift = lift + 3
      wake()
    }
    const leave = () => {
      lt = 0
      tgt.turn = 0
      tgt.lift = lift
      wake()
    }
    if (fine) {
      paper.addEventListener('pointermove', move)
      paper.addEventListener('pointerleave', leave)
    }
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      paper.removeEventListener('pointermove', move)
      paper.removeEventListener('pointerleave', leave)
    }
  }, [finish, spot, lift, reduce])
  return <span ref={ref} className="paper3d-hook" aria-hidden="true" />
}

/* ── 4A · Binder clip colgada de un clavo ── */
export function BinderClip({ spot }: { spot: HangSpot }) {
  return (
    <span className={`hang hang-binder ${spot}`} aria-hidden="true">
      <svg viewBox="0 0 96 104" width="96" height="104">
        {/* sombra del conjunto sobre el papel */}
        <path d="M18 58 L78 58 L73 92 Q48 99 23 92 Z" fill="rgba(0,0,0,.34)" transform="translate(7 9)" filter="url(#hg-blur-lg)" />
        <path d="M30 58 L46 12 L50 12 L66 58" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="3" transform="translate(6 8)" filter="url(#hg-blur)" />
        {/* clavo */}
        <circle cx="48" cy="11" r="6.4" fill="url(#hg-nail)" />
        <circle cx="46" cy="9" r="2" fill="rgba(255,255,255,.75)" />
        {/* patas de alambre: suben y se enganchan en el clavo */}
        <path d="M27 60 L44.5 15 Q48 9 51.5 15 L69 60" fill="none" stroke="#6f777b" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M27 60 L44.5 15 Q48 9 51.5 15 L69 60" fill="none" stroke="url(#hg-chrome)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28.5 57 L45 16.5" stroke="#fff" strokeWidth=".8" opacity=".8" strokeLinecap="round" />
        {/* cuerpo: banda superior, caras laterales y boca */}
        <path d="M16 56 L80 56 L75 90 Q48 96 21 90 Z" fill="url(#hg-binder-body)" />
        <path d="M16 56 L80 56 L78 66 L18 66 Z" fill="url(#hg-binder-top)" />
        <path d="M16 56 L18 66 L21 90 Q19 89 18.5 87 Z" fill="rgba(255,255,255,.08)" />
        <path d="M18 57.6 L78 57.6" stroke="rgba(255,255,255,.55)" strokeWidth="1.1" />
        <path d="M26 74 Q48 79 70 74" fill="none" stroke="rgba(255,255,255,.13)" strokeWidth="7" strokeLinecap="round" />
        {/* rollos donde giran las patas */}
        <ellipse cx="26.5" cy="60" rx="4.2" ry="2.8" fill="#24272a" stroke="#a3aaae" strokeWidth=".9" />
        <ellipse cx="69.5" cy="60" rx="4.2" ry="2.8" fill="#24272a" stroke="#a3aaae" strokeWidth=".9" />
      </svg>
    </span>
  )
}

/* ── 4B · Pinza bulldog cromada: el clavo pasa por el agujero ── */
export function BulldogClip({ spot }: { spot: HangSpot }) {
  return (
    <span className={`hang hang-bulldog ${spot}`} aria-hidden="true">
      <svg viewBox="0 0 96 100" width="92" height="96">
        <path d="M14 22 Q14 12 24 12 L72 12 Q82 12 82 22 L80 84 L16 84 Z" fill="rgba(0,0,0,.32)" transform="translate(7 9)" filter="url(#hg-blur-lg)" />
        {/* placa trasera (mordaza) */}
        <path d="M18 70 L78 70 L76 88 L20 88 Z" fill="url(#hg-steel-dark)" />
        {/* placa delantera con agujero */}
        <path d="M14 22 Q14 12 24 12 L72 12 Q82 12 82 22 L79 80 Q48 86 17 80 Z" fill="url(#hg-steel)" />
        <path d="M14 22 Q14 12 24 12 L72 12 Q82 12 82 22" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="1.2" />
        <path d="M17 80 Q48 86 79 80" fill="none" stroke="rgba(0,0,0,.35)" strokeWidth="1.4" />
        <path d="M24 30 L40 30 L32 74 L22 74 Z" fill="rgba(255,255,255,.22)" />
        {/* agujero con el clavo adentro */}
        <circle cx="48" cy="30" r="8.6" fill="#1b1d1f" />
        <circle cx="48" cy="30" r="8.6" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1" />
        <circle cx="48" cy="29" r="5.4" fill="url(#hg-nail)" />
        <circle cx="46.4" cy="27.4" r="1.6" fill="rgba(255,255,255,.75)" />
        {/* palanca y resorte */}
        <path d="M22 50 Q48 44 74 50" fill="none" stroke="url(#hg-chrome)" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 48.5 Q48 43 72 48.5" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1" />
        <circle cx="22" cy="50" r="3.4" fill="#8a9296" />
        <circle cx="74" cy="50" r="3.4" fill="#8a9296" />
      </svg>
    </span>
  )
}

/* ── 4C · Pinza de madera (se dibuja fija sobre el cable; el papel se balancea debajo) ── */
function Clothespin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 12} ${y - 34})`}>
      <rect x="4" y="6" width="20" height="62" rx="4" fill="rgba(0,0,0,.3)" filter="url(#hg-blur)" transform="translate(4 5)" />
      <rect x="2" y="2" width="20" height="64" rx="4" fill="url(#hg-wood)" />
      <path d="M6 6 Q8 30 6 62 M12 4 Q14 34 12 64 M17 6 Q16 30 18 60" fill="none" stroke="rgba(120,78,36,.28)" strokeWidth=".8" />
      <rect x="2" y="2" width="20" height="64" rx="4" fill="none" stroke="rgba(90,58,26,.45)" strokeWidth=".8" />
      <path d="M4 3.5 L20 3.5" stroke="rgba(255,255,255,.6)" strokeWidth="1" />
      {/* resorte metálico */}
      <rect x="0" y="27" width="24" height="7" rx="2" fill="url(#hg-chrome)" />
      <path d="M3 27 L3 34 M7 27 L7 34 M11 27 L11 34 M15 27 L15 34 M19 27 L19 34" stroke="rgba(0,0,0,.35)" strokeWidth=".8" />
    </g>
  )
}

type Anchor = { x: number; y: number }
type Run = { y: number; x0: number; x1: number; pins: Anchor[] }

/** Posición de layout de un elemento respecto de un ancestro (sin transformaciones) */
function offsetIn(el: HTMLElement, root: HTMLElement) {
  let x = 0
  let y = 0
  let n: HTMLElement | null = el
  while (n && n !== root) {
    x += n.offsetLeft
    y += n.offsetTop
    n = n.offsetParent as HTMLElement | null
  }
  return { x, y }
}

/** 4C · cable tensado con clavos en los extremos y las pinzas de madera en cada papel */
export function WireOverlay() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [runs, setRuns] = useState<Run[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    // el contenedor es el padre del propio SVG (la ref del padre todavía no existe en este efecto)
    const root = svgRef.current?.parentElement
    if (!root) return
    const measure = () => {
      const papers = [...root.querySelectorAll<HTMLElement>('.opening-identity, .pa-a-card')]
      const rows: Run[] = []
      for (const p of papers) {
        const o = offsetIn(p, root)
        const spot = p.classList.contains('opening-identity') ? 50 : 86
        const pin = { x: o.x + (p.offsetWidth * spot) / 100, y: o.y }
        const row = rows.find((r) => Math.abs(r.y - (o.y + PIVOT_Y.wood)) < 12)
        if (row) {
          row.x0 = Math.min(row.x0, o.x - 30)
          row.x1 = Math.max(row.x1, o.x + p.offsetWidth + 30)
          row.pins.push(pin)
        } else rows.push({ y: o.y + PIVOT_Y.wood, x0: o.x - 30, x1: o.x + p.offsetWidth + 30, pins: [pin] })
      }
      setRuns(rows)
      setSize({ w: root.offsetWidth, h: root.offsetHeight })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [])

  // altura del cable a lo largo del tramo, con una leve comba
  const sagAt = (r: Run, x: number) => {
    const t = (x - r.x0) / Math.max(1, r.x1 - r.x0)
    return r.y + 7 * 4 * t * (1 - t)
  }
  return (
    <svg ref={svgRef} className="hang-wire" width={size.w} height={size.h} aria-hidden="true">
      {runs.map((r, i) => {
        const mx = (r.x0 + r.x1) / 2
        const d = `M${r.x0} ${r.y} Q${mx} ${r.y + 14} ${r.x1} ${r.y}`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="rgba(0,0,0,.28)" strokeWidth="3" transform="translate(4 7)" filter="url(#hg-blur)" />
            <path d={d} fill="none" stroke="#3a3c3e" strokeWidth="2.4" strokeLinecap="round" />
            <path d={d} fill="none" stroke="rgba(255,255,255,.35)" strokeWidth=".8" transform="translate(0 -.6)" />
            {[r.x0, r.x1].map((x) => (
              <g key={x}>
                <circle cx={x + 2} cy={r.y + 3} r="5.5" fill="rgba(0,0,0,.3)" filter="url(#hg-blur)" />
                <circle cx={x} cy={r.y} r="5" fill="url(#hg-nail)" />
                <circle cx={x - 1.5} cy={r.y - 1.6} r="1.5" fill="rgba(255,255,255,.75)" />
              </g>
            ))}
            {r.pins.map((p) => (
              <Clothespin key={p.x} x={p.x} y={sagAt(r, p.x) + 18} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

/** Definiciones SVG compartidas por las pinzas */
export function HangDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="hg-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <filter id="hg-blur-lg" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <radialGradient id="hg-nail" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#f1f3f4" />
          <stop offset=".45" stopColor="#9aa1a5" />
          <stop offset="1" stopColor="#4a5054" />
        </radialGradient>
        <linearGradient id="hg-chrome" x1="0" x2="1">
          <stop offset="0" stopColor="#7d8488" />
          <stop offset=".28" stopColor="#f4f6f7" />
          <stop offset=".55" stopColor="#9aa1a5" />
          <stop offset=".8" stopColor="#e4e7e8" />
          <stop offset="1" stopColor="#70777b" />
        </linearGradient>
        <linearGradient id="hg-binder-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d4246" />
          <stop offset=".3" stopColor="#191b1d" />
          <stop offset="1" stopColor="#0b0c0d" />
        </linearGradient>
        <linearGradient id="hg-binder-top" x1="0" x2="1">
          <stop offset="0" stopColor="#25282b" />
          <stop offset=".45" stopColor="#636a70" />
          <stop offset="1" stopColor="#25282b" />
        </linearGradient>
        <linearGradient id="hg-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f1" />
          <stop offset=".35" stopColor="#b7bec2" />
          <stop offset=".6" stopColor="#e2e5e7" />
          <stop offset="1" stopColor="#868d91" />
        </linearGradient>
        <linearGradient id="hg-steel-dark" x1="0" x2="1">
          <stop offset="0" stopColor="#5f666a" />
          <stop offset=".5" stopColor="#9ba2a6" />
          <stop offset="1" stopColor="#5a6165" />
        </linearGradient>
        <linearGradient id="hg-wood" x1="0" x2="1">
          <stop offset="0" stopColor="#c99d64" />
          <stop offset=".45" stopColor="#e3c08c" />
          <stop offset="1" stopColor="#b98b52" />
        </linearGradient>
      </defs>
    </svg>
  )
}
