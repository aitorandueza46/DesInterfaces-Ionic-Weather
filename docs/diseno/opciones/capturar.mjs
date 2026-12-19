// Captura cada maqueta con cada clima: node capturar.mjs
import { chromium } from '../../../node_modules/playwright-core/index.mjs';
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const climas = process.argv[2] ? process.argv[2].split(',') : ['lluvia', 'calor', 'nieve'];
const solo = process.argv[3];
const paginas = readdirSync('.').filter((f) => /^\d\d-.*\.html$/.test(f) && (!solo || f.startsWith(solo)));
const navegador = await chromium.launch({ channel: 'msedge' });
const contexto = await navegador.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
for (const pagina of paginas) {
  for (const clima of climas) {
    const p = await contexto.newPage();
    await p.goto(pathToFileURL(resolve(pagina)).href + '?w=' + clima, { waitUntil: 'networkidle' });
    await p.waitForTimeout(600);
    const alto = await p.evaluate(() => Math.max(844, document.documentElement.scrollHeight));
    await p.screenshot({ path: 'img/' + pagina.replace('.html', '') + '-' + clima + '.png', fullPage: true, clip: { x: 0, y: 0, width: 390, height: alto } });
    await p.close();
  }
}
await navegador.close();
console.log('capturadas', paginas.length * climas.length);
