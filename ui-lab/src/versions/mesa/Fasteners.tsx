import { motion, useReducedMotion } from 'motion/react'
import Magnet from '@/components/Magnet'
import { NoiseTexture } from '@/components/ui/noise-texture'

/** Cómo se sujetan a la plancha la ficha de identidad y las tres tarjetas */
export type Finish = 'none' | 'pin' | 'tape' | 'magnet' | 'clip'

/** Dónde va el sujetador: centrado arriba (ficha de identidad) o arriba a la derecha (tarjetas, para no tapar la pestaña) */
type Spot = 'center' | 'right'

const spring = { type: 'spring', stiffness: 420, damping: 22 } as const

/* ── Chincheta: cabeza esmaltada, punta clavada y sombra proyectada ── */
function Pin({ spot, tone, delay }: { spot: Spot; tone: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-pin ${spot}`}
      aria-hidden="true"
      initial={reduce ? false : { y: -26, scale: 1.35, opacity: 0 }}
      whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...spring, delay }}
    >
      <svg viewBox="0 0 40 40" width="46" height="46">
        <ellipse cx="23" cy="25" rx="10" ry="6" fill="rgba(0,0,0,.28)" filter="url(#fx-blur)" />
        <circle cx="18" cy="18" r="11.5" fill={tone} />
        <circle cx="18" cy="18" r="11.5" fill="url(#fx-pin-shade)" />
        <circle cx="14" cy="13.5" r="3.4" fill="rgba(255,255,255,.55)" />
        <circle cx="18" cy="18" r="11.5" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="1" />
      </svg>
    </motion.span>
  )
}

/* ── Cinta de papel: semitransparente, con fibra (NoiseTexture de Magic UI) y bordes rasgados ── */
function Tape({ spot, delay, angle }: { spot: 'tl' | 'tr' | 'bl' | 'br'; delay: number; angle: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-tape ${spot}`}
      aria-hidden="true"
      style={{ rotate: angle }}
      initial={reduce ? false : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.32, ease: [0.3, 0, 0.2, 1], delay }}
    >
      <NoiseTexture className="fx-tape-fiber" frequency={1.1} octaves={2} noiseOpacity={0.35} />
    </motion.span>
  )
}

/* ── Imán: domo esmaltado que se acerca apenas al cursor (Magnet de React Bits) ── */
function MagnetDot({ spot, tone, delay }: { spot: Spot; tone: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <span className={`fx fx-magnet ${spot}`} aria-hidden="true">
      <Magnet padding={46} magnetStrength={5} maxOffset={6} scale={1.06}>
        <motion.span
          className="dome"
          style={{ ['--tone' as string]: tone }}
          initial={reduce ? false : { scale: 0.4, opacity: 0, y: -14 }}
          whileInView={{ scale: 1, opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ ...spring, delay }}
        />
      </Magnet>
    </span>
  )
}

/* ── Pinza metálica (binder clip): cuerpo negro, patas de alambre y sombra ── */
function Clip({ spot, delay }: { spot: Spot; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      className={`fx fx-clip ${spot}`}
      aria-hidden="true"
      initial={reduce ? false : { scaleY: 1.35, y: -10, opacity: 0 }}
      whileInView={{ scaleY: 1, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...spring, delay }}
    >
      <svg viewBox="0 0 56 58" width="56" height="58">
        <path d="M17 26 C 14 10, 18 3, 24 3 L 32 3 C 38 3, 42 10, 39 26" fill="none" stroke="#b9c0c4" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M17 26 C 14 10, 18 3, 24 3 L 32 3 C 38 3, 42 10, 39 26" fill="none" stroke="#eef1f2" strokeWidth=".9" strokeLinecap="round" />
        <path d="M8 24 L48 24 L44 50 Q28 55 12 50 Z" fill="rgba(0,0,0,.25)" transform="translate(3 3)" filter="url(#fx-blur)" />
        <path d="M8 24 L48 24 L44 50 Q28 55 12 50 Z" fill="#1d1f21" />
        <path d="M8 24 L48 24 L46.5 33 L9.5 33 Z" fill="#33363a" />
        <path d="M11 25.5 L45 25.5" stroke="rgba(255,255,255,.28)" strokeWidth="1" />
      </svg>
    </motion.span>
  )
}

/** Sujetador de la ficha de identidad */
export function IdentityFastener({ finish }: { finish: Finish }) {
  if (finish === 'pin') return <Pin spot="center" tone="#a8322a" delay={0.25} />
  if (finish === 'magnet') return <MagnetDot spot="center" tone="#1f2520" delay={0.25} />
  if (finish === 'clip') return <Clip spot="center" delay={0.25} />
  if (finish === 'tape')
    return (
      <>
        <Tape spot="tl" angle={-34} delay={0.2} />
        <Tape spot="tr" angle={32} delay={0.32} />
      </>
    )
  return null
}

/** Sujetador de cada tarjeta (los tonos repiten las pestañas de color) */
export function CardFastener({ finish, index }: { finish: Finish; index: number }) {
  const tones = ['#7a5f25', '#4a5f40', '#8a3f2c']
  const delay = 0.35 + index * 0.12
  if (finish === 'pin') return <Pin spot="right" tone={tones[index]} delay={delay} />
  if (finish === 'magnet') return <MagnetDot spot="right" tone={tones[index]} delay={delay} />
  if (finish === 'clip') return <Clip spot="right" delay={delay} />
  if (finish === 'tape')
    return (
      <>
        <Tape spot="tr" angle={[36, 32, 28][index]} delay={delay} />
        <Tape spot="br" angle={[-34, -30, -36][index]} delay={delay + 0.1} />
      </>
    )
  return null
}

/** Definiciones SVG compartidas (desenfoque de sombras y brillo de la chincheta) */
export function FastenerDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="fx-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <radialGradient id="fx-pin-shade" cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="rgba(255,255,255,.25)" />
          <stop offset=".6" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(0,0,0,.35)" />
        </radialGradient>
      </defs>
    </svg>
  )
}
