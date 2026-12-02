import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useInView, useReducedMotion } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { PANEL } from './content'

/* DOC. 04 · Cola de revisión con reservas temporales.
   Cinco pasos: cola → cada revisor toma un lote → A termina → la reserva de B vence y vuelve → A sigue.
   Avanza solo cuando está a la vista; se puede pausar y recorrer con los botones. */

type Col = 'queue' | 'a' | 'b' | 'done'
const IDS = [1, 2, 3, 4, 5, 6]

const STEPS: Record<number, Col>[] = [
  { 1: 'queue', 2: 'queue', 3: 'queue', 4: 'queue', 5: 'queue', 6: 'queue' },
  { 1: 'a', 2: 'a', 3: 'a', 4: 'b', 5: 'b', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'b', 5: 'b', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'queue', 5: 'queue', 6: 'queue' },
  { 1: 'done', 2: 'done', 3: 'done', 4: 'a', 5: 'a', 6: 'a' },
]

const COLS: Col[] = ['queue', 'a', 'b', 'done']

export function ReviewQueue() {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [step, setStep] = useState(reduce ? 3 : 0)
  const [playing, setPlaying] = useState(!reduce)

  useEffect(() => {
    if (!playing || !inView) return
    const id = window.setTimeout(() => setStep((s) => (s + 1) % STEPS.length), step === STEPS.length - 1 ? 3000 : 2300)
    return () => window.clearTimeout(id)
  }, [step, playing, inView])

  const where = STEPS[step]
  const leaseOn = (c: Col) => (c === 'a' && (step === 1 || step === 4)) || (c === 'b' && (step === 1 || step === 2))
  const leaseOut = (c: Col) => c === 'b' && step === 3

  return (
    <div className="rq" ref={ref}>
      <LayoutGroup>
        <div className="rq-board">
          {COLS.map((c) => (
            <div key={c} className={`rq-col ${c}`}>
              <span className="rq-h">{PANEL.cols[c][lang]}</span>
              {(c === 'a' || c === 'b') && (
                <span className={`rq-lease ${leaseOn(c) ? 'on' : ''} ${leaseOut(c) ? 'out' : ''}`}>
                  {leaseOut(c) ? PANEL.expired[lang] : PANEL.lease[lang]}
                  <span className="bar" key={c === 'b' && step === 2 ? 'b-1' : `${c}-${step}`} />
                </span>
              )}
              <div className="rq-slot">
                {IDS.filter((i) => where[i] === c).map((i) => (
                  <motion.span
                    key={i}
                    layoutId={`rq-${i}`}
                    className={`rq-card ${c === 'done' ? 'done' : ''}`}
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 22 }}
                  >
                    #{String(i).padStart(3, '0')}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </LayoutGroup>

      <div className="rq-ctrl">
        <p className="rq-cap" aria-live="polite">
          <span className="no">{step + 1}/{STEPS.length}</span> {PANEL.steps[step][lang]}
        </p>
        <div className="rq-btns">
          <button type="button" onClick={() => { setPlaying(false); setStep((s) => (s + STEPS.length - 1) % STEPS.length) }} aria-label={PANEL.prev[lang]}>
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? PANEL.pause[lang] : PANEL.play[lang]}>
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => { setPlaying(false); setStep((s) => (s + 1) % STEPS.length) }} aria-label={PANEL.next[lang]}>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
