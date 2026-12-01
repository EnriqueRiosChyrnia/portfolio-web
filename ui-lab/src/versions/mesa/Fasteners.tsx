import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import Magnet from '@/components/Magnet'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { BinderClip, BulldogClip, Hanger, type HangFinish } from './Hanging'

/** Cómo se sujetan a la plancha la ficha de identidad y las tres tarjetas */
export type Finish = 'none' | 'pin' | 'tape' | 'magnet' | 'clip' | HangFinish

export const isHanging = (f: Finish): f is HangFinish => f === 'binder' || f === 'bulldog' || f === 'wood'

/** Dónde va el sujetador: centrado arriba (ficha de identidad) o arriba a la derecha (tarjetas, para no tapar la pestaña) */
type Spot = 'center' | 'right'

const spring = { type: 'spring', stiffness: 420, damping: 22 } as const

/* ─────────────────────────────────────────────────────────────────────────
   Papel en 3D: el papel cuelga de su punto de sujeción. En reposo, el borde
   libre se separa apenas de la plancha; con el cursor encima gira unos grados
   alrededor del sujetador y la luz se desplaza sobre la superficie.
   Usa la propiedad CSS `rotate` (eje + ángulo), que se suma a la transformación
   que Motion ya aplica a la tarjeta. Sin cursor fino o con movimiento reducido,
   queda quieto en la pose de reposo.
   ───────────────────────────────────────────────────────────────────────── */
function Paper3D({ origin, lift = 5 }: { origin: [number, number]; lift?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const paper = ref.current?.parentElement
    if (!paper) return
    const [ox, oy] = origin
    paper.style.transformOrigin = `${ox}% ${oy}%`
    const rest = { x: lift, y: 0, sx: ox, sy: 0 }
    const cur = { ...rest }
    let target = { ...rest }
    let raf = 0
    const apply = () => {
      const ang = Math.hypot(cur.x, cur.y)
      paper.style.rotate = ang < 0.01 ? 'none' : `${cur.x / ang} ${cur.y / ang} 0 ${ang.toFixed(2)}deg`
      paper.style.setProperty('--sx', `${cur.sx.toFixed(1)}%`)
      paper.style.setProperty('--sy', `${cur.sy.toFixed(1)}%`)
      paper.style.setProperty('--lift', `${(Math.abs(cur.x) / 9).toFixed(3)}`)
    }
    const tick = () => {
      let moving = false
      for (const k of ['x', 'y', 'sx', 'sy'] as const) {
        const d = target[k] - cur[k]
        if (Math.abs(d) > 0.01) moving = true
        cur[k] += d * 0.14
      }
      apply()
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    apply()
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const r = paper.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height
      // más lejos del sujetador → más se levanta; hacia los costados → gira sobre el eje vertical
      target = { x: lift + 1.5 + ny * 2.5, y: nx * 6, sx: 50 + nx * 80, sy: ny * 70 }
      wake()
    }
    const leave = () => {
      target = { ...rest }
      wake()
    }
    paper.addEventListener('pointermove', move)
    paper.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      paper.removeEventListener('pointermove', move)
      paper.removeEventListener('pointerleave', leave)
    }
  }, [origin, lift, reduce])
  return <span ref={ref} className="paper3d-hook" aria-hidden="true" />
}

/* ── Chincheta: cabeza esmaltada con volumen, cuello, aguja clavada y sombra desplazada ── */
function Pin({ spot, tone, delay }: { spot: Spot; tone: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-pin ${spot}`}
      aria-hidden="true"
      initial={reduce ? false : { y: -34, scale: 1.5, opacity: 0 }}
      whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...spring, delay }}
      style={{ ['--tone' as string]: tone }}
    >
      <svg viewBox="0 0 64 64" width="72" height="72">
        {/* sombra proyectada: la cabeza está alta, la sombra cae lejos */}
        <ellipse cx="38" cy="42" rx="12" ry="7" fill="rgba(0,0,0,.32)" filter="url(#fx-blur-lg)" />
        {/* aguja que entra al papel */}
        <path d="M26 30 L30 40" stroke="#c7ccd0" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M26.6 30 L30 39" stroke="#fff" strokeWidth=".7" strokeLinecap="round" opacity=".8" />
        <circle cx="30" cy="40.2" r="1.6" fill="rgba(0,0,0,.35)" />
        {/* cuello */}
        <ellipse cx="25" cy="28" rx="7.5" ry="3.6" fill={tone} />
        <ellipse cx="25" cy="28" rx="7.5" ry="3.6" fill="url(#fx-pin-side)" />
        <rect x="19" y="21" width="12" height="7" fill={tone} />
        <rect x="19" y="21" width="12" height="7" fill="url(#fx-pin-side-v)" />
        {/* cabeza */}
        <ellipse cx="25" cy="21" rx="13" ry="7.5" fill={tone} />
        <ellipse cx="25" cy="21" rx="13" ry="7.5" fill="url(#fx-pin-shade)" />
        <ellipse cx="20" cy="18.6" rx="5" ry="2.2" fill="rgba(255,255,255,.65)" />
        <ellipse cx="25" cy="21" rx="13" ry="7.5" fill="none" stroke="rgba(0,0,0,.28)" strokeWidth=".8" />
      </svg>
    </motion.span>
  )
}

/* ── Cinta de papel: translúcida, con fibra (NoiseTexture de Magic UI), brillo y arrugas ── */
function Tape({ spot, delay, angle }: { spot: 'tl' | 'tr' | 'bl' | 'br' | 'tc'; delay: number; angle: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-tape ${spot}`}
      aria-hidden="true"
      style={{ rotate: angle }}
      initial={reduce ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.34, ease: [0.3, 0, 0.2, 1], delay }}
    >
      <NoiseTexture className="fx-tape-fiber" frequency={1.1} octaves={2} noiseOpacity={0.35} />
      <i className="wrinkle a" />
      <i className="wrinkle b" />
    </motion.span>
  )
}

/* ── Imán: disco con espesor, cara superior esmaltada y sombra; se acerca apenas al cursor (Magnet de React Bits) ── */
function MagnetDot({ spot, tone, delay }: { spot: Spot; tone: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className={`fx fx-magnet ${spot}`} aria-hidden="true">
      <Magnet padding={50} magnetStrength={5} maxOffset={6} scale={1.05}>
        <motion.span
          className="puck"
          style={{ ['--tone' as string]: tone }}
          initial={reduce ? false : { scale: 0.5, opacity: 0, y: -18 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...spring, delay }}
        >
          <span className="side" />
          <span className="face" />
        </motion.span>
      </Magnet>
    </span>
  )
}

/* ── Pinza metálica: cuerpo con reflejo, patas cromadas en perspectiva y sombra sobre el papel ── */
function Clip({ spot, delay }: { spot: Spot; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-clip ${spot}`}
      aria-hidden="true"
      initial={reduce ? false : { scaleY: 1.4, y: -14, opacity: 0 }}
      whileInView={{ scaleY: 1, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...spring, delay }}
    >
      <svg viewBox="0 0 72 76" width="66" height="70">
        {/* sombra del cuerpo y de las patas sobre el papel */}
        <path d="M14 36 L60 36 L56 64 Q37 70 18 64 Z" fill="rgba(0,0,0,.34)" transform="translate(6 7)" filter="url(#fx-blur-lg)" />
        <path d="M22 34 C 18 16, 24 6, 32 7 L44 7" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="3" transform="translate(7 9)" filter="url(#fx-blur)" />
        {/* patas de alambre: la trasera más oscura, la delantera cromada */}
        <path d="M24 34 C 20 16, 26 4, 34 4 L40 4 C 48 4, 54 16, 50 34" fill="none" stroke="#7d8488" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M21 36 C 15 20, 21 9, 30 9 L44 9 C 53 9, 59 20, 53 36" fill="none" stroke="url(#fx-chrome)" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M22 35 C 17 20, 22 10.5, 30 10.5" fill="none" stroke="#fff" strokeWidth=".9" strokeLinecap="round" opacity=".85" />
        {/* cuerpo */}
        <path d="M12 33 L62 33 L57 62 Q37 68 17 62 Z" fill="url(#fx-clip-body)" />
        <path d="M12 33 L62 33 L60.5 41 L13.5 41 Z" fill="url(#fx-clip-top)" />
        <path d="M14 34.5 L60 34.5" stroke="rgba(255,255,255,.45)" strokeWidth="1" />
        <path d="M20 48 Q37 52 54 48" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="5" strokeLinecap="round" />
        {/* rollos donde giran las patas */}
        <ellipse cx="21" cy="36" rx="3.4" ry="2.2" fill="#2a2d30" stroke="#9aa2a6" strokeWidth=".8" />
        <ellipse cx="53" cy="36" rx="3.4" ry="2.2" fill="#2a2d30" stroke="#9aa2a6" strokeWidth=".8" />
      </svg>
    </motion.span>
  )
}

/** Sujetador de la ficha de identidad */
export function IdentityFastener({ finish }: { finish: Finish }) {
  if (finish === 'none') return null
  if (isHanging(finish)) return <Hung finish={finish} spot="center" />
  const paper = <Paper3D origin={[50, 0]} lift={finish === 'tape' ? 3 : 5} />
  if (finish === 'pin') return <>{paper}<Pin spot="center" tone="#a8322a" delay={0.25} /></>
  if (finish === 'magnet') return <>{paper}<MagnetDot spot="center" tone="#1f2520" delay={0.25} /></>
  if (finish === 'clip') return <>{paper}<Clip spot="center" delay={0.25} /></>
  return (
    <>
      {paper}
      <Tape spot="tl" angle={-34} delay={0.2} />
      <Tape spot="tr" angle={32} delay={0.32} />
    </>
  )
}

/** Sujetador de cada tarjeta (los tonos repiten las pestañas de color) */
export function CardFastener({ finish, index }: { finish: Finish; index: number }) {
  if (finish === 'none') return null
  if (isHanging(finish)) return <Hung finish={finish} spot="right" />
  const tones = ['#7a5f25', '#4a5f40', '#8a3f2c']
  const delay = 0.35 + index * 0.12
  // las tarjetas cuelgan del sujetador de la esquina superior derecha; con cinta, del borde superior
  const paper = <Paper3D origin={finish === 'tape' ? [50, 0] : [86, 0]} lift={finish === 'tape' ? 3 : 6} />
  if (finish === 'pin') return <>{paper}<Pin spot="right" tone={tones[index]} delay={delay} /></>
  if (finish === 'magnet') return <>{paper}<MagnetDot spot="right" tone={tones[index]} delay={delay} /></>
  if (finish === 'clip') return <>{paper}<Clip spot="right" delay={delay} /></>
  return (
    <>
      {paper}
      <Tape spot="tr" angle={[36, 32, 28][index]} delay={delay} />
      <Tape spot="br" angle={[-34, -30, -36][index]} delay={delay + 0.1} />
    </>
  )
}

/** 4A–4C: papel colgante + su pinza (en 4C las pinzas van sobre el cable, fuera del papel) */
function Hung({ finish, spot }: { finish: HangFinish; spot: 'center' | 'right' }) {
  return (
    <>
      <Hanger finish={finish} spot={spot} />
      {finish === 'binder' && <BinderClip spot={spot} />}
      {finish === 'bulldog' && <BulldogClip spot={spot} />}
    </>
  )
}

/** Definiciones SVG compartidas: sombras, volumen de la chincheta, metal de la pinza */
export function FastenerDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="fx-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id="fx-blur-lg" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <radialGradient id="fx-pin-shade" cx="35%" cy="25%" r="80%">
          <stop offset="0" stopColor="rgba(255,255,255,.3)" />
          <stop offset=".55" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.42)" />
        </radialGradient>
        <linearGradient id="fx-pin-side" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(0,0,0,.45)" />
          <stop offset=".45" stopColor="rgba(255,255,255,.15)" />
          <stop offset="1" stopColor="rgba(0,0,0,.5)" />
        </linearGradient>
        <linearGradient id="fx-pin-side-v" x1="0" x2="1">
          <stop offset="0" stopColor="rgba(0,0,0,.4)" />
          <stop offset=".4" stopColor="rgba(255,255,255,.18)" />
          <stop offset="1" stopColor="rgba(0,0,0,.45)" />
        </linearGradient>
        <linearGradient id="fx-chrome" x1="0" x2="1">
          <stop offset="0" stopColor="#8b9296" />
          <stop offset=".3" stopColor="#f4f6f7" />
          <stop offset=".55" stopColor="#a9b0b4" />
          <stop offset=".8" stopColor="#e6e9ea" />
          <stop offset="1" stopColor="#7d8488" />
        </linearGradient>
        <linearGradient id="fx-clip-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3f43" />
          <stop offset=".35" stopColor="#1a1c1e" />
          <stop offset="1" stopColor="#0d0e0f" />
        </linearGradient>
        <linearGradient id="fx-clip-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c2f33" />
          <stop offset=".5" stopColor="#5a6066" />
          <stop offset="1" stopColor="#2c2f33" />
        </linearGradient>
      </defs>
    </svg>
  )
}
