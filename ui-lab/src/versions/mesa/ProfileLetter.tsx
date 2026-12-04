import { useEffect, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import TiltedCard from '@/components/TiltedCard'
import BlurText from '@/components/BlurText'
import { MEDIA, PORTRAIT } from '@/content'
import { useLang } from '@/lib/i18n'
import { PROFILE_CARDS, PROFILE_INTRO, PROFILE_TEAM, type ProfileCard } from './profile'
import awsBadge from './aws-certified-cloud-practitioner.png'
import './profile-letter.css'

/** Mantiene «RISC-V» en una sola línea */
const nb = (s: string) => s.split(/(RISC-V)/).map((p, k) => (p === 'RISC-V' ? <span key={k} className="whitespace-nowrap">{p}</span> : p))

/** Hoja crema con pinza (fondo compartido de las tres tarjetas). Registro: recursos/home-tarjetas-pinza/README.md */
const PAPER = MEDIA + 'v6/tarjeta-papel-pinza.webp'
const CREDENTIAL = 'https://www.credly.com/badges/3174d481-1945-48ee-b1f0-50667d706d40/public_url'

/**
 * «Quién soy y cómo trabajo» — carta con foto (alternativa A).
 * Retrato que se inclina hacia quien lee, presentación que se enfoca palabra por palabra,
 * firma a mano y tres fichas con pestaña de color (los tonos de las carpetas de proyectos).
 * Devuelve el contenido de la hoja; quien lo usa pone la hoja (.v6-sheet.pa-a).
 * `paper`: cada tarjeta es la foto de una hoja colgada de una pinza; títulos, textos y pestañas siguen en HTML/CSS.
 */
export function ProfileLetter({
  experienceHref,
  cardDecor,
  paper = false,
}: {
  experienceHref: string
  cardDecor?: (index: number) => ReactNode
  paper?: boolean
}) {
  const { c, lang, t } = useLang()
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paper && window.location.hash === '#certificacion-aws') {
      document.getElementById('certificacion-aws')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [paper])
  const emurv = c.projects.items.find((p) => p.id === 'emurv')?.href
  const href = (card: ProfileCard) => (card.link?.to === 'experience' ? experienceHref : emurv)
  const tabs = ['#7a5f25', '#4a5f40', '#8a3f2c']
  return (
    <>
      <div className="pa-a-top">
        <figure className="pa-a-photo">
          <TiltedCard
            imageSrc={PORTRAIT}
            altText={c.hero.photoAlt}
            containerHeight="330px"
            containerWidth="250px"
            imageHeight="330px"
            imageWidth="250px"
            radius={3}
            rotateAmplitude={9}
            scaleOnHover={1.03}
            glare={0.18}
            shadow={0.45}
            showTooltip={false}
            flipOnClick={false}
            gyroscope={false}
          />
          <figcaption className="pa-a-sign" aria-hidden="true">Enrique</figcaption>
        </figure>
        <div className="pa-a-words">
          {reduce ? (
            <p className="pa-a-lede">{PROFILE_INTRO[lang]}</p>
          ) : (
            <BlurText text={PROFILE_INTRO[lang]} animateBy="words" direction="bottom" delay={28} stepDuration={0.32} className="pa-a-lede" />
          )}
          <p className="pa-a-team">{PROFILE_TEAM[lang]}</p>
        </div>
      </div>
      <div className={paper ? 'pa-a-cards pa-a-cards--paper' : 'pa-a-cards'}>
        {PROFILE_CARDS.map((card, i) => {
          const certification = paper && card.id === 'learning'
          const body = (
            <>
              <p>{nb(card.text[lang])}</p>
              {card.link && (
                <a className="go" href={href(card)}>
                  {card.link.label[lang]} <span aria-hidden="true">→</span>
                </a>
              )}
            </>
          )
          return (
            <motion.article
              key={card.id}
              className={`pa-a-card${paper ? ' pa-a-card--paper' : ''}${certification ? ' pa-a-card--certification' : ''}`}
              style={{ ['--tab' as string]: tabs[i], ...(paper ? { transformOrigin: '80.5% 12%' } : null) }}
              initial={{ y: 26, opacity: 0, rotate: [-1.2, 0.8, -0.6][i] * 2 }}
              whileInView={{ y: 0, opacity: 1, rotate: paper ? 0 : [-1.2, 0.8, -0.6][i] }}
              whileHover={paper ? { rotate: [-0.8, 0.8, -0.8][i] } : { y: -5, rotate: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.1 * i }}
            >
              {certification ? (
                <div className="pc-certificate" id="certificacion-aws">
                  <h3><span>{t({ es: 'Certificación AWS', en: 'AWS certification' })}</span></h3>
                  <div className="pc-credential">
                    <img src={awsBadge} alt="" width={600} height={600} loading="lazy" decoding="async" />
                    <div>
                      <p className="pc-credential-name" lang="en">AWS Certified Cloud Practitioner</p>
                      <a className="go pc-credential-link" href={CREDENTIAL}>
                        {t({ es: 'Ver credencial', en: 'View credential' })} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                  <p className="pc-credential-next">
                    {t({
                      es: 'Ahora me estoy preparando para el examen AWS Solutions Architect – Associate.',
                      en: 'I’m now preparing for the AWS Solutions Architect – Associate exam.',
                    })}
                  </p>
                </div>
              ) : (
                <>
                  {paper && <img className="pc-paper" src={PAPER} alt="" width={1440} height={1078} loading="lazy" decoding="async" />}
                  {paper && <span className="pc-edge" aria-hidden="true" />}
                  {cardDecor?.(i)}
                  <h3><span>{card.title[lang]}</span></h3>
                  {paper ? <div className="pc-copy">{body}</div> : body}
                </>
              )}
            </motion.article>
          )
        })}
      </div>
      <span className="sr-only">{t({ en: 'Signed: Enrique', es: 'Firmado: Enrique' })}</span>
    </>
  )
}
