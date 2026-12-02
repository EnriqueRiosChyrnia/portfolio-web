import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Compilación de las páginas publicadas: el home y la experiencia laboral (Chambito). Rutas relativas ('./') para que funcione en el dominio
// y en el espejo de GitHub Pages (/portfolio-web/). Los archivos van a app/ porque assets/ ya es del sitio.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  cacheDir: '.cache/vite',
  base: './',
  publicDir: false,
  build: {
    outDir: 'dist-home',
    emptyOutDir: true,
    assetsDir: 'app',
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, 'home.html'),
        experiencia: path.resolve(__dirname, 'experiencia-backend-plataforma.html'),
      },
    },
  },
})
