import { useRef, type CSSProperties, type RefObject } from 'react'
import { motion } from 'motion/react'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { GridPattern } from '@/components/ui/grid-pattern'
import { useLang } from '@/lib/i18n'

/** Mapa de sistema del stack (de la propuesta 04), dibujado en tinta sobre el mismo papel de la página. */
export function SystemMap({ wide }: { wide: boolean }) {
  const { c } = useLang()
  const mapRef = useRef<HTMLDivElement>(null)
  const coreRef = useRef<HTMLDivElement>(null)
  const n1 = useRef<HTMLDivElement>(null)
  const n2 = useRef<HTMLDivElement>(null)
  const n3 = useRef<HTMLDivElement>(null)
  const n4 = useRef<HTMLDivElement>(null)
  const n5 = useRef<HTMLDivElement>(null)
  const refs: RefObject<HTMLDivElement | null>[] = [n1, n2, n3, n4, n5]
  // grilla 3×3 en pantallas anchas: APIs, Datos, Seguridad, Cloud, Frontend alrededor del núcleo
  const place: CSSProperties[] = [
    { gridColumn: 1, gridRow: 1 },
    { gridColumn: 3, gridRow: 1 },
    { gridColumn: 3, gridRow: 2 },
    { gridColumn: 2, gridRow: 3 },
    { gridColumn: 1, gridRow: 2 },
  ]
  const [core, ...rest] = c.stack.groups

  return (
    <div className="v6-map" ref={mapRef}>
      <GridPattern width={18} height={18} className="v6-map-grid fill-transparent" aria-hidden="true" />
      <motion.div
        className="v6-node core"
        ref={coreRef}
        data-tag="CORE"
        style={wide ? { gridColumn: 2, gridRow: 2 } : undefined}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 240, damping: 18 }}
      >
        <h3>{core.h}</h3>
        <ul>{core.items.map((it) => <li key={it}>{it}</li>)}</ul>
      </motion.div>
      {rest.map((g, i) => (
        <motion.div
          key={g.h}
          ref={refs[i]}
          className={`v6-node ${i === 4 ? 'dim' : ''}`}
          data-tag={`N-${String(i + 2).padStart(2, '0')}`}
          style={wide ? place[i] : undefined}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.15 + 0.08 * i }}
        >
          <h3>{g.h}</h3>
          <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
        </motion.div>
      ))}
      {refs.map((r, i) => (
        <AnimatedBeam
          key={i}
          containerRef={mapRef}
          fromRef={r}
          toRef={coreRef}
          curvature={wide ? (i % 2 ? 26 : -26) : 0}
          pathColor="#1f2520"
          pathOpacity={0.3}
          pathWidth={1.5}
          gradientStartColor="#a8322a"
          gradientStopColor="#3a4038"
          duration={4.2 + i * 0.5}
          delay={0.6 + i * 0.35}
          reverse={i === 3}
        />
      ))}
    </div>
  )
}
