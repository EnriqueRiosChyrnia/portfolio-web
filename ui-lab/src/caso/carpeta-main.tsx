// Entrada publicada de la experiencia laboral (Chambito · carpeta archivada, acabado Avena, versión a pantalla:
// en escritorio la carpeta entra entera en la ventana, sin scroll).
// Se compila con `npm run build:home` junto al home y sale como experiencia-backend-plataforma.html,
// la misma ruta pública que ya tenía el caso. En el laboratorio: /experiencia-backend-plataforma.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { LangProvider } from '@/lib/i18n'
import CarpetaPantalla from '@/caso/variantes/carpeta/CarpetaPantalla'
import '@/index.css'
import '@/caso/variantes/base.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <LangProvider>
        <CarpetaPantalla />
      </LangProvider>
    </MotionConfig>
  </StrictMode>,
)
