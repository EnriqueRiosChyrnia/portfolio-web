import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Solo lectura del laboratorio existente; no se modifican sus archivos.
const source = process.env.PORTFOLIO_UI_SOURCE || '/Users/enriqueemmanuelrioschyrnia/Documents/CV/portfolio-ui-lab/ui-lab';
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.join(source, 'src'), '@home': path.join(source, 'src') },
    dedupe: ['react', 'react-dom'],
  },
  publicDir: path.join(source, 'public'),
  cacheDir: '.cache/vite',
  server: { fs: { allow: [process.cwd(), source] } },
});
