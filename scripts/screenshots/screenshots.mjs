/**
 * Generates the README screenshots from the real Angular app with mock data.
 * No backend needed: /api/* is answered from fixtures created by seed.php.
 *
 * Usage (from repo root):
 *   (cd frontend && npm ci && npm run build)
 *   node scripts/screenshots/screenshots.mjs
 *
 * Requires: php, playwright (node), ImageMagick `convert` (for WebP output).
 * Output:   docs/screenshots/*.webp (light theme, MKB_THEME=dark for dark)
 */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

// resolved via require so a global playwright install (NODE_PATH) works as well
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dist = join(root, 'frontend/dist/mini-kassenbuch/browser');
const outDir = join(root, 'docs/screenshots');
const work = join(tmpdir(), 'mkb-screenshots');
const year = new Date().getFullYear();

if (!existsSync(dist)) {
  throw new Error(`Frontend not built: ${dist} (run "npm run build" in frontend/)`);
}
rmSync(work, { recursive: true, force: true });
mkdirSync(work, { recursive: true });
mkdirSync(outDir, { recursive: true });

const fixturesFile = join(work, 'fixtures.json');
execFileSync('php', [join(root, 'scripts/screenshots/seed.php'), fixturesFile, String(year)], { stdio: 'inherit' });
const fx = JSON.parse(readFileSync(fixturesFile, 'utf8'));

// minimal static server with SPA fallback
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let file = join(dist, path);
  if (!file.startsWith(dist) || !existsSync(file) || !statSync(file).isFile()) {
    file = join(dist, 'index.html');
  }
  res.setHeader('content-type', types[extname(file)] ?? 'application/octet-stream');
  res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const json = (route, body, status = 200) =>
  route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

async function mockApi(page) {
  await page.route('**/api/**', route => {
    const url = new URL(route.request().url());
    const method = route.request().method();
    const p = url.pathname.replace(/^\/api/, '');
    if (method !== 'GET') return json(route, { success: true });
    let m;
    if (p === '/login') return json(route, { firstTime: false });
    if (p === '/accounts') return json(route, fx.accounts);
    if (p === '/account') return json(route, { account: fx.account });
    if (p === '/filter') return json(route, { year: fx.year, month: 0 });
    if (p === '/bookings') return json(route, fx.bookings);
    if ((m = p.match(/^\/bookings\/(\d+)$/))) return json(route, fx.booking[m[1]]);
    if (p === '/categories') return json(route, fx.categories);
    if (p === '/categories/all') return json(route, fx.categoriesAll);
    if ((m = p.match(/^\/categories\/(\d+)$/))) return json(route, fx.category[m[1]]);
    if (p === '/settings') return json(route, fx.settings);
    if (p === '/reports') return json(route, fx.reports);
    if (p === '/inbox') return json(route, []);
    return json(route, { error: 'not mocked: ' + p }, 404);
  });
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 1, locale: 'de-DE', colorScheme: 'light' });
const theme = process.env.MKB_THEME === 'dark' ? 'dark' : 'light';
await context.addInitScript(t => {
  localStorage.setItem('mkb-user', 'demo');
  localStorage.setItem('app-theme', t);
}, theme);
const page = await context.newPage();
await mockApi(page);

async function shot(name, path, prepare) {
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  if (prepare) await prepare();
  const png = join(work, `${name}.png`);
  await page.screenshot({ path: png });
  execFileSync('convert', [png, '-quality', '80', join(outDir, `${name}.webp`)]);
  console.log('wrote', `docs/screenshots/${name}.webp`);
}

await shot('list', '/');
await shot('accounts', '/', async () => {
  await page.locator('.account-select mat-select').click();
  await page.waitForTimeout(400);
});
await shot('booking', '/edit/4');
await shot('stats', '/reports', () => page.waitForTimeout(800));
await shot('categories', '/categories');

await browser.close();
server.close();
rmSync(work, { recursive: true, force: true });
