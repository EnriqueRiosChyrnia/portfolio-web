import { createRoot } from 'react-dom/client';
import { LangProvider } from '@home/lib/i18n';
import './theme.css';
import '@home/versions/mesa/mesa.css';
import { IntegratedProfile } from './IntegratedProfile';
import './integrated.css';

// La preferencia pertenece a este origen de prueba, separado del home en 5180.
try { localStorage.setItem('site-lang', 'es'); } catch { /* Sin persistencia. */ }
createRoot(document.getElementById('root')!).render(
  <LangProvider>
    <div className="v6 integrated-preview">
      <div className="preview-caption">Prueba independiente · Portada y perfil en una sola hoja</div>
      <IntegratedProfile />
      <p className="preview-footer">El home original no se modificó. La foto, los textos, las tarjetas y sus interacciones se conservan.</p>
    </div>
  </LangProvider>,
);
