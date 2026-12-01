import { useEffect, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Kbd } from '@/components/ui/kbd'
import type { Project } from '@/content'
import { Rich, useLang } from '@/lib/i18n'
import { SCREENS } from './screens'

/**
 * Mesa de luz: abre la carpeta de un proyecto en la pantalla elegida.
 * Los colores se definen en el propio visor (.v6-viewer): el diálogo se monta en <body>,
 * fuera de la página, y no hereda las variables de .v6.
 */
export function Viewer({ project, start, onClose }: { project: Project | null; start: number; onClose: () => void }) {
  const { lang, c, t } = useLang()
  const [[index, dir], setPage] = useState<[number, number]>([start, 0])
  const screens = project ? SCREENS[project.id] : []
  const n = screens.length

  useEffect(() => setPage([start, 0]), [start, project])

  const go = (step: number) => setPage(([i]) => [(i + step + n) % n, step])
  const jump = (to: number) => setPage(([i]) => [to, to > i ? 1 : -1])
  const s = screens[index]

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -480) go(1)
    else if (info.offset.x > 70 || info.velocity.x > 480) go(-1)
  }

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
            <div>
              <span className="v6v-kicker">{project.role}</span>
              <DialogTitle className="v6v-title">{project.name}</DialogTitle>
            </div>
            <span className={`v6-stamp ${project.tone}`}>{project.stamp}</span>
            <DialogClose className="v6v-close" aria-label={t({ en: 'Close', es: 'Cerrar' })}>
              <X size={18} aria-hidden="true" />
            </DialogClose>
          </header>
          <DialogDescription className="sr-only">
            {t({ en: 'Screens and summary of the project. Use the arrow keys to change screen.', es: 'Pantallas y resumen del proyecto. Usá las flechas para cambiar de pantalla.' })}
          </DialogDescription>

          <div className="v6v-body">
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
                {n > 1 && (
                  <>
                    <button type="button" className="v6v-nav prev" onClick={() => go(-1)} aria-label={t({ en: 'Previous screen', es: 'Pantalla anterior' })}>
                      <ArrowLeft size={18} aria-hidden="true" />
                    </button>
                    <button type="button" className="v6v-nav next" onClick={() => go(1)} aria-label={t({ en: 'Next screen', es: 'Pantalla siguiente' })}>
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
              <figcaption className="v6v-cap" aria-live="polite">
                <span className="no">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                <b>{s.title[lang]}</b>
                <span>{s.caption[lang]}</span>
              </figcaption>
              {n > 1 && (
                <div className="v6v-thumbs" role="group" aria-label={t({ en: 'Screens', es: 'Pantallas' })}>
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
                  <span className="v6v-keys" aria-hidden="true">
                    <Kbd>←</Kbd> <Kbd>→</Kbd>
                  </span>
                </div>
              )}
            </figure>

            <aside className="v6v-side">
              <p className="v6v-note">
                <Rich text={project.note} hl={(x, i) => <mark key={i}>{x}</mark>} />
              </p>
              {project.figures.length > 0 && (
                <dl className="v6v-figs">
                  {project.figures.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="v6v-tags">
                {project.tags.map((tg) => (
                  <Badge key={tg} variant="outline" className="v6v-tag">
                    {tg}
                  </Badge>
                ))}
              </div>
              <a className="v6-btn ink" href={project.href}>
                {c.projects.cta.replace(' →', '')}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
