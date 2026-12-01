import { useState } from 'react';
import { useLang } from '@home/lib/i18n';
import { ProfileLetter } from '@home/versions/mesa/ProfileLetter';

const options = ['a', 'b', 'c'] as const;
type Option = (typeof options)[number];

function readOption(): Option {
  const value = new URLSearchParams(window.location.search).get('vista');
  return options.find((option) => option === value) ?? 'a';
}

export function OpeningPreview({ standalone }: { standalone?: boolean }) {
  const [option, setOption] = useState(readOption);
  const { c, t } = useLang();
  const layout = standalone ? 'c' : option;
  const labels = {
    a: t({ es: 'A · Dos hojas alineadas', en: 'A · Two aligned sheets' }),
    b: t({ es: 'B · Cabecera sobre el fondo', en: 'B · Title on the cutting mat' }),
    c: t({ es: 'C · Dos hojas lado a lado', en: 'C · Two sheets side by side' }),
  };

  function select(next: Option) {
    setOption(next);
    const url = new URL(window.location.href);
    url.searchParams.set('vista', next);
    window.history.replaceState(null, '', url);
  }

  return (
    <>
      {!standalone && <div className="opening-controls">
        <div role="group" aria-label={t({ es: 'Comparar propuestas de portada', en: 'Compare cover options' })}>
          {options.map((key) => (
            <button key={key} type="button" aria-pressed={option === key} onClick={() => select(key)}>
              {labels[key]}
            </button>
          ))}
        </div>
      </div>}
      <div className={`v6-sec opening opening--${layout}`}>
        <header className={`opening-identity${layout === 'b' ? '' : ' v6-sheet'}`}>
          <h1>Enrique Emmanuel Rios Chyrnia</h1>
          <p className="opening-role" lang="en">Full Stack Developer &amp; Solutions Architect</p>
        </header>
        <section id="perfil" className="opening-profile" aria-labelledby="opening-profile-title">
          <header className="v6-sechead">
            <span className="no">DOC. 01</span>
            <h2 id="opening-profile-title">{c.profile.title}</h2>
          </header>
          <div className="v6-sheet pa-a opening-letter" data-folio="EC · 01">
            <ProfileLetter experienceHref={standalone ? 'https://portfolio.fil-grama.com/experiencia-backend-plataforma.html' : '#experiencia'} />
          </div>
        </section>
      </div>
    </>
  );
}
