// Entrada común de las tres variantes del caso Chambito. Cada HTML indica su variante en #root[data-variant];
// solo se carga el código y el CSS de esa variante. La versión de referencia usa src/experiencia-main.tsx.
import { StrictMode, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { LangProvider } from '@/lib/i18n'
import '@/index.css'
import './base.css'

const VARIANTS: Record<string, () => Promise<{ default: ComponentType }>> = {
  carpeta: () => import('./carpeta/Carpeta'),
  cuaderno: () => import('./cuaderno/Cuaderno'),
  operaciones: () => import('./operaciones/Operaciones'),
}

const root = document.getElementById('root')!
VARIANTS[root.dataset.variant ?? 'carpeta']().then(({ default: Page }) => {
  createRoot(root).render(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <LangProvider>
          <Page />
        </LangProvider>
      </MotionConfig>
    </StrictMode>,
  )
})
