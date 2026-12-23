// node tests/shots.mjs <width> <height> <path>... : screenshots to tests/output. FOLD=1 keeps to the first screen.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
const [w, h, ...paths] = process.argv.slice(2), base = process.env.BASE ?? 'http://localhost:4196', fold = !!process.env.FOLD;
mkdirSync('tests/output', { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
await Promise.all(paths.map(async (p) => {
  const c = await b.newContext({ viewport: { width: +w, height: +h }, reducedMotion: fold ? 'no-preference' : 'reduce' }), pg = await c.newPage();
  await pg.goto(base + p, { waitUntil: 'load' });
  if (!fold) await pg.evaluate(async () => { const i = [...document.images]; i.forEach((x) => { x.loading = 'eager'; }); await Promise.all(i.map((x) => x.decode().catch(() => {}))); });
  await pg.waitForTimeout(fold ? 3000 : 300);
  await pg.screenshot({ path: `tests/output/${fold ? 'fold-' : ''}${w}${p.replaceAll('/', '_')}.jpg`, type: 'jpeg', quality: 70, fullPage: !fold });
}));
await b.close();
