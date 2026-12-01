import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import FlipCard from '@/components/FlipCard'
import { useLang } from '@/lib/i18n'

/** Ancho real de la celda: FlipCard necesita medidas en píxeles. */
function useCellWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, w }
}

/** Glifos dibujados a pluma: se trazan al entrar en vista. */
function Glyph({ n }: { n: number }) {
  const draw = (d: string, delay: number, red = false, w = 2) => (
    <motion.path
      d={d}
      fill="none"
      stroke={red ? '#a8322a' : '#1f2520'}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  )
  return (
    <svg className="glyph" viewBox="0 0 120 52" aria-hidden="true">
      {n === 0 && (
        <>
          {draw('M4 16 h22 v20 h-22 z', 0.2)}
          {draw('M30 26 h14 m-5 -5 l5 5 l-5 5', 0.45)}
          {draw('M49 16 h22 v20 h-22 z', 0.6)}
          {draw('M75 26 h14 m-5 -5 l5 5 l-5 5', 0.85)}
          {draw('M94 16 h22 v20 h-22 z M99 26 l4 4 l8 -9', 1.0, true, 2.4)}
        </>
      )}
      {n === 1 && (
        <>
          {draw('M30 8 h60 v10 h-60 z', 0.2)}
          {draw('M30 22 h60 v10 h-60 z', 0.4)}
          {draw('M30 36 h60 v10 h-60 z', 0.6)}
          {draw('M37 13 h3 M37 27 h3 M37 41 h3', 0.85, true, 2.6)}
          {draw('M90 13 h16 v28 h-16', 0.95)}
        </>
      )}
      {n === 2 && (
        <>
          {draw('M60 6 L88 46 H32 Z', 0.2)}
          {draw('M60 20 v13', 0.7, true, 3)}
          {draw('M60 39 v0.5', 0.9, true, 3.4)}
        </>
      )}
    </svg>
  )
}

export function MethodCards() {
  const { c, t } = useLang()
  const { ref, w } = useCellWidth()
  const cardW = Math.max(240, w)
  const H = 256
  const boxes = c.profile.boxes

  return (
    <div className="v6-methods">
      <div className="v6-methods-grid">
        {boxes.map((b, i) => (
          <motion.div
            key={b.t}
            ref={i === 0 ? ref : undefined}
            className="cell"
            // se reparten desde un mazo en el centro
            initial={{ x: (1 - i) * 120, y: 24, rotate: (1 - i) * 6, opacity: 0 }}
            whileInView={{ x: 0, y: 0, rotate: [-0.8, 0.5, -0.4][i], opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.1 + 0.12 * i }}
          >
            {w > 0 && (
              <FlipCard
                width={cardW}
                height={H}
                radius={3}
                background="#fbf8ee"
                color="#1f2520"
                shadowOpacity={0.4}
                tiltMax={6}
                hoverScale={1.02}
                glare={false}
                stiffness={150}
                damping={17}
                ariaLabel={t({ en: `${b.t}: flip the card to read it`, es: `${b.t}: dar vuelta la ficha para leerla` })}
                front={
                  <div className="v6-mc front">
                    <div className="top">
                      <span>{t({ en: 'How I work', es: 'Cómo trabajo' })}</span>
                      <span>{String(i + 1).padStart(2, '0')} / 03</span>
                    </div>
                    <Glyph n={i} />
                    <h3>{b.t}</h3>
                    <span className="flip">↻ {t({ en: 'Flip', es: 'Dar vuelta' })}</span>
                  </div>
                }
                back={
                  <div className="v6-mc back">
                    <div className="top">
                      <span>{b.t}</span>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <p>{b.d}</p>
                    <span className="flip">↺ {t({ en: 'Back', es: 'Volver' })}</span>
                  </div>
                }
              />
            )}
          </motion.div>
        ))}
      </div>
      <ul className="sr-only">
        {boxes.map((b) => (
          <li key={b.t}>{b.t}: {b.d}</li>
        ))}
      </ul>
    </div>
  )
}
