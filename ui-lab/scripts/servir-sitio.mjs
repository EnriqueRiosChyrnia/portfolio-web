#!/usr/bin/env node
// Sirve una raíz del sitio como lo hace Cloudflare Pages, para probar el build de producción fuera de Vite.
// /pagina.html → 308 /pagina · /pagina/ → 308 /pagina · /pagina → pagina.html · / → index.html
// Uso: node scripts/servir-sitio.mjs <raíz-del-sitio> [puerto=5190]
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(process.argv[2] ?? '.')
const port = Number(process.argv[3] ?? 5190)
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4', '.ico': 'image/x-icon', '.txt': 'text/plain' }

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x')
  let p = decodeURIComponent(url.pathname)
  const redirect = (to) => { res.writeHead(308, { Location: to + url.search }); res.end() }
  if (p.endsWith('.html')) return redirect(p === '/index.html' ? '/' : p.slice(0, -5))
  if (p.length > 1 && p.endsWith('/') && fs.existsSync(path.join(root, p.slice(0, -1) + '.html'))) return redirect(p.slice(0, -1))
  let file = path.join(root, p)
  if (!file.startsWith(root)) { res.writeHead(403); return res.end() }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
  else if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html'
  if (!fs.existsSync(file)) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('404') }
  // Sin caché: es para revisar builds locales y cada publicación cambia index/experiencia.
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' })
  fs.createReadStream(file).pipe(res)
}).listen(port, () => console.log(`Sitio en http://localhost:${port}/ (raíz: ${root})`))
