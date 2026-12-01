import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Info, LayoutGrid, Languages, ChevronUp } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Kbd } from '@/components/ui/kbd'
import { Separator } from '@/components/ui/separator'
import { useLang } from '@/lib/i18n'
import { navigate } from './router'
import { VERSIONS, type VersionMeta } from './versions'

/**
 * Panel de control del laboratorio (no es parte del diseño de las propuestas).
 * Grafito neutro para no competir con ninguna de las cuatro paletas.
 */
export function Switcher({ current, bottom = false }: { current: VersionMeta | null; bottom?: boolean }) {
  const { lang, toggle } = useLang()
  const [open, setOpen] = useState(() => window.innerWidth > 720)
  const [info, setInfo] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input, textarea, [contenteditable="true"]') || e.metaKey || e.ctrlKey || e.altKey) return
      const n = Number(e.key)
      if (n >= 1 && n <= VERSIONS.length) navigate(VERSIONS[n - 1].path)
      else if (e.key === '0') navigate('/')
      else if (e.key.toLowerCase() === 'l') toggle()
      else if (e.key.toLowerCase() === 'i' && current) setInfo((v) => !v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, current])

  return (
    <>
      <div className={`lab-switcher fixed ${current?.switcher === 'bottom' || bottom ? 'bottom-3' : 'top-3'} right-3 z-[60] font-[IBM_Plex_Mono] text-[11px] tracking-[0.08em] text-[#d9dccf] print:hidden`}>
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          className="flex items-center gap-1 rounded-[10px] border border-white/10 bg-[#17181a]/92 p-1 shadow-[0_10px_30px_-8px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-md"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {open && (
              <motion.div
                key="body"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="flex items-center gap-1"
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="/"
                      aria-label="Índice de propuestas"
                      className={`grid size-8 place-items-center rounded-[7px] transition-colors hover:bg-white/10 ${!current ? 'bg-white/12 text-white' : ''}`}
                    >
                      <LayoutGrid className="size-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>Índice <Kbd>0</Kbd></TooltipContent>
                </Tooltip>
                <Separator orientation="vertical" className="mx-0.5 !h-5 bg-white/12" />
                <ToggleGroup
                  type="single"
                  value={current?.id ?? ''}
                  onValueChange={(v) => {
                    const ver = VERSIONS.find((x) => x.id === v)
                    if (ver) navigate(ver.path)
                  }}
                  className="gap-0.5"
                  aria-label="Propuesta"
                >
                  {VERSIONS.map((v) => (
                    <Tooltip key={v.id}>
                      <TooltipTrigger asChild>
                        <ToggleGroupItem
                          value={v.id}
                          aria-label={`${v.code} · ${v.name.es}`}
                          className="relative h-8 min-w-9 rounded-[7px] px-2 font-semibold text-[#9ea295] hover:bg-white/10 hover:text-white data-[state=on]:bg-transparent data-[state=on]:text-[#17181a]"
                        >
                          {current?.id === v.id && (
                            <motion.span
                              layoutId="lab-active"
                              className="absolute inset-0 rounded-[7px] bg-[#eae6d6]"
                              transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                            />
                          )}
                          <span className="relative">{v.code}</span>
                        </ToggleGroupItem>
                      </TooltipTrigger>
                      <TooltipContent>
                        {v.name.es} <Kbd>{Number(v.code)}</Kbd>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </ToggleGroup>
                <Separator orientation="vertical" className="mx-0.5 !h-5 bg-white/12" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={toggle}
                      className="flex h-8 items-center gap-1.5 rounded-[7px] px-2 font-semibold hover:bg-white/10"
                      aria-label={lang === 'en' ? 'Cambiar contenido a español' : 'Switch content to English'}
                    >
                      <Languages className="size-3.5" />
                      {lang === 'en' ? 'EN' : 'ES'}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>Idioma del contenido <Kbd>L</Kbd></TooltipContent>
                </Tooltip>
                {current && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => setInfo(true)}
                        className="grid size-8 place-items-center rounded-[7px] hover:bg-white/10"
                        aria-label="Ficha técnica de la propuesta"
                      >
                        <Info className="size-4" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Ficha técnica <Kbd>I</Kbd></TooltipContent>
                  </Tooltip>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Plegar el selector' : 'Desplegar el selector'}
            className="grid size-8 place-items-center rounded-[7px] text-[#9ea295] hover:bg-white/10 hover:text-white"
          >
            <motion.span animate={{ rotate: open ? 90 : -90 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
              <ChevronUp className="size-4" />
            </motion.span>
          </button>
        </motion.div>
      </div>

      {current && (
        <Dialog open={info} onOpenChange={setInfo}>
          <DialogContent className="max-h-[85vh] overflow-y-auto rounded-[6px] border-[#2a2b2e] bg-[#f4f1e6] font-[IBM_Plex_Mono] text-[#202219] sm:max-w-xl">
            <DialogHeader>
              <p className="text-[11px] tracking-[0.18em] text-[#6b6e5f] uppercase">Propuesta {current.code} · ficha técnica</p>
              <DialogTitle className="font-[IBM_Plex_Mono] text-xl">{current.name.es}</DialogTitle>
              <DialogDescription className="text-[13px] leading-6 text-[#3c4033]">{current.concept.es}</DialogDescription>
            </DialogHeader>
            <ToolTable v={current} />
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}

export function ToolTable({ v, compact = false }: { v: VersionMeta; compact?: boolean }) {
  const rows: [string, string[]][] = [
    ['shadcn/ui', v.tools.shadcn],
    ['Magic UI', v.tools.magicui],
    ['React Bits', v.tools.reactbits],
    ['Motion (propio)', v.tools.motion],
  ]
  return (
    <dl className={`grid gap-3 ${compact ? 'text-[12px]' : 'text-[12.5px]'}`}>
      {rows.map(([k, items]) => (
        <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-t border-dashed border-[#262a20]/25 pt-2.5">
          <dt className="font-semibold tracking-[0.06em] uppercase">{k}</dt>
          <dd className="m-0">
            {k.startsWith('Motion') ? (
              <ul className="m-0 list-none space-y-1 p-0">
                {items.map((i) => (
                  <li key={i} className="before:mr-1.5 before:content-['·']">{i}</li>
                ))}
              </ul>
            ) : (
              <span className="flex flex-wrap gap-1.5">
                {items.map((i) => (
                  <span key={i} className="rounded-[3px] border border-[#262a20]/30 px-1.5 py-px">{i}</span>
                ))}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}
