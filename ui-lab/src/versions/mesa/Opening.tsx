import { useRef } from 'react'
import { useLang } from '@/lib/i18n'
import { ProfileLetter } from './ProfileLetter'
import { CardFastener, FastenerDefs, IdentityFastener, isHanging, type Finish } from './Fasteners'
import { HangDefs, WireOverlay } from './Hanging'
import './opening.css'

/**
 * Apertura del home (opción C, «Two sheets side by side»): ficha de identidad a la izquierda,
 * «Quién soy y cómo trabajo» a la derecha y las tres tarjetas en una fila debajo.
 * Por debajo de 1080 px se apila. `finish` define cómo se sujetan los papeles a la plancha.
 */
export function Opening({
  finish = 'none',
  sectionId = 'perfil',
  experienceHref = '#experiencia',
}: {
  finish?: Finish
  sectionId?: string
  experienceHref?: string
}) {
  const { c } = useLang()
  const titleId = `${sectionId}-title`
  const rootRef = useRef<HTMLDivElement>(null)
  return (
    <div ref={rootRef} className={`v6-sec opening opening--c finish-${finish}${isHanging(finish) ? ' hanging' : ''}`}>
      {finish !== 'none' && <FastenerDefs />}
      {isHanging(finish) && <HangDefs />}
      {finish === 'wood' && <WireOverlay />}
      <header className="opening-identity v6-sheet">
        <IdentityFastener finish={finish} />
        <h1>Enrique Emmanuel Rios Chyrnia</h1>
        <p className="opening-role" lang="en">Full Stack Developer &amp; Solutions Architect</p>
      </header>
      <section id={sectionId} className="opening-profile" aria-labelledby={titleId}>
        <header className="v6-sechead">
          <span className="no">DOC. 01</span>
          <h2 id={titleId}>{c.profile.title}</h2>
        </header>
        <div className="v6-sheet pa-a opening-letter" data-folio="EC · 01">
          <ProfileLetter
            experienceHref={experienceHref}
            paper={finish === 'none'}
            cardDecor={finish === 'none' ? undefined : (i) => <CardFastener finish={finish} index={i} />}
          />
        </div>
      </section>
    </div>
  )
}
