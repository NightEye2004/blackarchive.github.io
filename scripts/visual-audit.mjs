// Visual audit capture helper. Starts its own static server against dist/.
// Usage: node scripts/visual-audit.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const outDir = path.join(root, 'qa-artifacts', 'visual');
fs.mkdirSync(outDir, { recursive: true });
const port = 4174;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(dist, p);
  if (p.endsWith('/')) f = path.join(f, 'index.html');
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    if (fs.existsSync(path.join(f, 'index.html'))) f = path.join(f, 'index.html');
    else f = path.join(dist, '404.html');
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(port, '127.0.0.1', r));
const origin = `http://127.0.0.1:${port}`;
const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((p) => fs.existsSync(p));
const browser = await chromium.launch(
  executablePath ? { executablePath, headless: true, args: ['--disable-gpu'] } : { headless: true, args: ['--disable-gpu'] },
);

async function snap(name, route, { width = 1440, height = 1000, full = false, selector = null, scrollY = 0, before = null } = {}) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(origin + route, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts?.ready);
  if (full) {
    await page.evaluate(async () => {
      const step = Math.max(280, innerHeight * 0.72);
      const max = document.documentElement.scrollHeight;
      for (let y = 0; y < max; y += step) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 90));
      }
      await new Promise((r) => setTimeout(r, 250));
      scrollTo(0, 0);
    });
  }
  if (selector) {
    await page.locator(selector).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
  } else if (scrollY) {
    await page.evaluate((y) => scrollTo(0, y), scrollY);
    await page.waitForTimeout(500);
  }
  if (before) await before(page);
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), fullPage: full });
  await page.close();
}

await snap('home-desktop-top', '/', {});
await snap('home-desktop-full', '/', { full: true });
await snap('home-mobile-top', '/', { width: 390, height: 844 });
await snap('home-mobile-full', '/', { width: 390, height: 844, full: true });
await snap('home-mobile-menu-open', '/', {
  width: 390,
  height: 844,
  before: async (page) => {
    await page.locator('.nav-toggle').click();
    await page.waitForTimeout(350);
  },
});
await snap('kingdoms-index-top', '/kingdoms/', {});
await snap('kingdoms-index-full', '/kingdoms/', { full: true });
await snap('kingdom-vlossaire-top', '/kingdoms/vlossaire/', {});
await snap('kingdom-frosthearth-top', '/kingdoms/frosthearth/', {});
await snap('kingdom-frosthearth-full', '/kingdoms/frosthearth/', { full: true });
await snap('kingdom-alcnaria-top', '/kingdoms/alcnaria/', {});
await snap('kingdom-hushpierre-top', '/kingdoms/hushpierre/', {});
await snap('wiki-index-top', '/wiki/', {});
await snap('wiki-index-mid', '/wiki/', { selector: '[data-wiki-tools]' });
await snap('wiki-article-top', '/wiki/getting-started/', {});
await snap('wiki-article-mid', '/wiki/getting-started/', { scrollY: 900 });
await snap('cosmetics-top', '/cosmetics/', {});
await snap('cosmetics-list', '/cosmetics/', { selector: '[data-cos-list]' });
await snap('cosmetics-mobile-top', '/cosmetics/', { width: 390, height: 844 });
await snap('cosmetics-mobile-list', '/cosmetics/', { width: 390, height: 844, selector: '[data-cos-list]' });
await snap('cosmetic-detail-top', '/cosmetics/plny-christmas-2025-set-wing/', {});
await snap('cosmetic-detail-missing', '/cosmetics/eco-toyknightwings/', {});
await snap('ranks-top', '/ranks/', {});
await snap('ranks-full', '/ranks/', { full: true });
await snap('ranks-mobile-top', '/ranks/', { width: 390, height: 844 });
await snap('voting-top', '/voting/', {});
await snap('voting-full', '/voting/', { full: true });
await snap('rules-top', '/rules/', {});
await snap('rules-full', '/rules/', { full: true });
await snap('news-top', '/news/', {});
await snap('news-full', '/news/', { full: true });
await snap('404-top', '/this-does-not-exist/', {});

await browser.close();
server.close();
console.log('Visual audit captured to', outDir);
