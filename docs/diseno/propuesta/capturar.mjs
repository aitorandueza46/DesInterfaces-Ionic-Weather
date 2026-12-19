// node capturar.mjs  -> genera todas las imagenes en img/
import { chromium } from '../../../node_modules/playwright-core/index.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const base = pathToFileURL(resolve('index.html')).href;
const nav = await chromium.launch({ channel: 'msedge' });
async function foto(w, h, query, salida, completa = true) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 600 ? 2 : 1 });
  const p = await ctx.newPage();
  await p.goto(base + '?' + query, { waitUntil: 'networkidle' });
  await p.waitForTimeout(900);
  await p.screenshot({ path: 'img/' + salida, fullPage: completa, clip: undefined });
  await ctx.close();
}
const climas = ['lluvia', 'calor', 'nieve', 'tormenta', 'sol', 'nublado', 'niebla', 'viento', 'noche'];
await foto(390, 844, 'w=lluvia', 'movil-1-inicio-lluvia.png');
await foto(390, 844, 'w=lluvia&view=lugares', 'movil-2-lugares.png', false);
await foto(390, 844, 'w=lluvia&view=ajustes', 'movil-3-ajustes.png', false);
await foto(390, 844, 'w=lluvia&pix=1', 'movil-4-lluvia-pokemon-pixel.png');
await foto(1440, 900, 'w=lluvia', 'pc-1-inicio-lluvia.png');
await foto(1440, 900, 'w=lluvia&pix=1', 'pc-2-lluvia-pokemon-pixel.png');
await foto(1440, 900, 'w=lluvia&view=ajustes', 'pc-3-ajustes.png', false);
for (const c of climas) {
  await foto(390, 844, 'w=' + c, 'clima-movil-' + c + '.png', false);
  await foto(1440, 900, 'w=' + c, 'clima-pc-' + c + '.png', true);
}
for (const t of ['m', 'p']) {
  const ctx = await nav.newContext({ viewport: { width: 1540, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(pathToFileURL(resolve('hojas.html')).href + '?t=' + t, { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  await p.screenshot({ path: 'img/00-todos-los-climas-' + (t === 'm' ? 'movil' : 'pc') + '.png', fullPage: true });
  await ctx.close();
}
await nav.close();
console.log('listo');
