import { useEffect, useState } from 'react'
import { NoiseTexture } from '@/components/ui/noise-texture'
import { useLang } from '@/lib/i18n'
import { Opening } from './Opening'
import type { Finish } from './Fasteners'
import './mesa.css'
import './perfil-alt.css'

/* Comparador de acabados para la apertura C: cómo quedan sujetos a la plancha
   la ficha de identidad y las tres tarjetas. El contenido es el mismo en todas. */

type Item = { id: string; finish: Finish; code: string; es: string; en: string; ideaEs: string; ideaEn: string; tools: string[] }

const ITEMS: Item[] = [
  {
    id: 'integrada', finish: 'none', code: 'C', es: 'C integrada (en el home)', en: 'C as integrated (home)',
    ideaEs: 'La composición aprobada, tal como está ahora en el home: sin sujetadores.',
    ideaEn: 'The approved composition as it is now on the home: no fasteners.',
    tools: ['TiltedCard · React Bits', 'BlurText · React Bits', 'Motion'],
  },
  {
    id: 'chinchetas', finish: 'pin', code: '1', es: 'Chinchetas', en: 'Push pins',
    ideaEs: 'Una chincheta esmaltada por papel, con su sombra. Al entrar en pantalla se clavan con un golpe breve. La ficha lleva una roja y cada tarjeta repite el color de su pestaña.',
    ideaEn: 'One enamel push pin per sheet, with its shadow. They press in with a short tap when they enter the screen. The ID sheet gets a red one and each card repeats its tab colour.',
    tools: ['SVG propio', 'Motion'],
  },
  {
    id: 'cinta', finish: 'tape', code: '2', es: 'Cinta de papel', en: 'Paper tape',
    ideaEs: 'Tiras de cinta semitransparente con bordes rasgados y fibra visible, en esquinas opuestas. Se estiran al aparecer. Es la misma cinta del post-it de experiencia.',
    ideaEn: 'Translucent paper tape with torn ends and visible fibre, on opposite corners. It stretches on as it appears. Same tape as the experience post-it.',
    tools: ['Noise Texture · Magic UI', 'Motion'],
  },
  {
    id: 'imanes', finish: 'magnet', code: '3', es: 'Imanes', en: 'Magnets',
    ideaEs: 'Imanes redondos como en una pizarra metálica. Solo el imán se acerca apenas al cursor; el papel y el texto no se mueven.',
    ideaEn: 'Round magnets as on a metal board. Only the magnet eases slightly towards the cursor; the paper and text stay still.',
    tools: ['Magnet · React Bits', 'Motion'],
  },
  {
    id: 'pinzas', finish: 'clip', code: '4', es: 'Pinzas metálicas', en: 'Binder clips',
    ideaEs: 'Pinzas negras con patas de alambre que muerden el borde superior. Se cierran con un resorte breve; combinan con el clip de la foto.',
    ideaEn: 'Black binder clips with wire handles biting the top edge. They snap shut with a short spring and match the clip on the photo.',
    tools: ['SVG propio', 'Motion'],
  },
]

export default function AperturaAlternativas() {
  const { lang } = useLang()
  const es = lang === 'es'
  const [cur, setCur] = useState(ITEMS[0].id)
  useEffect(() => {
    const io = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ITEMS.forEach((it) => {
      const el = document.getElementById(it.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    document.title = 'Apertura · acabados — UI Lab'
  }, [])

  return (
    <div className="v6 pa">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />
      <nav className="pa-nav" aria-label={es ? 'Alternativas' : 'Alternatives'}>
        <span className="pa-nav-t">{es ? 'Apertura · acabados' : 'Opening · finishes'}</span>
        {ITEMS.map((it) => (
          <a key={it.id} href={`#${it.id}`} className="v6-dymo" aria-current={cur === it.id ? 'true' : undefined}>
            {it.code} · {es ? it.es : it.en}
          </a>
        ))}
      </nav>
      <p className="pa-intro">
        {es
          ? 'Misma apertura C en todas; solo cambia cómo se sujetan a la plancha la ficha de identidad y las tres tarjetas.'
          : 'Same opening C in all of them; only the way the ID sheet and the three cards are held to the mat changes.'}
      </p>
      {ITEMS.map((it) => (
        <section key={it.id} id={it.id} className="pa-band" aria-labelledby={`${it.id}-t`}>
          <div className="pa-band-head">
            <span className="pa-code">{it.code}</span>
            <div>
              <h1 id={`${it.id}-t`}>{es ? it.es : it.en}</h1>
              <p>{es ? it.ideaEs : it.ideaEn}</p>
            </div>
            <ul className="pa-tools" aria-label={es ? 'Recursos' : 'Resources'}>
              {it.tools.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="pa-stage">
            <Opening finish={it.finish} sectionId={`perfil-${it.id}`} experienceHref="/mesa#experiencia" />
          </div>
        </section>
      ))}
      <footer className="pa-foot">UI Lab · {es ? 'prueba de acabados, no aplicada al home' : 'finish test, not applied to the home'}</footer>
    </div>
  )
}
