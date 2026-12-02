// Entrada publicada de la experiencia laboral (Chambito · carpeta archivada, acabado Avena).
// Se compila con `npm run build:home` junto al home y sale como experiencia-backend-plataforma.html,
// la misma ruta pública que ya tenía el caso. En el laboratorio: /experiencia-backend-plataforma.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { LangProvider } from '@/lib/i18n'
import Carpeta from '@/caso/variantes/carpeta/Carpeta'
import '@/index.css'
import '@/caso/variantes/base.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <Carpeta />
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
)
