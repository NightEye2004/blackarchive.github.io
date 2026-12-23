// Browser QA against the built site, served with GitHub Pages style directory routing and 404 fallback.
// Usage: node scripts/qa-browser.mjs [--base /BlackArchive-Website/]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const baseArg = process.argv.indexOf('--base');
const baseRaw = baseArg > -1 ? process.argv[baseArg + 1] : process.env.QA_BASE_PATH || '/';
const base = '/' + baseRaw.replace(/^\/+|\/+$/g, '') + (baseRaw.replace(/^\/+|\/+$/g, '') ? '/' : '');
const baseNoSlash = base === '/' ? '' : base.slice(0, -1);
const port = Number(process.env.QA_PORT || 4173);

if (!fs.existsSync(dist)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (baseNoSlash) {
    if (!pathname.startsWith(baseNoSlash)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not under base path');
      return;
    }
    pathname = pathname.slice(baseNoSlash.length) || '/';
  }
  let filePath = path.join(dist, pathname);
  if (pathname.endsWith('/')) filePath = path.join(filePath, 'index.html');
  let status = 200;
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (!path.extname(filePath) && fs.existsSync(`${filePath}.html`) && fs.statSync(`${filePath}.html`).isFile()) {
      filePath = `${filePath}.html`;
    } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
      filePath = path.join(filePath, 'index.html');
    } else {
      filePath = path.join(dist, '404.html');
      status = 404;
    }
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(status, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${port}`;
const U = (p = '/') => `${origin}${baseNoSlash}${p.startsWith('/') ? p : `/${p}`}`;

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((p) => fs.existsSync(p));

const browser = await chromium.launch(
  executablePath ? { executablePath, headless: true, args: ['--disable-gpu'] } : { headless: true, args: ['--disable-gpu'] },
);
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin }).catch(() => {});

const failures = [];
const notes = [];
const axeResults = [];
let checks = 0;
function check(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
  return Boolean(condition);
}
function note(message) {
  notes.push(message);
}

function attachErrorWatch(page) {
  const issues = [];
  page.on('pageerror', (err) => issues.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') issues.push(`console: ${msg.text()}`);
  });
  page.on('requestfailed', (req) => issues.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`));
  page.on('response', (res) => {
    if (res.status() >= 400 && !res.url().includes('does-not-exist')) issues.push(`http ${res.status()}: ${res.url()}`);
  });
  return issues;
}

async function load(page, url, waitFor = 'networkidle') {
  const response = await page.goto(url, { waitUntil: waitFor, timeout: 60000 });
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  return response;
}

async function runAxe(page, label) {
  try {
    // Let short entry animations finish so colour contrast is measured on the settled UI.
    await page.waitForTimeout(1500);
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const result = await page.evaluate(async () => {
      // eslint-disable-next-line no-undef
      return await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      });
    });
    const violations = result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary?.split('\n')[1] || n.failureSummary })),
      count: v.nodes.length,
    }));
    axeResults.push({ label, violations });
  } catch (e) {
    note(`axe failed on ${label}: ${e.message}`);
  }
}

// ---------------------------------------------------------------------------
// 1. Every page: loads, no errors, no overflow, images resolve, one h1
// ---------------------------------------------------------------------------
const cosmetics = JSON.parse(fs.readFileSync(path.join(root, 'src/content/cosmetics.json'), 'utf8')).cosmetics;
const wikiSlugs = fs.readdirSync(path.join(root, 'src/content/wiki')).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
const kingdomSlugs = fs.readdirSync(path.join(root, 'src/content/kingdoms')).filter((f) => f.endsWith('.json')).map((f) => f.replace(/\.json$/, ''));
const sampleCosmetics = [
  'plny-christmas-2025-set-wing',
  'eco-toyknightwings',
  'azgad-weapon-wings',
  'celestial-thunderlord-mount',
  'sakura-wing',
  'arcanist-wings',
  'sakura-hat',
  'bloody-emperor-animated-weapon-set-backpack',
].filter((slug) => cosmetics.some((c) => c.slug === slug));

const pages = [
  '/',
  '/kingdoms/',
  ...kingdomSlugs.map((s) => `/kingdoms/${s}/`),
  '/wiki/',
  ...wikiSlugs.map((s) => `/wiki/${s}/`),
  '/cosmetics/',
  ...sampleCosmetics.map((s) => `/cosmetics/${s}/`),
  '/ranks/',
  '/voting/',
  '/rules/',
  '/news/',
];

const auditPage = await context.newPage();
for (const [label, viewport] of [
  ['desktop', { width: 1440, height: 1000 }],
  ['mobile', { width: 390, height: 844 }],
]) {
  await auditPage.setViewportSize(viewport);
  for (const route of pages) {
    const issues = attachErrorWatch(auditPage, `${label} ${route}`);
    const response = await load(auditPage, U(route), 'load');
    check(response && response.status() === 200, `${label} ${route}: HTTP status ${response?.status()}`);
    // Scroll through the page at a human pace so lazy images load and reveal observers run.
    await auditPage.evaluate(async () => {
      const step = Math.max(280, window.innerHeight * 0.75);
      const max = document.documentElement.scrollHeight;
      for (let y = 0; y < max; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 70));
      }
      await new Promise((r) => setTimeout(r, 220));
      window.scrollTo(0, 0);
    });
    await auditPage.waitForTimeout(220);
    // Force any still-deferred lazy images that are actually displayed to load and decode.
    await auditPage.evaluate(async () => {
      const visibleImgs = [...document.images].filter((img) => img.getClientRects().length > 0);
      visibleImgs.forEach((img) => {
        if (!img.complete) img.loading = 'eager';
      });
      await Promise.all(
        visibleImgs.map((img) =>
          img.decode().catch(() => {
            /* handled by the brokenImages check */
          }),
        ),
      );
    });
    const info = await auditPage.evaluate(() => ({
      title: document.title,
      h1: document.querySelectorAll('h1').length,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      brokenImages: [...document.images]
        .filter((img) => img.getClientRects().length > 0 && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.getAttribute('src')),
      escaping: [...document.querySelectorAll('body *')]
        .filter((el) => {
          if (el.closest('[aria-hidden="true"], [popover], .skip-link, .table-wrap, pre')) return false;
          const s = getComputedStyle(el);
          if (s.position === 'fixed' || s.visibility === 'hidden' || s.display === 'none') return false;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return false;
          return r.right > window.innerWidth + 1.5 || r.left < -1.5;
        })
        .slice(0, 6)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')}`),
      main: Boolean(document.querySelector('main#main')),
    }));
    check(info.title.length > 0, `${label} ${route}: empty title`);
    check(info.h1 === 1, `${label} ${route}: ${info.h1} h1 elements`);
    check(info.overflow <= 1, `${label} ${route}: horizontal overflow ${info.overflow}px`);
    check(info.escaping.length === 0, `${label} ${route}: elements escape the viewport: ${info.escaping.join(', ')}`);
    check(info.brokenImages.length === 0, `${label} ${route}: broken images ${info.brokenImages.join(', ')}`);
    check(info.main, `${label} ${route}: missing main#main`);
    check(issues.length === 0, `${label} ${route}: ${issues.join(' | ')}`);
    auditPage.removeAllListeners('pageerror');
    auditPage.removeAllListeners('console');
    auditPage.removeAllListeners('requestfailed');
    auditPage.removeAllListeners('response');
  }
}
await auditPage.close();

// ---------------------------------------------------------------------------
// 2. 404 behaviour
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  const response = await load(page, U('/this-page-does-not-exist/'), 'load');
  check(response && response.status() === 404, `404 route returned ${response?.status()}`);
  const text = await page.locator('h1').first().textContent();
  check((text || '').includes('Lost in the Stacks'), `404 page heading was "${text}"`);
  const links = await page.locator('.missing__actions a').evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  check(links.length === 3, `404 page expected 3 action links, got ${links.length}`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 2b. No-JavaScript fallback: all content visible, no dead toolbars, native nav works
// ---------------------------------------------------------------------------
{
  const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await noJsContext.newPage();
  await load(page, U('/wiki/'), 'load');
  check((await page.locator('[data-wiki-entry]:visible').count()) === wikiSlugs.length, 'No-JS wiki: all articles should be visible');
  check(await page.locator('.wiki-tools').isHidden(), 'No-JS wiki: search toolbar should be hidden');
  await load(page, U('/cosmetics/'), 'load');
  check((await page.locator('[data-cos-card]:visible').count()) === cosmetics.length, 'No-JS cosmetics: all entries should be visible');
  check(await page.locator('.cos-toolbar').isHidden(), 'No-JS cosmetics: filter toolbar should be hidden');
  check(await page.locator('[data-cos-more-wrap]').isHidden(), 'No-JS cosmetics: Show more should be hidden');
  await load(page, U('/'), 'load');
  check(await page.locator('.copy-field__btn').first().isHidden(), 'No-JS home: copy buttons should be hidden');
  await page.locator('.nav-toggle').click();
  await page.waitForTimeout(300);
  check(await page.locator('#site-menu').isVisible(), 'No-JS mobile: native popover navigation should open');
  await noJsContext.close();
}

// ---------------------------------------------------------------------------
// 3. Navigation (desktop & mobile)
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load(page, U('/'));
  check(await page.locator('.nav-toggle').isHidden(), 'Desktop: nav toggle should be hidden');
  check(await page.locator('#site-menu').isVisible(), 'Desktop: nav list should be visible');
  check((await page.locator('#site-menu a.nav-link').count()) === 7, 'Desktop: expected 7 primary nav links');
  const current = await page.locator('#site-menu a[aria-current="page"]').textContent();
  check((current || '').trim() === 'Home', 'Desktop: Home should be current on /');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  check(await page.locator('.nav-toggle').isVisible(), 'Mobile: menu toggle should be visible');
  check(await page.locator('#site-menu').isHidden(), 'Mobile: menu should start closed');
  await page.locator('.nav-toggle').click();
  await page.waitForTimeout(250);
  check(await page.locator('#site-menu').isVisible(), 'Mobile: menu should open on click');
  check((await page.locator('.nav-toggle').getAttribute('aria-expanded')) === 'true', 'Mobile: aria-expanded should be true');
  const linksVisible = await page.locator('#site-menu a').evaluateAll((els) => els.every((el) => el.getBoundingClientRect().height > 30));
  check(linksVisible, 'Mobile: all menu links should have usable height');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  check(await page.locator('#site-menu').isHidden(), 'Mobile: Escape should close the menu');
  check((await page.locator('.nav-toggle').getAttribute('aria-expanded')) === 'false', 'Mobile: aria-expanded should be false after Escape');
  await page.locator('.nav-toggle').click();
  await page.waitForTimeout(250);
  await page.locator('#site-menu a', { hasText: 'Wiki' }).click();
  await page.waitForLoadState('networkidle');
  check(new URL(page.url()).pathname === `${baseNoSlash}/wiki/`, `Mobile: nav to Wiki landed on ${page.url()}`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 4. Homepage anchors, copy buttons, hero image priority
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  const issues = attachErrorWatch(page, 'home interactions');
  await load(page, U('/'));
  const heroImg = await page.locator('.hero__arch img').evaluate((img) => ({
    loading: img.getAttribute('loading'),
    priority: img.getAttribute('fetchpriority'),
    naturalWidth: img.naturalWidth,
  }));
  check(heroImg.priority === 'high', 'Home: hero image should have fetchpriority=high');
  check(heroImg.loading !== 'lazy', 'Home: hero image should not be lazy');
  check(heroImg.naturalWidth > 0, 'Home: hero image failed to load');

  await page.locator('.hero__actions a', { hasText: 'Explore the Kingdoms' }).click();
  await page.waitForLoadState('networkidle');
  check(new URL(page.url()).pathname === `${baseNoSlash}/kingdoms/`, 'Home: Explore the Kingdoms link failed');

  await page.goto(U('/'), { waitUntil: 'networkidle' });
  await page.locator('.hero__actions a', { hasText: 'Join the Realm' }).click();
  await page.waitForTimeout(300);
  check(new URL(page.url()).hash === '#join', 'Home: Join the Realm did not jump to #join');

  const copyBtn = page.locator('[data-copy-field] [data-copy-button]').first();
  await copyBtn.scrollIntoViewIfNeeded();
  await copyBtn.click();
  await page.waitForTimeout(250);
  check((await copyBtn.textContent()).trim() === 'Copied', 'Home: copy button did not switch to Copied');
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ''));
  check(clip === 'play.blackarchive.fun', `Home: clipboard held "${clip}" instead of server IP`);
  const live = await page.locator('[data-copy-field] [data-copy-status]').first().textContent();
  check((live || '').includes('copied'), 'Home: copy live region was not updated');

  await page.locator('.community-broadside__vote a', { hasText: 'Open the voting roll' }).click();
  await page.waitForLoadState('networkidle');
  check(new URL(page.url()).pathname === `${baseNoSlash}/voting/`, 'Home: voting CTA failed');
  check(issues.length === 0, `Home interactions errors: ${issues.join(' | ')}`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 5. Wiki search, category filters, empty state, URL params
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });
  const issues = attachErrorWatch(page, 'wiki filters');
  await load(page, U('/wiki/'));
  const total = wikiSlugs.length;
  const visibleEntries = () => page.locator('[data-wiki-entry]:visible').count();
  check((await visibleEntries()) === total, `Wiki: initial visible entries expected ${total}, got ${await visibleEntries()}`);
  const input = page.locator('[data-wiki-input]');
  check(await page.locator('[data-wiki-clear]').isHidden(), 'Wiki: Clear button should be hidden with no filters');
  await input.fill('voting');
  await page.waitForTimeout(150);
  check(await page.locator('[data-wiki-clear]').isVisible(), 'Wiki: Clear button should appear when filtering');
  const votingCount = await visibleEntries();
  check(votingCount > 0 && votingCount < total, `Wiki: search "voting" returned ${votingCount} entries`);
  const votingTexts = await page.locator('[data-wiki-entry]:visible h3').allTextContents();
  check(votingTexts.some((t) => /Voting/i.test(t)), 'Wiki: search "voting" should include the voting article');
  check((await page.locator('[data-wiki-count]').textContent())?.includes('of'), 'Wiki: count should show filtered count');

  await page.locator('[data-wiki-cats] [data-cat="getting-started"]').click();
  await page.waitForTimeout(150);
  const gsFiltered = await visibleEntries();
  check(gsFiltered >= 1 && gsFiltered <= 3, `Wiki: Getting Started with "voting" should show 1-3 entries, got ${gsFiltered}`);
  await input.fill('zzzz-no-such-topic');
  await page.waitForTimeout(150);
  check((await visibleEntries()) === 0, 'Wiki: nonsense search should show no entries');
  check(await page.locator('[data-wiki-empty]').isVisible(), 'Wiki: empty state should show');
  await page.locator('[data-wiki-reset]').click();
  await page.waitForTimeout(150);
  check((await visibleEntries()) === total, 'Wiki: reset should restore all entries');
  check((await input.inputValue()) === '', 'Wiki: reset should clear search input');
  check(await page.locator('[data-wiki-clear]').isHidden(), 'Wiki: Clear button should hide again after reset');

  await page.locator('[data-wiki-cats] [data-cat="kingdoms"]').click();
  await page.waitForTimeout(150);
  const kingdomCount = await visibleEntries();
  check(kingdomCount === 3, `Wiki: Kingdoms category expected 3 articles, got ${kingdomCount}`);
  const cats = await page.locator('[data-wiki-entry]:visible').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.category))]);
  check(cats.length === 1 && cats[0] === 'kingdoms', `Wiki: visible categories after filter: ${cats.join(', ')}`);

  // URL param preload
  await load(page, U('/wiki/?category=server-guide#index'));
  check((await page.locator('[data-wiki-cats] [data-cat="server-guide"]').getAttribute('aria-pressed')) === 'true', 'Wiki: URL category should select the button');
  check((await visibleEntries()) === 1, `Wiki: server-guide category expected 1 article, got ${await visibleEntries()}`);
  check(issues.length === 0, `Wiki filter errors: ${issues.join(' | ')}`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 6. Wiki article navigation and TOC
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await load(page, U('/wiki/getting-started/'));
  const tocLink = page.locator('.article-toc a').nth(1);
  const targetId = (await tocLink.getAttribute('href') || '').slice(1);
  await tocLink.click();
  await page.waitForTimeout(350);
  check(new URL(page.url()).hash === `#${targetId}`, 'Wiki article: TOC link did not update the hash');
  const targetTop = await page.locator(`#${targetId}`).evaluate((el) => el.getBoundingClientRect().top);
  check(targetTop >= 0 && targetTop < 300, `Wiki article: TOC target not near viewport top (${targetTop})`);
  await page.locator('.article-main .prose a', { hasText: 'rules and conduct' }).first().click();
  await page.waitForLoadState('networkidle');
  check(new URL(page.url()).pathname === `${baseNoSlash}/rules/`, 'Wiki article: link to rules failed');
  await page.close();
}

// ---------------------------------------------------------------------------
// 7. Cosmetics catalogue filtering, load more, sorting, empty state, URL params
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });
  const issues = attachErrorWatch(page, 'cosmetics filters');
  await load(page, U('/cosmetics/'));
  const visibleCards = () => page.locator('[data-cos-card]:visible').count();
  check((await visibleCards()) === 24, `Cosmetics: initial visible cards expected 24, got ${await visibleCards()}`);
  check(await page.locator('[data-cos-clear]').isHidden(), 'Cosmetics: Clear button should be hidden with no filters');
  check(await page.locator('[data-cos-more-wrap]').isVisible(), 'Cosmetics: Show more should be visible initially');
  await page.locator('[data-cos-more]').click();
  await page.waitForTimeout(200);
  check((await visibleCards()) === 48, `Cosmetics: after Show more expected 48 cards, got ${await visibleCards()}`);

  await page.locator('[data-cos-cats] [data-cat="Wings"]').click();
  await page.waitForTimeout(200);
  check(await page.locator('[data-cos-clear]').isVisible(), 'Cosmetics: Clear button should appear when a category is active');
  check((await visibleCards()) === 24, `Cosmetics: Wings category should reset to 24 visible, got ${await visibleCards()}`);
  check((await page.locator('[data-cos-count]').textContent())?.includes('of 81'), `Cosmetics: Wings count text was "${await page.locator('[data-cos-count]').textContent()}"`);

  await page.locator('[data-cos-availability]').selectOption('crate-active');
  await page.waitForTimeout(150);
  const crateWingCount = await visibleCards();
  const crateWingCats = await page.locator('[data-cos-card]:visible').evaluateAll((els) => [...new Set(els.map((e) => `${e.dataset.category}/${e.dataset.availability}`))]);
  check(crateWingCats.length === 1 && crateWingCats[0] === 'Wings/crate-active', `Cosmetics: availability filter leaked ${crateWingCats.join(', ')}`);
  check(crateWingCount === 14, `Cosmetics: crate-active wings expected 14, got ${crateWingCount}`);

  await page.locator('[data-cos-rarity]').selectOption('legendary');
  await page.waitForTimeout(150);
  check((await visibleCards()) === 6, `Cosmetics: legendary crate wings expected 6, got ${await visibleCards()}`);
  const rarities = await page.locator('[data-cos-card]:visible').evaluateAll((els) => [...new Set(els.map((e) => e.dataset.rarity))]);
  check(rarities.length === 1 && rarities[0] === 'legendary', `Cosmetics: rarity filter leaked ${rarities.join(', ')}`);

  await page.locator('[data-cos-rarity]').selectOption('all');
  await page.locator('[data-cos-availability]').selectOption('crate-active');
  await page.locator('[data-cos-input]').fill('sakura');
  await page.waitForTimeout(200);
  const sakuraCount = await visibleCards();
  const sakuraNames = await page.locator('[data-cos-card]:visible').evaluateAll((els) => els.map((e) => e.dataset.name));
  check(sakuraCount > 0 && sakuraNames.every((n) => /sakura/i.test(n)), `Cosmetics: search "sakura" with Wings/crate-active produced ${sakuraNames.join(', ')}`);

  await page.locator('[data-cos-input]').fill('zzzz-no-such-cosmetic');
  await page.waitForTimeout(200);
  check((await visibleCards()) === 0, 'Cosmetics: nonsense search should hide all cards');
  check(await page.locator('[data-cos-empty]').isVisible(), 'Cosmetics: empty state should be visible');
  await page.locator('[data-cos-reset]').click();
  await page.waitForTimeout(200);
  check((await visibleCards()) === 24, 'Cosmetics: reset should restore the first 24 cards');
  check((await page.locator('[data-cos-input]').inputValue()) === '', 'Cosmetics: reset should clear search');
  check(await page.locator('[data-cos-clear]').isHidden(), 'Cosmetics: Clear button should hide again after reset');

  await page.locator('[data-cos-sort]').selectOption('name');
  await page.waitForTimeout(200);
  const names = await page.locator('[data-cos-card]:visible').evaluateAll((els) => els.map((e) => e.dataset.name));
  const sorted = [...names].sort((a, b) => a.localeCompare(b));
  check(JSON.stringify(names) === JSON.stringify(sorted), 'Cosmetics: Name A-Z sort did not order visible cards alphabetically');

  // URL params preload
  await load(page, U('/cosmetics/?category=Wings&availability=crate-active&rarity=legendary#catalogue'));
  check((await visibleCards()) === 6, `Cosmetics: URL filter should show 6 legendary crate wings, got ${await visibleCards()}`);
  const active = await page.locator('[data-cos-cats] [data-cat="Wings"]').getAttribute('aria-pressed');
  check(active === 'true', 'Cosmetics: URL category chip should be pressed');

  await page.locator('[data-cos-card]:visible a').first().click();
  await page.waitForLoadState('networkidle');
  check(/\/cosmetics\/[^/]+\/$/.test(new URL(page.url()).pathname), `Cosmetics: card click did not navigate to detail (${page.url()})`);
  check(issues.length === 0, `Cosmetics filter errors: ${issues.join(' | ')}`);
  await page.close();
}

// ---------------------------------------------------------------------------
// 8. Cosmetics detail edge cases
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await load(page, U('/cosmetics/eco-toyknightwings/'));
  check(await page.locator('.cos-artifact__fallback').isVisible(), 'Cosmetic detail: missing preview fallback not shown');
  check((await page.locator('.cos-artifact img').count()) === 0, 'Cosmetic detail: missing preview should not render a broken img');
  check(await page.locator('.cos-lore').isVisible(), 'Cosmetic detail: Toyknight Wings lore section missing');
  await load(page, U('/cosmetics/plny-christmas-2025-set-wing/'));
  check(await page.locator('.cos-lore').isVisible(), 'Cosmetic detail: Christmas Wings lore section missing');
  const lore = await page.locator('.cos-lore__text').textContent();
  check((lore || '').includes('Frostguard') && (lore || '').includes('Holiday Cheer'), 'Cosmetic detail: wing skill lore missing');
  await page.close();
}

// ---------------------------------------------------------------------------
// 9. Axe accessibility scans on representative pages
// ---------------------------------------------------------------------------
{
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 1000 });
  const axePages = [
    ['home', '/'],
    ['kingdoms', '/kingdoms/'],
    ['kingdom vlossaire', '/kingdoms/vlossaire/'],
    ['wiki index', '/wiki/'],
    ['wiki article', '/wiki/getting-started/'],
    ['cosmetics index', '/cosmetics/'],
    ['cosmetic detail', '/cosmetics/plny-christmas-2025-set-wing/'],
    ['ranks', '/ranks/'],
    ['voting', '/voting/'],
    ['rules', '/rules/'],
    ['news', '/news/'],
  ];
  for (const [label, route] of axePages) {
    await load(page, U(route));
    await runAxe(page, label);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [label, route] of [
    ['home', '/'],
    ['wiki index', '/wiki/'],
    ['cosmetics index', '/cosmetics/'],
    ['kingdom vlossaire', '/kingdoms/vlossaire/'],
    ['ranks', '/ranks/'],
    ['voting', '/voting/'],
    ['rules', '/rules/'],
  ]) {
    await load(page, U(route));
    await runAxe(page, `mobile ${label}`);
  }
  await page.close();
}

for (const { label, violations } of axeResults) {
  for (const v of violations) {
    note(`AXE ${label}: [${v.impact}] ${v.id} x${v.count} - ${v.help} :: ${v.nodes.map((n) => `${n.target} (${n.summary})`).join(' ; ')}`);
  }
}

await browser.close();
await new Promise((resolve) => server.close(resolve));

const axeViolationCount = axeResults.reduce((sum, r) => sum + r.violations.reduce((s, v) => s + v.count, 0), 0);
const summary = {
  base,
  checks,
  failures: failures.length,
  axeViolations: axeViolationCount,
  notes: notes.length,
  pagesTested: pages.length,
};
fs.mkdirSync(path.join(root, 'qa-artifacts'), { recursive: true });
const report = [
  '# Browser QA Report',
  '',
  `- Base path: \`${base}\``,
  `- Pages tested at desktop and mobile: ${pages.length} (x2)`,
  `- Assertions: ${checks}`,
  `- Failures: ${failures.length}`,
  `- Axe violations (WCAG A/AA tags): ${axeViolationCount}`,
  '',
  '## Failures',
  ...(failures.length ? failures.map((f) => `- ${f}`) : ['- None']),
  '',
  '## Accessibility scan (axe-core)',
  ...(notes.filter((n) => n.startsWith('AXE ')).length ? notes.filter((n) => n.startsWith('AXE ')).map((n) => `- ${n}`) : ['- No violations found in scanned pages']),
  '',
  '## Other notes',
  ...(notes.filter((n) => !n.startsWith('AXE ')).length ? notes.filter((n) => !n.startsWith('AXE ')).map((n) => `- ${n}`) : ['- None']),
  '',
].join('\n');
fs.writeFileSync(path.join(root, 'qa-artifacts', 'browser-qa-report.md'), report, 'utf8');

console.log(JSON.stringify(summary, null, 2));
if (failures.length) {
  console.error('\nFailures:\n' + failures.slice(0, 50).map((f) => ' - ' + f).join('\n'));
}
if (axeViolationCount) {
  console.log('\nAxe violations:\n' + notes.filter((n) => n.startsWith('AXE ')).slice(0, 40).join('\n'));
}
process.exit(failures.length ? 1 : 0);
