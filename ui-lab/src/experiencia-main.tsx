// Entrada de la página «Caso Chambito» (experiencia laboral). En desarrollo: /experiencia.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { LangProvider } from '@/lib/i18n'
import Caso from '@/caso/Caso'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Caso />
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
)
