import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Project } from '@/content'
import { useLang } from '@/lib/i18n'
import { ProjectTag } from './ProjectTag'
import { SCREENS } from './screens'

/**
 * Mesa de luz: abre la carpeta de un proyecto en la imagen elegida.
 * Cabecera con nombre, etiqueta (la misma de la tarjeta), «Ver proyecto» y cierre; la imagen ocupa el ancho;
 * debajo, flechas y contador, título y pie, y las miniaturas en una sola fila.
 * Los colores se definen en el propio visor (.v6-viewer): el diálogo se monta en <body> y no hereda las variables de .v6.
 * El foco vuelve al control que lo abrió desde Mesa (openView/closeView).
 */
export function Viewer({ project, start, onClose }: { project: Project | null; start: number; onClose: () => void }) {
  const { lang, c, t } = useLang()
  const [[index, dir], setPage] = useState<[number, number]>([start, 0])
  const screens = project ? SCREENS[project.id] : []
  const n = screens.length
  const thumbs = useRef<HTMLDivElement>(null)

  useEffect(() => setPage([start, 0]), [start, project])

  // la miniatura activa queda a la vista en la fila desplazable
  useEffect(() => {
    const el = thumbs.current?.querySelector<HTMLElement>('[aria-current="true"]')
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
  }, [index])

  const go = (step: number) => setPage(([i]) => [(i + step + n) % n, step])
  const jump = (to: number) => setPage(([i]) => [to, to > i ? 1 : -1])
  const s = screens[index]

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -480) go(1)
    else if (info.offset.x > 70 || info.velocity.x > 480) go(-1)
  }

  const counter = `${String(index + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`

  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      {project && s && (
        <DialogContent
          showCloseButton={false}
          className="v6-viewer max-w-[calc(100%-1.5rem)] gap-0 rounded-[3px] p-0 ring-0 sm:max-w-[1180px]"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
        >
          <header className="v6v-head">
            <div className="v6v-id">
              <DialogTitle className="v6v-title">{project.name}</DialogTitle>
              <ProjectTag id={project.id} />
            </div>
            <a className="v6-btn line v6v-go" href={project.href}>
              {c.projects.cta.replace(' →', '')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <DialogClose className="v6v-close" aria-label={t({ en: 'Close', es: 'Cerrar' })}>
              <X size={18} aria-hidden="true" />
            </DialogClose>
          </header>
          <DialogDescription className="sr-only">
            {t({ en: 'Project gallery. Use the left and right arrow keys to change image; Escape closes it.', es: 'Galería del proyecto. Usá las flechas izquierda y derecha para cambiar de imagen; Escape la cierra.' })}
          </DialogDescription>

          <figure className="v6v-stage">
            <div className={`v6v-frame ${s.kind}`}>
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.img
                  key={s.src[lang]}
                  src={s.src[lang]}
                  alt={s.alt[lang]}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ x: d * 90, opacity: 0, rotate: d * 1.2 }),
                    center: { x: 0, opacity: 1, rotate: 0 },
                    exit: (d: number) => ({ x: d * -90, opacity: 0, rotate: d * -1.2 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  drag={n > 1 ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.55}
                  onDragEnd={onDragEnd}
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            <div className="v6v-bar">
              {n > 1 && (
                <div className="v6v-step">
                  <button type="button" className="v6v-nav" onClick={() => go(-1)} aria-label={t({ en: 'Previous image', es: 'Imagen anterior' })}>
                    <ArrowLeft size={17} aria-hidden="true" />
                  </button>
                  <span className="v6v-count" aria-hidden="true">{counter}</span>
                  <button type="button" className="v6v-nav" onClick={() => go(1)} aria-label={t({ en: 'Next image', es: 'Imagen siguiente' })}>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              )}
              {s.kind === 'diagram' && (
                <a className="v6v-full" href={s.src[lang]} target="_blank" rel="noopener">
                  <Maximize2 size={13} aria-hidden="true" />
                  {t({ en: 'Full-size diagram', es: 'Diagrama a tamaño completo' })}
                  <span className="sr-only">{t({ en: '(opens in a new tab)', es: '(se abre en otra pestaña)' })}</span>
                </a>
              )}
            </div>

            <figcaption className="v6v-cap" aria-live="polite">
              <span className="sr-only">{t({ en: `Image ${index + 1} of ${n}.`, es: `Imagen ${index + 1} de ${n}.` })} </span>
              <b>{s.title[lang]}.</b> {s.caption[lang]}
            </figcaption>

            {n > 1 && (
              <div className="v6v-thumbs" ref={thumbs} role="group" aria-label={t({ en: 'Images', es: 'Imágenes' })}>
                {screens.map((sc, i) => (
                  <button
                    type="button"
                    key={sc.title.en}
                    className={`v6v-thumb ${sc.kind}`}
                    aria-current={i === index ? 'true' : undefined}
                    aria-label={`${i + 1}. ${sc.title[lang]}`}
                    onClick={() => jump(i)}
                  >
                    <img src={sc.thumb[lang]} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </figure>
        </DialogContent>
      )}
    </Dialog>
  )
}
