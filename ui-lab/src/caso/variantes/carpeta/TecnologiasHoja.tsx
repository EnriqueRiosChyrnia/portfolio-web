import { ChevronRight } from 'lucide-react'
import { useLang } from '@/lib/i18n'
import { TECNOLOGIAS as T } from './tecnologias'
import './tecnologias.css'

/* Hoja 04 · Tecnologías (solo la carpeta).
   Un solo recuadro con los cuatro grupos en 2 × 2 (Backend y Datos arriba, AWS y Entrega abajo);
   pasa a una columna según el ancho de la hoja, no de la ventana. Debajo, las comprobaciones antes
   de desplegar en un <details> cerrado, que abre y cierra con teclado de forma nativa. */

export function TecnologiasHoja() {
  const { lang } = useLang()
  return (
    <div className="tc">
      <div className="tc-box">
        <div className="tc-grid">
          {T.groups.map((g) => (
            <section key={g.t.en} className="tc-group" aria-label={g.t[lang]}>
              <h3>{g.t[lang]}</h3>
              <p className="use">{g.use[lang]}</p>
              <ul>{g.items.map((it, j) => <li key={j}>{typeof it === 'string' ? it : it[lang]}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>

      <details className="tc-checks">
        <summary>
          <ChevronRight size={16} className="chev" aria-hidden="true" />
          <span>{T.checks.title[lang]}</span>
        </summary>
        <ul>
          {T.checks.rows.map((r, i) => (
            <li key={i}>
              <strong>{r.t[lang]}</strong>
              <span>{r.d[lang]}</span>
            </li>
          ))}
        </ul>
      </details>

      <p className="tc-note">{T.note[lang]}</p>
    </div>
  )
}
