import { GraduationCap, Pause } from 'lucide-react'
import type { Project } from '@/content'
import { useLang } from '@/lib/i18n'
import { PROJECT_CARD } from './projects'

/** Etiqueta de estado o contexto de un proyecto. La usan las tarjetas del home y el visor, para que siempre coincidan. */
export function ProjectTag({ id, className = '' }: { id: Project['id']; className?: string }) {
  const { lang } = useLang()
  const card = PROJECT_CARD[id]
  return (
    <span className={`v6-tag ${card.kind} ${className}`}>
      {card.kind === 'paused' ? <Pause size={11} aria-hidden="true" /> : <GraduationCap size={13} aria-hidden="true" />}
      {card.label[lang]}
    </span>
  )
}
