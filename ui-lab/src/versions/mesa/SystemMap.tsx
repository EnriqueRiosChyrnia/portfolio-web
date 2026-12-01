import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import { GridPattern } from '@/components/ui/grid-pattern'
import { useLang } from '@/lib/i18n'
import { STACK_AREAS, type StackArea } from './stack'

type AreaId = StackArea['id']
type Wire = { id: AreaId; d: string; ports: [number, number][] }

/**
 * Gráfico de tecnologías: AWS al centro, conectado con las otras seis áreas.
 * Las líneas salen del borde de AWS y llegan al borde de cada tarjeta: recorren solo el
 * espacio entre columnas, pasan por detrás y nunca cruzan texto.
 * Son asociaciones del stack, no la topología de un sistema.
 */
export function SystemMap({ wide }: { wide: boolean }) {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const uid = useId()
  const mapRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<Partial<Record<AreaId, HTMLElement | null>>>({})
  const [wires, setWires] = useState<Wire[]>([])
  const [active, setActive] = useState<AreaId | null>(null)
  const [open, setOpen] = useState<Partial<Record<AreaId, boolean>>>({})

  /* ── Geometría de las conexiones ── */
  const measure = useCallback(() => {
    const map = mapRef.current
    const aws = cardRefs.current.aws
    if (!map || !aws || !wide) return setWires([])
    // Posición de layout (offset*): no la afectan las transformaciones de entrada ni el realce
    const box = (el: HTMLElement) => ({
      l: el.offsetLeft,
      r: el.offsetLeft + el.offsetWidth,
      t: el.offsetTop,
      b: el.offsetTop + el.offsetHeight,
      h: el.offsetHeight,
    })
    const A = box(aws)
    const out: Wire[] = []
    for (const side of ['left', 'right'] as const) {
      const group = STACK_AREAS.filter((a) => (side === 'left' ? a.col === 1 : a.col === 3)).sort((a, b) => a.row - b.row)
      group.forEach((a, k) => {
        const el = cardRefs.current[a.id]
        if (!el) return
        const T = box(el)
        const x0 = side === 'left' ? A.l : A.r
        const y0 = A.t + (A.h * (k + 1)) / (group.length + 1)
        const x1 = side === 'left' ? T.r : T.l
        const y1 = Math.min(Math.max(T.t + T.h / 2, T.t + 18), T.b - 18)
        const mx = (x0 + x1) / 2
        const f = (n: number) => n.toFixed(1)
        out.push({
          id: a.id,
          d: `M${f(x0)} ${f(y0)} C${f(mx)} ${f(y0)} ${f(mx)} ${f(y1)} ${f(x1)} ${f(y1)}`,
          ports: [[x0, y0], [x1, y1]],
        })
      })
    }
    setWires(out)
  }, [wide])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(() => measure())
    if (mapRef.current) ro.observe(mapRef.current)
    Object.values(cardRefs.current).forEach((el) => el && ro.observe(el))
    document.fonts?.ready.then(measure)
    return () => ro.disconnect()
  }, [measure, lang])

  /* ── Reacción al entorno: la grilla del plano se desplaza apenas con el puntero ── */
  const gx = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 })
  const gy = useSpring(useMotionValue(0), { stiffness: 70, damping: 20 })
  useEffect(() => {
    if (reduce || !wide || !window.matchMedia('(pointer: fine)').matches) return
    const map = mapRef.current
    if (!map) return
    const on = (e: PointerEvent) => {
      const r = map.getBoundingClientRect()
      gx.set(((e.clientX - r.left) / r.width - 0.5) * -10)
      gy.set(((e.clientY - r.top) / r.height - 0.5) * -10)
    }
    const off = () => {
      gx.set(0)
      gy.set(0)
    }
    map.addEventListener('pointermove', on)
    map.addEventListener('pointerleave', off)
    return () => {
      map.removeEventListener('pointermove', on)
      map.removeEventListener('pointerleave', off)
    }
  }, [reduce, wide, gx, gy])

  /** Una conexión se enciende si su tarjeta está activa, o si lo está AWS (centro) */
  const wireLit = (id: AreaId) => active === id || active === 'aws'
  /** Una tarjeta se enciende si está activa, si AWS está activa, o si es AWS y hay otra activa */
  const cardLit = (id: AreaId) => !!active && (active === id || active === 'aws' || id === 'aws')

  return (
    <div className={`v6-map ${wide ? 'wide' : 'rail'} ${active ? 'has-active' : ''}`} ref={mapRef} onPointerLeave={() => setActive(null)}>
      <motion.div className="v6-map-grid" style={{ x: gx, y: gy }} aria-hidden="true">
        <GridPattern width={18} height={18} className="fill-transparent" />
      </motion.div>

      {wide && wires.length > 0 && (
        <>
          <svg className="v6-wires" aria-hidden="true">
            {wires.map((w, i) => (
              <motion.path
                key={w.id}
                d={w.d}
                className={`wire ${wireLit(w.id) ? 'lit' : ''}`}
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.08, ease: [0.65, 0, 0.35, 1] }}
              />
            ))}
            {wires.flatMap((w) =>
              w.ports.map(([x, y], k) => <circle key={`${w.id}-${k}`} cx={x} cy={y} r={3.5} className={`port ${wireLit(w.id) ? 'lit' : ''}`} />),
            )}
          </svg>
          {!reduce &&
            wires.map((w, i) => (
              <span
                key={`${w.id}-pkt-${w.d}`}
                className={`v6-pkt ${wireLit(w.id) ? 'lit' : ''}`}
                aria-hidden="true"
                style={{
                  offsetPath: `path('${w.d}')`,
                  animationDuration: `${5.2 + (i % 3) * 0.9}s`,
                  animationDelay: `${1.4 + i * 0.75}s`,
                  animationDirection: i % 2 ? 'reverse' : 'normal',
                }}
              />
            ))}
        </>
      )}

      {STACK_AREAS.map((a, i) => {
        const descId = `${uid}-${a.id}`
        const isOpen = !!open[a.id]
        return (
          <motion.article
            key={a.id}
            ref={(el: HTMLElement | null) => {
              cardRefs.current[a.id] = el
            }}
            className={`v6-tc ${a.emphasis ? 'emph' : ''} ${cardLit(a.id) ? 'lit' : ''} ${active === a.id ? 'active' : ''}`}
            style={wide ? { gridColumn: a.col, gridRow: a.row } : undefined}
            data-area={a.id}
            onPointerEnter={() => setActive(a.id)}
            onFocus={() => setActive(a.id)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive(null)
            }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.05 * i }}
          >
            <h3>{a.title[lang]}</h3>
            <ul className="items">
              {a.items.map((it) => (
                <li key={it.label.en}>
                  {it.label[lang]}
                  {it.sub && (
                    <ul className="sub">
                      {it.sub.map((s) => (
                        <li key={s.en}>{s[lang]}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {a.note && <p className="note">{a.note[lang]}</p>}
            <div className="foot">
              <button
                type="button"
                className="more"
                aria-expanded={isOpen}
                aria-controls={isOpen ? descId : undefined}
                onClick={() => setOpen((o) => ({ ...o, [a.id]: !o[a.id] }))}
              >
                {isOpen ? <Minus size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
                <span>{t({ en: 'Details', es: 'Detalle' })}</span>
                <span className="sr-only">: {a.title[lang]}</span>
              </button>
            </div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="desc"
                  id={descId}
                  className="desc"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                >
                  <p>{a.desc[lang]}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        )
      })}
    </div>
  )
}
