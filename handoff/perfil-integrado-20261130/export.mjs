import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const lab = process.env.PORTFOLIO_UI_SOURCE ??
  resolve('../../../portfolio-ui-lab/ui-lab');
const portrait = await readFile(join(lab, 'public/media/portrait.jpg'));
const outputDir = process.argv[2] ?? join(homedir(), 'Downloads', 'Portafolio - Mesa');
const result = await build({
  configFile: false,
  publicDir: false,
  plugins: [
    {
      name: 'embed-portrait',
      enforce: 'pre',
      transform(code, id) {
        if (id !== join(lab, 'src/content.ts')) return;
        return code.replace("'/media/portrait.jpg'", JSON.stringify('data:image/jpeg;base64,' + portrait.toString('base64')));
      },
    },
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { '@': join(lab, 'src'), '@home': join(lab, 'src') }, dedupe: ['react', 'react-dom'] },
  build: {
    write: false,
    modulePreload: false,
    assetsInlineLimit: () => true,
    rolldownOptions: { input: resolve('componente.html'), output: { codeSplitting: false } },
  },
});

const outputs = result.output;
const html = outputs.find((file) => file.fileName === 'componente.html').source;
const scripts = outputs.filter((file) => file.type === 'chunk');
const styles = outputs.filter((file) => file.fileName.endsWith('.css'));
if (scripts.length !== 1 || scripts[0].imports.length || scripts[0].dynamicImports.length || !styles.length) {
  throw new Error('El HTML requiere archivos externos para cargar.');
}
const script = scripts[0].code.replaceAll(/<\/script/gi, '<\\/script');
const css = styles.map((file) => file.source).join('\n');
const standalone = html
  .replace(/<script\b[^>]*><\/script>/, '')
  .replace(/<link\b[^>]*rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace('</body>', () => '<script>' + script + '</script>\n</body>');

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'mesa-opcion-c.html'), standalone);
console.log(outputDir);
