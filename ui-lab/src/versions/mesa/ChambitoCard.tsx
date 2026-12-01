import { Fragment, useEffect, useRef, type RefObject } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Info } from 'lucide-react'
import Magnet from '@/components/Magnet'
import { MEDIA } from '@/content'
import { useLang } from '@/lib/i18n'
import { CHAMBITO as K } from './chambito'
import { AppleIcon, GooglePlayIcon } from './StoreIcons'
import './chambito.css'

/* «Experiencia en Chambito» del HOME 06. Textos en chambito.ts; estilos en chambito.css.
   Las piezas compartidas también las usa el comparador /chambito (ChambitoAlternativas.tsx). */

/* ── Piezas compartidas ── */
export function Logo({ big = false }: { big?: boolean }) {
  return (
    <div className={`ch-logo ${big ? 'big' : ''}`}>
      <img className="icon" src={MEDIA + 'v6/chambito-icon.svg'} alt="" width={big ? 88 : 56} height={big ? 88 : 56} />
      <img className="word" src={MEDIA + 'v6/chambito-logotipo.png'} alt="Chambito" width={150} height={22} />
    </div>
  )
}

export function Stores({ big = false, magnet = false }: { big?: boolean; magnet?: boolean }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const items = [
    { href: K.stores.appStore, icon: <AppleIcon size={big ? 26 : 20} />, small: t({ en: 'Download on the', es: 'Descargar en' }), name: 'App Store', aria: t({ en: 'Chambito on the App Store', es: 'Chambito en App Store' }) },
    { href: K.stores.googlePlay, icon: <GooglePlayIcon size={big ? 24 : 20} />, small: t({ en: 'Get it on', es: 'Disponible en' }), name: 'Google Play', aria: t({ en: 'Chambito on Google Play', es: 'Chambito en Google Play' }) },
  ]
  return (
    <div className={`ch-stores ${big ? 'big' : ''}`}>
      {items.map((s) => {
        const a = (
          <a className="v6-store" href={s.href} target="_blank" rel="noopener" aria-label={s.aria}>
            {s.icon}
            <span><small>{s.small}</small>{s.name}</span>
          </a>
        )
        return magnet && !reduce ? (
          <Magnet key={s.name} padding={40} magnetStrength={6} maxOffset={8} scale={1.03}>{a}</Magnet>
        ) : (
          <div key={s.name}>{a}</div>
        )
      })}
    </div>
  )
}

export function Cta({ className = '' }: { className?: string }) {
  const { c, lang } = useLang()
  return (
    <a className={`v6-btn ink ${className}`} href={c.experience.href}>
      {K.cta[lang]}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

/** Desplegable discreto: <details> nativo, se abre con clic, toque o teclado (Enter/Espacio) */
export function Diagrams() {
  const { lang } = useLang()
  return (
    <details className="ch-note">
      <summary>
        <Info size={12} aria-hidden="true" />
        {K.diagramsTitle[lang]}
      </summary>
      <p>{K.diagrams[lang]}</p>
    </details>
  )
}

/* ── C · Rol y aporte primero, con la app colgada al lado ── */

/** Péndulo amortiguado para la etiqueta: se balancea al aparecer, con el paso del cursor y con un toque.
    Con movimiento reducido queda quieta. */
function useSwing(ref: RefObject<HTMLElement | null>, rest = 1.5) {
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const st = { a: rest, w: 0 }
    let raf = 0
    let last = 0
    const apply = () => { el.style.rotate = `${st.a.toFixed(2)}deg` }
    const step = (t: number) => {
      const dt = Math.min(0.033, last ? (t - last) / 1000 : 0.016)
      last = t
      st.w += (-38 * (st.a - rest) - 4.2 * st.w) * dt
      st.a += st.w * dt
      apply()
      if (Math.abs(st.a - rest) + Math.abs(st.w) * 0.05 > 0.01) raf = requestAnimationFrame(step)
      else { raf = 0; last = 0 }
    }
    const kick = (v: number) => { st.w += v; if (!raf) raf = requestAnimationFrame(step) }
    apply()
    if (reduce) return
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { io.disconnect(); st.a = -3; kick(0) } }, { threshold: 0.4 })
    io.observe(el)
    let lx = 0, lt = 0
    const move = (e: PointerEvent) => {
      const now = performance.now()
      if (lt && now - lt < 80) kick(Math.max(-7, Math.min(7, ((e.clientX - lx) / (now - lt)) * 1.6)))
      lx = e.clientX; lt = now
    }
    const leave = () => { lt = 0 }
    const tap = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a')) return
      const r = el.getBoundingClientRect()
      kick((e.clientX - (r.left + r.width / 2)) > 0 ? -14 : 14)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', tap)
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerdown', tap) }
  }, [ref, reduce, rest])
}

/** Ficha del home (opción C elegida el 01/12/2026): contenido de la hoja, quien la usa pone la hoja `.v6-sheet.ch-c`. */
export function ChambitoCard() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const tag = useRef<HTMLElement>(null)
  useSwing(tag)
  const roleWords = K.role[lang].split(' ')
  const words = K.contribution[lang].split(' ')
  const view = { once: true, margin: '-80px 0px' } as const
  // tiempos: el rol entra primero y después el aporte palabra por palabra
  const roleEnd = 0.15 + roleWords.length * 0.07
  const textEnd = roleEnd + words.length * 0.035 + 0.2
  return (
    <>
      <div className="ch-c-main" key={lang}>
          <motion.p className="ch-meta" initial={reduce ? false : { opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ duration: 0.5 }}>
            {K.company} · {K.dates[lang]}
          </motion.p>
          <p className="ch-role big" aria-label={K.role[lang]}>
            {roleWords.map((w, i) => (
              <Fragment key={i}>
                <span className="ch-slot" aria-hidden="true">
                  <motion.span
                    initial={reduce ? false : { y: '105%' }}
                    whileInView={{ y: 0 }}
                    viewport={view}
                    transition={{ type: 'spring', stiffness: 120, damping: 17, delay: 0.15 + i * 0.07 }}
                  >
                    {w}
                  </motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </p>
          <p className="ch-contrib lead" aria-label={K.contribution[lang]}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { opacity: 0, filter: 'blur(8px)', y: 8 }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  viewport={view}
                  transition={{ duration: 0.35, delay: roleEnd + i * 0.035 }}
                >
                  {w}
                </motion.span>{' '}
              </Fragment>
            ))}
          </p>
          <motion.div className="ch-actions" initial={reduce ? false : { opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={view} transition={{ duration: 0.45, delay: textEnd }}>
            <Cta className="ch-go" />
          </motion.div>
          <Diagrams />
        </div>
        <motion.aside
          ref={tag}
          className="ch-c-tag"
          aria-label={t({ en: 'The app', es: 'La app' })}
          initial={reduce ? false : 'hidden'}
          whileInView="shown"
          viewport={{ once: true, margin: '-60px 0px' }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } } }}
        >
          <span className="hole" aria-hidden="true" />
          <span className="sheen" aria-hidden="true" />
          <div className="ch-logo">
            <motion.img
              className="icon"
              src={MEDIA + 'v6/chambito-icon.svg'}
              alt=""
              width={56}
              height={56}
              variants={{ hidden: { scale: 0.3, rotate: -25, opacity: 0 }, shown: { scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 13 } } }}
            />
            <motion.img
              className="word"
              src={MEDIA + 'v6/chambito-logotipo.png'}
              alt="Chambito"
              width={150}
              height={22}
              variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.6, ease: [0.3, 0.7, 0.2, 1] } } }}
            />
          </div>
          <motion.p
            className="ch-product"
            variants={{ hidden: { opacity: 0, y: 14 }, shown: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            {K.product[lang]}
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 170, damping: 16 } } }}>
            <Stores magnet />
          </motion.div>
        </motion.aside>
    </>
  )
}

