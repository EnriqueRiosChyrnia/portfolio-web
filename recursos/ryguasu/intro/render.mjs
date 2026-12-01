import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = fileURLToPath(new URL('.', import.meta.url));
const readLocal = (name) => readFile(new URL(name, import.meta.url), 'utf8');
const scene = JSON.parse(await readLocal('movimiento.json'));
const round = (value) => Number(value.toFixed(6));
const clampUnit = (value) => Math.max(0, Math.min(1, value));

const assetNames = new Set([
  'fondo',
  'flecha',
  ...scene.cards.flatMap(({ plate, icon }) => [plate, icon]),
]);

const assets = new Map(await Promise.all(Array.from(assetNames, async (name) => {
  const svg = await readLocal(`elementos/${name}.svg`);
  const [, viewBox, body] = svg.match(/<svg\b[^>]*\bviewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/);
  const [, , width, height] = viewBox.split(/\s+/).map(Number);
  const symbol = `<symbol id="pieza-${name}" viewBox="${viewBox}">${body}</symbol>`;
  return [name, { symbol, width, height }];
})));

function useAsset(name, x, y) {
  const { width, height } = assets.get(name);
  return `<use href="#pieza-${name}" x="${x}" y="${y}" width="${width}" height="${height}"/>`;
}

// Produce matching monotone spline segments for SMIL and sampled video frames.
function makeTrack(keys) {
  const segments = keys.slice(1).map(([end, to], i) => {
    const [start, from] = keys[i];
    const length = end - start;
    return { start, end, length, from, to, slope: (to - from) / length };
  });
  const slopes = segments.map((segment, i) => {
    if (i === 0) return segment.slope;
    const prior = segments[i - 1];
    const before = 2 * segment.length + prior.length;
    const after = segment.length + 2 * prior.length;
    return (before + after) / (before / prior.slope + after / segment.slope);
  });
  slopes.push(0);
  return segments.map((segment, i) => ({
    ...segment,
    c1: clampUnit(slopes[i] / (3 * segment.slope)),
    c2: clampUnit(1 - slopes[i + 1] / (3 * segment.slope)),
  }));
}

function sample(track, frame) {
  if (frame <= track[0].start) return track[0].from;
  const segment = track.find(({ end }) => frame <= end);
  if (!segment) return track.at(-1).to;
  const t = (frame - segment.start) / segment.length;
  const u = 1 - t;
  const progress = 3 * u * u * t * segment.c1 + 3 * u * t * t * segment.c2 + t ** 3;
  return round(segment.from + (segment.to - segment.from) * progress);
}

function smil(track, value, forTransform = false) {
  const start = track[0].start;
  const length = track.at(-1).end - start;
  const duration = round(length / scene.referenceFps);
  const begin = round(start / scene.referenceFps);
  const values = [track[0].from, ...track.map(({ to }) => to)].map(value).join(';');
  const keyTimes = [0, ...track.map(({ end }) => round((end - start) / length))].join(';');
  const keySplines = track.map(({ c1, c2 }) => `0.333333 ${round(c1)} 0.666667 ${round(c2)}`).join(';');
  const element = forTransform ? 'animateTransform attributeName="transform" type="translate"' : 'animate attributeName="opacity"';
  return `<${element} begin="${begin}s" dur="${duration}s" fill="freeze" calcMode="spline" values="${values}" keyTimes="${keyTimes}" keySplines="${keySplines}"/>`;
}

const cards = scene.cards.map((card) => ({ ...card, track: makeTrack(card.keyframes) }));
const [arrowStart, arrowEnd] = scene.arrows.reveal;
const arrowTrack = makeTrack([[arrowStart, 0], [arrowEnd, 1]]);
const definitions = Array.from(assets.values(), ({ symbol }) => symbol).join('\n');

function drawSvg(frame, animated = false) {
  const cardLayers = cards.map(({ id, plate, icon, iconAt, axis, at, track }) => {
    const coordinates = (position) => axis === 'x' ? `${position} ${at[1]}` : `${at[0]} ${position}`;
    const position = coordinates(sample(track, frame));
    return `  <g id="tarjeta-${id}" transform="translate(${position})">
    ${animated ? smil(track, coordinates, true) : ''}
    ${useAsset(plate, -14, -14)}
    ${useAsset(icon, ...iconAt)}
  </g>`;
  });
  const arrows = scene.arrows.positions.map((at) => useAsset('flecha', ...at)).join('\n    ');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" width="3840" height="2160" role="img" aria-labelledby="titulo descripcion">
  <title id="titulo">Servidor, base de datos y emblema del gallo</title>
  <desc id="descripcion">Tres tarjetas entran desde la izquierda, abajo y la derecha. Dos flechas las conectan al final.</desc>
  <defs>
${definitions}
  </defs>
  ${useAsset('fondo', 0, 0)}
  <g id="conexiones" opacity="${sample(arrowTrack, frame)}">
    ${animated ? smil(arrowTrack, String) : ''}
    ${arrows}
  </g>
${cardLayers.join('\n')}
</svg>
`;
}

function rasterize(referenceFrame) {
  return new Resvg(drawSvg(referenceFrame)).render();
}

async function renderVideo() {
  const fps = 60;
  const frameCount = Math.ceil(scene.duration * fps);
  const ffmpeg = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-nostdin', '-y',
    '-f', 'rawvideo', '-pixel_format', 'rgba',
    '-video_size', '3840x2160', '-framerate', String(fps), '-i', 'pipe:0',
    '-i', 'audio-original.m4a', '-map', '0:v:0', '-map', '1:a:0',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '14',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709',
    '-c:a', 'copy', '-map_metadata', '-1', '-movflags', '+faststart',
    '../../../assets/ryguasu/capas-arquitectura-4k.mp4',
  ], { cwd: root, stdio: ['pipe', 'inherit', 'inherit'] });
  const finished = once(ffmpeg, 'close');
  const pictureHold = Math.max(arrowEnd, ...cards.map(({ track }) => track.at(-1).end));
  let lastFrame;
  try {
    for (let frame = 0; frame < frameCount; frame++) {
      const referenceFrame = (frame / fps) * scene.referenceFps;
      const pixels = referenceFrame < pictureHold
        ? rasterize(referenceFrame).pixels
        : (lastFrame ??= rasterize(pictureHold).pixels);
      await new Promise((resolve, reject) => {
        ffmpeg.stdin.write(pixels, (error) => error ? reject(error) : resolve());
      });
    }
  } finally {
    ffmpeg.stdin.end();
    const [code] = await finished;
    if (code !== 0) throw new Error(`FFmpeg terminó con código ${code}`);
  }
}

const [mode, seconds, target] = process.argv.slice(2);
if (mode === '--fotograma') {
  if (!Number.isFinite(Number(seconds)) || !target) {
    throw new Error('Uso: node render.mjs --fotograma SEGUNDOS ARCHIVO.png');
  }
  await writeFile(target, rasterize(Number(seconds) * scene.referenceFps).asPng());
} else {
  if (mode && mode !== '--solo-svg') throw new Error(`Opción desconocida: ${mode}`);
  await writeFile(new URL('animacion.svg', import.meta.url), drawSvg(0, true));
  if (!mode) await renderVideo();
}
