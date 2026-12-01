import { motion } from 'motion/react'
import { Kbd } from '@/components/ui/kbd'
import { VERSIONS } from './versions'
import { ToolTable } from './Switcher'

const tilt = [-1.6, 1.1, -0.8, 1.7, -1.2, 0.9]

export default function Landing() {
  return (
    <main className="min-h-screen bg-[#1b1c1e] px-4 pt-20 pb-24 font-[IBM_Plex_Mono] text-[#e9e6da] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 max-w-3xl">
          <p className="mb-4 text-[11px] tracking-[0.22em] text-[#9ea295] uppercase">
            JOB UI-LAB · experiment/ui-lab · no publicado
          </p>
          <h1 className="m-0 text-[clamp(30px,5vw,54px)] leading-[1.05] font-bold tracking-[-0.01em]">
            Cuatro lecturas del HOME
            <br />
            <span className="text-[#c9c6b8]">(+ una variante y una síntesis)</span>
            <br />
            <span className="text-[#9ea295]">en papel, tinta y máquina.</span>
          </h1>
          <p className="mt-6 max-w-[62ch] text-[14px] leading-[26px] text-[#c9c6b8]">
            Mismo contenido que portfolio.fil-grama.com, cuatro objetos distintos. Cada propuesta es un HOME completo con
            shadcn/ui, Magic UI, React Bits y animaciones propias con Motion. El selector de arriba a la derecha cambia de
            propuesta e idioma en cualquier momento.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-[12px] text-[#9ea295]">
            Atajos: <Kbd>1</Kbd>–<Kbd>6</Kbd> propuesta · <Kbd>0</Kbd> índice · <Kbd>L</Kbd> idioma · <Kbd>I</Kbd> ficha técnica
          </p>
        </header>

        <ol className="m-0 grid list-none gap-10 p-0 md:grid-cols-2">
          {VERSIONS.map((v, i) => (
            <motion.li
              key={v.id}
              initial={{ opacity: 0, y: 40, rotate: tilt[i] * 3 }}
              animate={{ opacity: 1, y: 0, rotate: tilt[i] }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.08 * i }}
              whileHover={{ rotate: 0, y: -6 }}
              className="relative bg-[#f4f1e6] text-[#202219] shadow-[0_30px_50px_-24px_rgba(0,0,0,.8),0_2px_6px_rgba(0,0,0,.4)]"
            >
              <a href={v.path} className="block p-6 pb-5 text-inherit no-underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#eae6d6]">
                <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[#262a20]/25 pb-3 text-[11px] tracking-[0.16em] uppercase">
                  <span className="font-bold">Propuesta {v.code}</span>
                  <span className="text-[#6b6e5f]">localhost{v.path}</span>
                </div>
                <h2 className="m-0 text-[24px] leading-tight font-bold">{v.name.es}</h2>
                <p className="mt-1 mb-4 text-[13px] text-[#6b6e5f]">{v.tagline.es}</p>
                <div className="mb-4 flex h-3" aria-hidden="true">
                  {v.swatches.map((s) => (
                    <span key={s} className="flex-1" style={{ background: s }} />
                  ))}
                </div>
                <p className="mb-5 text-[13px] leading-[22px] text-[#3c4033]">{v.concept.es}</p>
                <ToolTable v={v} compact />
                <span className="mt-5 inline-block bg-[#202219] px-3 py-1 text-[12px] tracking-[0.1em] text-[#f4f1e6] uppercase">
                  Abrir propuesta →
                </span>
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </main>
  )
}
