// npm test (after npm run build). Serves dist with the headers from vercel.json, then checks
// the HTML, links, layout, accessibility and every interactive part in Chrome.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = 'dist', fails = []; let passed = 0;
const ok = (c, msg) => { if (c) passed++; else { fails.push(msg); console.log('FAIL', msg); } };
const part = process.argv[2];                       // optional: html | layout | axe | use
const only = Number(process.argv[3]) || 0;          // optional: one viewport width for layout and axe
const want = (p) => !part || part === p;

/* ---- server ---- */
const headers = Object.fromEntries(JSON.parse(readFileSync('vercel.json')).headers.at(-1).headers.map((h) => [h.key, h.value]));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = createServer((q, r) => {
  let f = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); let code = 200;
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { f = join(root, '404.html'); code = 404; }
  r.writeHead(code, { ...headers, 'Content-Type': types[extname(f)] ?? 'application/octet-stream' }); r.end(readFileSync(f));
});
await new Promise((d) => server.listen(0, d));
const base = `http://localhost:${server.address().port}`;

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const pages = walk(root).filter((f) => f.endsWith('index.html')).map((f) => f.slice(root.length).replaceAll('\\', '/').replace('index.html', '')).sort();

/* ---- static HTML ---- */
if (want('html')) {
  const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(root, p, 'index.html'), 'utf8')]));
  const seen = { title: {}, desc: {} }, map = readFileSync(join(root, 'sitemap-0.xml'), 'utf8');
  for (const [p, h] of Object.entries(html)) {
    const title = h.match(/<title>(.*?)<\/title>/)?.[1], desc = h.match(/name="description" content="(.*?)"/)?.[1];
    ok(title && !seen.title[title], `${p} title missing or repeated`); seen.title[title] = p;
    ok(desc?.length > 40 && !seen.desc[desc], `${p} description missing or repeated`); seen.desc[desc] = p;
    ok((h.match(/<h1[\s>]/g) ?? []).length === 1, `${p} needs exactly one h1`);
    ok(h.includes(`rel="canonical" href="https://compass-interior.vercel.app${p}"`), `${p} canonical`);
    const og = h.match(/og:image" content="https:\/\/[^/]+(.*?)"/)?.[1]; ok(og && existsSync(join(root, og)), `${p} og image ${og}`);
    ok(!/<img(?![^>]*\salt)/.test(h), `${p} image without alt`);
    ok(!/<img(?![^>]*\swidth=)/.test(h), `${p} image without size`);
    for (const m of h.matchAll(/ld\+json">(.*?)<\/script>/g)) { try { JSON.parse(m[1]); passed++; } catch { ok(false, `${p} structured data`); } }
    ok(map.includes(`vercel.app${p}</loc>`), `${p} not in sitemap`);
    for (const [, href] of h.matchAll(/<a[^>]*\shref="([^"]*)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(href)) { ok(false, `${p} unexpected external link ${href}`); continue; }
      const [path, hash] = href.replace(/\?[^#]*/, '').split('#'), target = path || p;
      ok(html[target] || (extname(target) && existsSync(join(root, target))), `${p} broken link ${href}`);
      if (hash && html[target]) ok(html[target].includes(`id="${hash}"`), `${p} broken anchor ${href}`);
    }
  }
  for (const [p, h] of Object.entries(html).filter(([p]) => /^\/portfolio\/./.test(p))) for (const s of ['Illustrative concept, not built', 'The brief we set', 'Design concept', 'Space planning', 'Materials and finishes', 'Lighting', 'Furniture', 'The room', 'Related concepts', 'Start Your Project']) ok(h.includes(s), `${p} missing "${s}"`);
  ok(Object.keys(html).filter((p) => /^\/portfolio\/./.test(p)).length === 8, 'eight project pages');
  ok((html['/'].match(/<details/g) ?? []).length === 10, 'ten questions on the homepage');
  ok(readFileSync(join(root, '404.html'), 'utf8').includes('noindex'), '404 is noindex'); ok(!map.includes('404'), '404 not in the sitemap');
  ok(readFileSync(join(root, 'robots.txt'), 'utf8').includes('sitemap-index.xml'), 'robots.txt sitemap');
}

/* ---- browser ---- */
const browser = part === 'html' ? null : await chromium.launch({ channel: 'chrome' });
const pool = async (jobs, n = 4) => { const q = [...jobs]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await q.shift()(); })); };
const open = async (w, h, path, opts = {}) => {
  const c = await browser.newContext({ viewport: { width: w, height: h }, ...opts }), p = await c.newPage(); p.errs = [];
  p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text())); p.on('pageerror', (e) => p.errs.push(String(e)));
  p.on('response', (r) => r.status() >= 400 && !path.includes('nowhere') && p.errs.push(`${r.status()} ${r.url()}`));
  await p.goto(base + path, { waitUntil: 'load' }); return p;
};

if (want('layout')) await pool([[360, 740], [768, 1024], [1100, 800], [1440, 900], [1920, 1080]].filter(([w]) => !only || w === only).flatMap(([w, h]) => pages.map((path) => async () => {
  const p = await open(w, h, path, { reducedMotion: 'reduce' });
  const r = await p.evaluate(async () => {
    const imgs = [...document.images].filter((i) => i.offsetWidth); imgs.forEach((i) => { i.loading = 'eager'; });
    for (let n = 0; n < 160 && imgs.some((i) => !i.complete); n++) await new Promise((r) => setTimeout(r, 50));
    const vw = document.documentElement.clientWidth;
    const out = [...document.querySelectorAll('h1,h2,h3,p,a,li,button,input,select,textarea,label,dd,dt')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > vw + 1 || b.left < -1) && !e.closest('dialog,.sr,.skip,.reel'); }).map((e) => e.tagName + ':' + e.textContent.trim().slice(0, 30));
    return { over: document.documentElement.scrollWidth - vw, broken: imgs.filter((i) => !i.naturalWidth).length, out };
  });
  ok(r.over <= 0, `${path} @${w} overflows by ${r.over}px`); ok(!r.out.length, `${path} @${w} off screen: ${r.out.slice(0, 3)}`);
  ok(!r.broken, `${path} @${w} ${r.broken} broken images`); ok(!p.errs.length, `${path} @${w} console: ${p.errs.slice(0, 2)}`);
  await p.context().close();
})));

if (want('axe')) {
  const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
  await pool([1440, 390].filter((w) => !only || w === only).flatMap((w) => [...pages, '/nowhere/'].map((path) => async () => {
    const p = await open(w, 860, path, { reducedMotion: 'reduce', bypassCSP: true });
    await p.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.removeAttribute('name'); d.open = true; }));
    await p.evaluate(axe);
    const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => `${x.id} (${x.nodes.length}) ${x.nodes[0].target} ${x.nodes[0].any[0]?.message?.slice(0, 110) ?? ''}`));
    ok(!v.length, `${path} @${w} axe: ${v.join(' | ')}`); await p.context().close();
  })));
}

if (want('use')) await pool([
  async () => { // mobile menu
    const p = await open(390, 844, '/'), d = p.locator('dialog#menu'), b = p.getByRole('button', { name: 'Menu' });
    await b.click(); ok(await d.isVisible(), 'menu opens'); await p.keyboard.press('Escape'); await d.waitFor({ state: 'hidden' });
    ok(await p.evaluate(() => document.activeElement.classList.contains('burger')), 'focus returns to the menu button');
    await b.click(); await d.getByRole('link', { name: 'Portfolio' }).click(); await p.waitForURL('**/portfolio/'); ok(true, 'menu link navigates'); await p.context().close();
  },
  async () => { // desktop navigation, and header over a photograph
    const p = await open(1440, 900, '/'); for (const [n, u] of [['About', 'about'], ['Services', 'services'], ['Portfolio', 'portfolio'], ['Design Approach', 'approach'], ['Contact', 'contact']]) { await p.locator('.links').getByRole('link', { name: n }).click(); await p.waitForURL(`**/${u}/`); ok(await p.locator('.links [aria-current=page]').textContent() === n, `${n} marked as current`); }
    await p.locator('.cta').click(); await p.waitForURL('**/contact/#enquiry'); ok(true, 'header button opens the enquiry form');
    await p.goto(base + '/portfolio/moss-and-glass-office/'); const colour = () => p.locator('.head').evaluate((e) => getComputedStyle(e).color), first = await colour();
    await p.evaluate(() => scrollTo(0, 1500)); await p.waitForTimeout(900); ok(first === 'rgb(248, 246, 240)' && await colour() !== first, `header text swaps from light to dark: ${first}`); await p.context().close();
  },
  async () => { // hero headline stays on the paper, clear of the photograph and the copy below it
    const p = await open(1440, 900, '/', { reducedMotion: 'reduce' });
    for (const [w, h] of [[980, 700], [1100, 800], [1280, 640], [1366, 768], [1440, 900], [1920, 1080], [2560, 1300]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(80);
      const g = await p.evaluate(() => { const box = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }, s = [...document.querySelectorAll('h1 span')].map(box); return { right: Math.max(...s.map((b) => b.right)) / innerWidth, gap: document.querySelector('h1').closest('section').querySelector('p').getBoundingClientRect().top - s.at(-1).bottom }; });
      ok((w < 961 || g.right < 0.51) && g.gap > 0, `hero at ${w}x${h}: ${JSON.stringify(g)}`);
    }
    await p.context().close();
  },
  async () => { // portfolio filter
    const p = await open(1440, 900, '/portfolio/', { reducedMotion: 'reduce' }), shown = () => p.locator('.works > li:visible').count();
    ok(await shown() === 8, 'all eight shown');
    for (const b of await p.locator('.filters button').all()) {
      await b.click(); const n = await shown(), f = await b.getAttribute('data-f'), rows = await p.evaluate(() => { const r = {}; document.querySelectorAll('.works > li:not([hidden])').forEach((e) => { const t = Math.round(e.getBoundingClientRect().top); r[t] = (r[t] ?? 0) + Number(e.dataset.span); }); return Object.values(r); });
      ok(n > 0 && (await p.locator('.bar [role=status]').textContent()).startsWith(`${n} concept`), `filter ${f}: count matches`); ok((n === 1 || rows.every((x) => x === 12)), `filter ${f}: rows are full ${rows}`);
      ok(await b.getAttribute('aria-pressed') === 'true' && await p.locator('.filters [aria-pressed=true]').count() === 1, `filter ${f}: one pressed`);
    }
    await p.goto(base + '/portfolio/?type=kitchens'); ok(await p.locator('.filters [aria-pressed=true]').textContent() === 'Kitchens' && await shown() < 8, 'filter from the address');
    await p.goto(base + '/portfolio/?type=nonsense'); ok(await shown() === 8, 'unknown filter ignored'); await p.context().close();
  },
  async () => { // full-screen gallery on every project
    const p = await open(1440, 900, '/portfolio/', { reducedMotion: 'reduce' }), urls = [...new Set(await p.locator('.works a').evaluateAll((a) => a.map((x) => x.getAttribute('href'))))]; ok(urls.length === 8, 'eight project links');
    for (const u of urls) {
      await p.goto(base + u); const lb = p.locator('.lb'), n = await lb.locator('img').count(), first = p.locator('[data-open]').first(), count = lb.locator('[data-count]');
      await first.click(); ok(await lb.isVisible() && await count.textContent() === `2 of ${n}`, `${u} gallery opens at the chosen image: ${await count.textContent()}`);
      await p.keyboard.press('ArrowLeft'); ok(await count.textContent() === `1 of ${n}`, `${u} left key`); await lb.getByRole('button', { name: 'Previous' }).click(); ok(await count.textContent() === `${n} of ${n}`, `${u} wraps round`);
      await lb.getByRole('button', { name: 'Next' }).click(); await p.waitForTimeout(150); ok(await lb.locator('img').first().evaluate(async (i) => { await i.decode(); const b = i.getBoundingClientRect(); return i.naturalWidth > 0 && b.left >= 0 && b.right <= innerWidth && b.height > 300; }), `${u} image loaded and in view`);
      await p.keyboard.press('Escape'); await lb.waitFor({ state: 'hidden' }); ok(await first.evaluate((e) => e === document.activeElement), `${u} focus returns`);
    }
    ok(!p.errs.length, `gallery console: ${p.errs}`); await p.context().close();
  },
  async () => { // gallery by swipe, and smooth scrolling left on
    const p = await open(390, 844, '/portfolio/coast-house/', { hasTouch: true }); await p.locator('[data-open]').first().click(); const c = p.locator('[data-count]'), before = await c.textContent();
    await p.locator('.strip').evaluate((s) => s.scrollBy({ left: s.clientWidth, behavior: 'smooth' })); await p.waitForTimeout(1200); ok(before.startsWith('2') && (await c.textContent()).startsWith('3'), `swipe moves the count: ${before}, ${await c.textContent()}`);
    for (const x of ['4', '5']) { await p.getByRole('button', { name: 'Next' }).click(); ok((await c.textContent()).startsWith(x), 'quick taps on Next are counted'); }
    await p.waitForTimeout(1200); ok((await c.textContent()).startsWith('5'), `count settles after quick taps: ${await c.textContent()}`);
    await p.getByRole('button', { name: 'Close' }).click(); ok(await p.locator('.lb').isHidden(), 'close button'); await p.context().close();
  },
  async () => { // form, then finish slider
    const p = await open(1440, 900, '/', { reducedMotion: 'reduce' }), room = p.locator('.room:visible'), s = room.locator('input[type=range]'); await s.scrollIntoViewIfNeeded(); ok(await room.count() === 1, 'one room at a time');
    await s.focus(); await s.press('End'); ok((await s.getAttribute('aria-valuetext')).startsWith('100% drawing'), 'slider by keyboard');
    const clip = () => room.locator('.draw').evaluate((e) => getComputedStyle(e).clipPath), full = await clip(), b = await s.boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width / 4, b.y + b.height / 2, { steps: 4 }); await p.mouse.up(); const v = Number(await s.inputValue());
    ok(v > 15 && v < 35 && await clip() !== full, `slider by dragging: ${v}, ${await clip()}`);
    for (const l of await p.locator('.pick label').all()) { await l.click(); ok(await room.count() === 1 && await room.getAttribute('data-room') === await l.locator('input').getAttribute('value'), 'room choice'); }
    await p.context().close();
  },
  async () => { // material board and questions
    const p = await open(1440, 900, '/', { reducedMotion: 'reduce' }); for (const l of await p.locator('.board label').all()) { await l.click(); const n = await l.locator('.tag').textContent(); ok(await p.locator('.notes .note:visible').count() === 1 && await p.locator('.notes .note:visible h3').textContent() === n, `material ${n}`); }
    const d = p.locator('details'); await d.nth(0).locator('summary').press('Enter'); await d.nth(1).locator('summary').press('Enter'); ok(await d.nth(1).evaluate((e) => e.open) && !(await d.nth(0).evaluate((e) => e.open)), 'one answer open at a time'); await p.context().close();
  },
  async () => { // styles carried into the enquiry
    const p = await open(390, 844, '/styles/'); ok(await p.locator('.tray').isHidden(), 'tray hidden at first'); const like = (n) => p.getByRole('button', { name: `I like this style: ${n}` });
    await like('Japandi').click(); await like('Classic').click(); await like('Industrial').click(); await like('Industrial').click(); ok((await p.locator('.tray [role=status]').textContent()) === '2 styles marked: Japandi, Classic', 'marked styles announced');
    await p.getByRole('link', { name: 'Add to my enquiry' }).click(); await p.waitForURL('**/contact/?styles=*'); const on = () => p.locator('[name=styles]:checked').evaluateAll((i) => i.map((x) => x.value).join());
    ok(await on() === 'Japandi,Classic', `styles arrive in the form: ${await on()}`); await p.goto(base + '/contact/?styles=<img>,classic'); ok(await on() === 'Classic', 'unknown styles ignored');
    await p.goto(base + '/styles/'); ok(await like('Japandi').getAttribute('aria-pressed') === 'true', 'choices remembered'); await p.getByRole('button', { name: 'Clear' }).click(); ok(await p.locator('.like[aria-pressed=true]').count() === 0 && await p.locator('.tray').isHidden(), 'clear works'); await p.context().close();
  },
  async () => { // service links preselect the service
    const p = await open(1440, 900, '/services/'), hrefs = await p.locator('.svc .btn').evaluateAll((a) => a.map((x) => x.getAttribute('href'))); ok(hrefs.length === 5, 'five services');
    for (const h of hrefs) { await p.goto(base + h); const on = await p.locator('[name=services]:checked').evaluateAll((i) => i.map((x) => x.dataset.slug).join()); ok(h.includes(`service=${on}#`) && on, `${h} preselects ${on}`); } await p.context().close();
  },
  async () => { // enquiry form
    const p = await open(1440, 900, '/contact/', { permissions: ['clipboard-read', 'clipboard-write'] }), sent = [], logs = []; p.on('request', (r) => { if (r.method() !== 'GET' || /Jordan|example/.test(r.url())) sent.push(r.url()); }); p.on('console', (m) => logs.push(m.text()));
    const send = p.getByRole('button', { name: 'Review my brief (demo)' }), errors = p.locator('[data-errors] li'), pick = (n) => p.locator('.opts label', { hasText: new RegExp(`^${n}$`) }).click();
    await send.click(); ok(await errors.count() === 4, `four missing answers listed: ${await errors.allTextContents()}`); ok(await p.evaluate(() => document.activeElement.hasAttribute('data-errors')), 'focus moves to the error list');
    ok(await p.locator('#email').getAttribute('aria-invalid') === 'true' && (await p.locator('#email').getAttribute('aria-describedby')).includes('email-e'), 'errors linked to fields');
    await errors.locator('a').first().click(); ok(await p.evaluate(() => document.activeElement.id) === 'kind', 'error link focuses the field');
    ok(await p.locator('#rooms').isVisible() && await p.locator('#people').isHidden(), 'rooms shown by default'); await pick('Office'); ok(await p.locator('#people').isVisible() && await p.locator('#rooms').isHidden(), 'office asks about people');
    await pick('Other'); ok(await p.locator('#other').isVisible(), 'other asks what kind'); await pick('House'); ok(await p.locator('#other').isHidden() && await p.locator('#rooms').isVisible(), 'house asks about rooms');
    ok(await p.locator('#occupied').isHidden(), 'use question hidden'); await p.getByLabel('Property type').selectOption('Existing, in use'); await p.getByLabel('Will the space stay in use').selectOption('Partly');
    await p.getByLabel('Project location').fill('Test town'); await p.getByLabel('Approximate floor area').fill('big'); await p.getByLabel('Number of rooms').fill('3'); await pick('Residential interiors'); await pick('Japandi');
    await p.getByLabel('Estimated budget').selectOption('1 to 3 million'); await p.getByLabel('Desired start').selectOption('3 to 6 months'); await p.getByLabel('Describe your project').fill('A calmer living room.');
    await p.getByLabel('Full name').fill('Jordan Test'); await p.getByLabel('Email', { exact: true }).fill('not-an-email'); await p.getByLabel('Phone number').fill('abc'); await send.click(); ok(await errors.count() === 3, `bad area, email and phone caught: ${await errors.allTextContents()}`);
    await p.getByLabel('Email', { exact: true }).fill('jordan@example.com'); ok(await p.locator('#email-e').count() === 0, 'error clears once fixed'); await p.getByLabel('Phone number').fill('077 000 0000'); await p.getByLabel('Approximate floor area').fill('1,200'); await send.click();
    ok(await p.getByText('It has not been sent').isVisible() && await p.locator('#enquiry').isHidden(), 'honest demo confirmation shown'); ok(await p.evaluate(() => document.activeElement.hasAttribute('data-done')), 'focus moves to the confirmation');
    const brief = await p.locator('[data-brief]').textContent(); for (const s of ['Project type: House', 'In use during work: Partly', 'Location: Test town', '1,200 sq ft', 'Rooms: 3', 'Residential interiors', 'Japandi', 'LKR, 1 to 3 million', '3 to 6 months', 'A calmer living room.', 'Jordan Test', 'jordan@example.com', '077 000 0000']) ok(brief.includes(s), `brief includes ${s}`);
    await p.getByRole('button', { name: 'Copy my brief' }).click(); await p.getByText('Copied to your clipboard').waitFor(); ok((await p.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '') === brief, 'brief copied');
    ok(!sent.length && !p.url().includes('Jordan') && !logs.length, `nothing sent, logged or put in the URL: ${sent} ${logs}`);
    await p.getByRole('button', { name: 'Return to my answers' }).click(); ok(await p.locator('#name').inputValue() === 'Jordan Test', 'answers kept'); await p.context().close();
  },
  async () => { // no JavaScript
    const p = await open(390, 844, '/contact/', { javaScriptEnabled: false }); ok(await p.locator('#enquiry button').isDisabled(), 'form cannot submit without JavaScript');
    await p.goto(base + '/'); ok(await p.locator('.links').isVisible(), 'navigation visible without JavaScript'); ok(await p.locator('.room:visible').count() === 3, 'all three rooms shown without JavaScript');
    await p.goto(base + '/portfolio/coast-house/'); ok((await p.request.get(base + await p.locator('[data-open]').first().getAttribute('href'))).ok(), 'gallery links open the image'); await p.context().close();
  },
  async () => { // motion: content is never left invisible, and nothing runs with reduced motion
    const p = await open(1440, 900, '/'), r = await open(1440, 900, '/', { reducedMotion: 'reduce' }); await p.waitForTimeout(2500); ok(await p.locator('h1').evaluate((e) => Number(getComputedStyle(e).opacity)) === 1, 'headline visible');
    for (const [y, done] of [[0.3, false], [1.1, true]]) { await p.evaluate((y) => scrollTo({ top: y * innerHeight, behavior: 'instant' }), y); await p.waitForTimeout(400);
      const g = await p.evaluate(() => ({ top: document.querySelector('.art').getBoundingClientRect().top - document.querySelector('.head').offsetHeight, clip: getComputedStyle(document.querySelector('.paper')).clipPath }));
      ok(Math.abs(g.top) < 2 && g.clip.includes(done ? '100%' : '49%'), `hero stays in place and completes at ${y}: ${JSON.stringify(g)}`); }
    await p.evaluate(() => scrollTo({ top: 1.75 * innerHeight, behavior: 'instant' })); await p.waitForTimeout(300); ok(await p.evaluate(() => document.querySelector('.art').getBoundingClientRect().bottom <= document.querySelector('.intro').getBoundingClientRect().top + 1), 'hero lets go before the next section');
    ok(await r.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length) === 0, 'no motion when reduced'); await p.context().close(); await r.context().close();
  },
  async () => { // layout stability and weight of the homepage on a phone
    const p = await open(390, 844, '/'); let bytes = 0, js = 0; p.on('response', async (r) => { const n = (await r.body().catch(() => '')).length; bytes += n; if (r.url().endsWith('.js')) js += n; });
    await p.addInitScript(() => { window.cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
    await p.reload({ waitUntil: 'networkidle' }); const cls = await p.evaluate(() => window.cls); ok(cls < 0.05, `layout shift ${cls}`); ok(js < 20000, `script weight ${js}`); ok(bytes < 1.5e6, `first load ${bytes}`);
    console.log(`home on a phone: ${Math.round(bytes / 1024)} KB before compression, ${js} B script, layout shift ${cls.toFixed(4)}`); await p.context().close();
  },
], 4);

// Chrome on Windows can take a minute to close; process.exit ends it anyway.
await Promise.race([browser?.close(), new Promise((r) => setTimeout(r, 3000))]); server.close();
console.log(`${part ?? 'all'}: ${passed} checks passed, ${fails.length} failed, ${pages.length} pages`);
process.exit(fails.length ? 1 : 0);
