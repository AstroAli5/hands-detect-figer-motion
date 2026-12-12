// Packs the Vite build, the MediaPipe runtime and the hand model into one HTML file
// that runs offline when double-clicked. Run via `npm run build:single`.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const wasm = resolve(root, 'node_modules/@mediapipe/tasks-vision/wasm');

const js = readdirSync(resolve(dist, 'assets')).find((f) => f.endsWith('.js'));
const code = readFileSync(resolve(dist, 'assets', js), 'utf8').replaceAll('</script', '<\\/script');
const blob = (id, path) => `<script type="text/plain" id="${id}">${readFileSync(path).toString('base64')}</script>\n`;

let html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const tag = html.match(/<script type="module" crossorigin src="[^"]+"><\/script>/);
if (!tag) throw new Error('Vite script tag not found in dist/index.html');
html = html.replace(tag[0], '').replace(
  '</body>',
  () =>
    blob('mp-loader', resolve(wasm, 'vision_wasm_internal.js')) +
    blob('mp-wasm', resolve(wasm, 'vision_wasm_internal.wasm')) +
    blob('mp-model', resolve(root, 'public/models/hand_landmarker.task')) +
    `<script type="module">\n${code}\n</script>\n</body>`,
);
writeFileSync(resolve(dist, 'hand-figure.html'), html);
console.log(`dist/hand-figure.html (${(html.length / 1e6).toFixed(1)} MB)`);
