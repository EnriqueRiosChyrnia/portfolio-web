import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// Solo lectura del laboratorio existente; no se modifican sus archivos.
const source = process.env.PORTFOLIO_UI_SOURCE || '/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab';
const openingPath = fileURLToPath(new URL('./src/OpeningPreview.tsx', import.meta.url));

// The comparison renders the actual Mesa page, replacing only its opening.
function previewOpening() {
  return {
    name: 'mesa-opening-preview',
    enforce: 'pre',
    transform(code, id) {
      if (id !== path.join(source, 'src/versions/mesa/Mesa.tsx')) return;
      const start = code.indexOf('      {/* ── CARÁTULA:');
      const end = code.indexOf('      {/* ── 02 STACK:', start);
      if (start < 0 || end < 0) {
        this.error('No se pudo ubicar la apertura de Mesa para la comparación.');
      }
      return [
        `import { OpeningPreview } from ${JSON.stringify(openingPath)};`,
        code.slice(0, start),
        '      <OpeningPreview />',
        code.slice(end),
      ].join('\n');
    },
  };
}

export default defineConfig({
  plugins: [previewOpening(), react(), tailwindcss()],
  resolve: {
    alias: { '@': path.join(source, 'src'), '@home': path.join(source, 'src') },
    dedupe: ['react', 'react-dom'],
  },
  publicDir: path.join(source, 'public'),
  cacheDir: '.cache/vite',
  build: {
    rollupOptions: {
      input: {
        perfil: fileURLToPath(new URL('./index.html', import.meta.url)),
        comparador: fileURLToPath(new URL('./comparador.html', import.meta.url)),
      },
    },
  },
  server: { fs: { allow: [process.cwd(), source] } },
});
