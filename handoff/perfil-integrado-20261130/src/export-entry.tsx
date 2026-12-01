import { createRoot } from 'react-dom/client';
import { LangProvider, useLang } from '@home/lib/i18n';
import { NoiseTexture } from '@home/components/ui/noise-texture';
import './theme.css';
import '@home/versions/mesa/mesa.css';
import './opening.css';
import { OpeningPreview } from './OpeningPreview';

function Preview() {
  const { lang, toggle } = useLang();
  return (
    <main className="v6 standalone-opening">
      <NoiseTexture className="v6-noise" frequency={0.85} octaves={3} noiseOpacity={0.45} />
      <div className="opening-controls export-language">
        <button type="button" onClick={toggle} aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
      </div>
      <OpeningPreview standalone />
    </main>
  );
}

try { localStorage.setItem('site-lang', 'es'); } catch { /* Storage may be unavailable in a local file. */ }
createRoot(document.getElementById('root')!).render(<LangProvider><Preview /></LangProvider>);
