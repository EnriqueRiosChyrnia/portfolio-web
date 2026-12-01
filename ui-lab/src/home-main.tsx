// Entrada del home publicado (portfolio.fil-grama.com): solo el HOME 06, sin el switcher ni las propuestas del laboratorio.
// Se compila con `npm run build:home` (vite.home.config.ts) y se copia a la raíz del repo con `scripts/publicar-home.sh`.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { LangProvider } from '@/lib/i18n'
import Mesa from '@/versions/mesa/Mesa'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <TooltipProvider delayDuration={250}>
          <Mesa />
        </TooltipProvider>
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
)
