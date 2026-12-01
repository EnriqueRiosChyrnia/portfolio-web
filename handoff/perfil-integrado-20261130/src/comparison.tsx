import { createRoot } from 'react-dom/client';
import { LangProvider } from '@home/lib/i18n';
import { TooltipProvider } from '@home/components/ui/tooltip';
import Mesa from '@home/versions/mesa/Mesa';
import './theme.css';
import './opening.css';

try { localStorage.setItem('site-lang', 'es'); } catch { /* Use the default language. */ }

createRoot(document.getElementById('root')!).render(
  <LangProvider><TooltipProvider><Mesa /></TooltipProvider></LangProvider>,
);
