import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CONTENT, type Content, type Lang } from '@/content'

interface LangCtx {
  lang: Lang
  c: Content
  toggle: () => void
  /** Microcopy propia de cada propuesta */
  t: (pair: { en: string; es: string }) => string
}

const Ctx = createContext<LangCtx | null>(null)

function readLang(): Lang {
  try {
    const v = localStorage.getItem('site-lang')
    return v === 'es' ? 'es' : 'en'
  } catch {
    return 'en'
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('site-lang', lang)
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  }, [lang])
  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'es' : 'en')), [])
  const value = useMemo<LangCtx>(
    () => ({ lang, c: CONTENT[lang], toggle, t: (p) => p[lang] }),
    [lang, toggle],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useLang fuera de LangProvider')
  return v
}

/**
 * Renderiza el marcado liviano del contenido: **negrita** y ==resaltado==.
 * `hl` permite que cada propuesta decida cómo se ve el resaltado (marcador, subrayado, etc.).
 */
export function Rich({
  text,
  hl,
  bold,
}: {
  text: string
  hl?: (s: string, i: number) => ReactNode
  bold?: (s: string, i: number) => ReactNode
}) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**')) {
          const s = p.slice(2, -2)
          return bold ? <span key={i}>{bold(s, i)}</span> : <b key={i}>{s}</b>
        }
        if (p.startsWith('==')) {
          const s = p.slice(2, -2)
          return hl ? <span key={i}>{hl(s, i)}</span> : <mark key={i}>{s}</mark>
        }
        return <span key={i}>{p}</span>
      })}
    </>
  )
}

/** Texto plano sin marcas (para aria, alt, etc.) */
export const plain = (s: string) => s.replace(/\*\*|==/g, '')
