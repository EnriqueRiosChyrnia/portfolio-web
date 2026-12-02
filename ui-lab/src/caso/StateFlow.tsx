import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useLang } from '@/lib/i18n'
import { SIGNUP } from './content'

/* DOC. 03 · Estados del registro.
   Un recorrido de ejemplo avanza por los estados y deja cada salto en el historial (quién y cuándo).
   Con movimiento reducido se muestra el recorrido completo, sin animar. */

type S = keyof typeof SIGNUP.states
type A = keyof typeof SIGNUP.actors

const RUN: { from: S; to: S; by: A; at: string }[] = [
  { from: 'draft', to: 'submitted', by: 'provider', at: '09:12' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '09:12' },
  { from: 'verifying', to: 'back', by: 'staff', at: '11:40' },
  { from: 'back', to: 'draft', by: 'provider', at: '18:03' },
  { from: 'draft', to: 'submitted', by: 'provider', at: '18:05' },
  { from: 'submitted', to: 'verifying', by: 'system', at: '18:05' },
  { from: 'verifying', to: 'approved', by: 'staff', at: '10:21' },
]

const MAIN: S[] = ['draft', 'submitted', 'verifying', 'approved']

export function StateFlow() {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [n, setN] = useState(reduce ? RUN.length : 0)

  useEffect(() => {
    if (reduce || !inView) return
    const id = window.setTimeout(() => setN((v) => (v >= RUN.length ? 0 : v + 1)), n >= RUN.length ? 3200 : n === 0 ? 700 : 1400)
    return () => window.clearTimeout(id)
  }, [n, inView, reduce])

  const cur: S = n === 0 ? 'draft' : RUN[n - 1].to
  const L = SIGNUP.states
  const shown = RUN.slice(0, n)

  return (
    <div className="sf" ref={ref}>
      <div className="sf-track" aria-hidden="true">
        {MAIN.map((s, i) => (
          <div key={s} className="sf-step">
            <span className={`sf-chip ${cur === s ? 'on' : ''} ${s === 'approved' && cur === 'approved' ? 'ok' : ''}`}>
              {cur === s && <motion.span layoutId="sf-dot" className="sf-dot" transition={{ type: 'spring', stiffness: 260, damping: 24 }} />}
              {L[s][lang]}
            </span>
            {i < MAIN.length - 1 && <span className="sf-arrow">→</span>}
          </div>
        ))}
        <div className="sf-back">
          <span className="sf-loop">↺</span>
          <span className={`sf-chip back ${cur === 'back' ? 'on' : ''}`}>
            {cur === 'back' && <motion.span layoutId="sf-dot" className="sf-dot" transition={{ type: 'spring', stiffness: 260, damping: 24 }} />}
            {L.back[lang]}
          </span>
        </div>
      </div>

      <div className="sf-log">
        <span className="ch-k">{SIGNUP.logTitle[lang]}</span>
        <ol aria-label={SIGNUP.logTitle[lang]}>
          <AnimatePresence initial={false}>
            {shown.map((r, i) => (
              <motion.li
                key={i}
                initial={reduce ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <span className="at">{r.at}</span>
                <span className="mv">{L[r.from][lang]} → <b className={r.to === 'back' ? 'red' : r.to === 'approved' ? 'ok' : ''}>{L[r.to][lang]}</b></span>
                <span className="by">{SIGNUP.actors[r.by][lang]}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
      <p className="sf-cap">{SIGNUP.stateCap[lang]}</p>
    </div>
  )
}
