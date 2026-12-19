import { chromium } from '../../../node_modules/playwright-core/index.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const nav = await chromium.launch({ channel: 'msedge' });
const ctx = await nav.newContext({ viewport: { width: 1310, height: 900 } });
async function foto(archivo, query, salida) {
  const p = await ctx.newPage();
  await p.goto(pathToFileURL(resolve(archivo)).href + query, { waitUntil: 'networkidle' });
  await p.waitForTimeout(700);
  await p.screenshot({ path: 'img/' + salida, fullPage: true });
  await p.close();
}
for (const w of ['lluvia', 'calor', 'nieve', 'tormenta', 'sol']) await foto('galeria.html', '?w=' + w, '00-resumen-' + w + '.png');
await foto('mapeo.html', '', '00-pokemon-por-clima.png');
await nav.close();
