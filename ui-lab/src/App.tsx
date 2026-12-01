import { Suspense, lazy, useEffect } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { LangProvider, useLang } from '@/lib/i18n'
import { usePath, useLinkInterception } from '@/shell/router'
import { VERSIONS } from '@/shell/versions'
import { Switcher } from '@/shell/Switcher'
import Landing from '@/shell/Landing'

// Página de comparación de alternativas del perfil (HOME 06)
const PerfilAlternativas = lazy(() => import('@/versions/mesa/PerfilAlternativas'))
const AperturaAlternativas = lazy(() => import('@/versions/mesa/AperturaAlternativas'))
const ChambitoAlternativas = lazy(() => import('@/versions/mesa/ChambitoAlternativas'))

/** Páginas de comparación del HOME 06 (fuera del switcher de propuestas) */
const isCompare = (p: string) => ['/perfil', '/apertura', '/chambito'].some((r) => p === r || p === r + '/')

function Feed() {
  // Cortina de cambio de propuesta: una hoja de papel continuo que pasa por delante.
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] bg-[#ece8d8]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 50%, #1b1c1e 5px, transparent 5.5px), radial-gradient(circle at 50% 50%, #1b1c1e 5px, transparent 5.5px), repeating-linear-gradient(180deg, transparent 0 78px, rgba(96,138,89,.12) 78px 156px)',
        backgroundSize: '36px 48px, 36px 48px, 100% 100%',
        backgroundPosition: 'left 0 top 12px, right 0 top 12px, 0 0',
        backgroundRepeat: 'repeat-y, repeat-y, repeat',
      }}
      initial={{ y: '100%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: [0.7, 0, 0.3, 1] }}
    />
  )
}

function Routes() {
  const path = usePath()
  const { lang } = useLang()
  const current = VERSIONS.find((v) => path === v.path || path === v.path + '/') ?? null
  useLinkInterception()

  useEffect(() => {
    if (isCompare(path)) return
    document.title = current ? `${current.code} · ${current.name[lang]} — UI Lab` : 'UI Lab — 6 propuestas del HOME'
  }, [current, lang, path])

  const Page = current?.Component
  return (
    <>
      <Switcher current={current} bottom={isCompare(path)} />
      <AnimatePresence>
        <Feed key={path} />
      </AnimatePresence>
      <Suspense fallback={<div className="min-h-screen bg-[#1b1c1e]" />}>
        {Page ? <Page key={current.id} /> : path === '/perfil' || path === '/perfil/' ? <PerfilAlternativas /> : path === '/apertura' || path === '/apertura/' ? <AperturaAlternativas /> : path === '/chambito' || path === '/chambito/' ? <ChambitoAlternativas /> : <Landing />}
      </Suspense>
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <TooltipProvider delayDuration={250}>
          <Routes />
        </TooltipProvider>
      </LangProvider>
    </MotionConfig>
  )
}
