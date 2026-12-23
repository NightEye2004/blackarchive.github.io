// Capture a screenshot of a running page for visual QA.
// Usage: node scripts/shoot.mjs <url> <outfile> [width] [height] [fullPage]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const [url, outfile, width = '1440', height = '1000', full = 'true'] = process.argv.slice(2);
if (!url || !outfile) {
  console.error('Usage: node scripts/shoot.mjs <url> <outfile> [width] [height] [fullPage]');
  process.exit(1);
}

const executablePath = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean).find((p) => fs.existsSync(p));

const browser = await chromium.launch(
  executablePath ? { executablePath, headless: true, args: ['--disable-gpu'] } : { headless: true, args: ['--disable-gpu'] },
);
const page = await browser.newPage({ viewport: { width: Number(width), height: Number(height) }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});
page.on('pageerror', (err) => errors.push(err.message));
await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
await page.evaluate(() => document.fonts?.ready);

// Scroll through the page so IntersectionObserver reveals and lazy images load.
await page.evaluate(async () => {
  const step = Math.max(320, window.innerHeight * 0.7);
  const max = document.documentElement.scrollHeight;
  for (let y = 0; y < max; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 140));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(900);
fs.mkdirSync(path.dirname(path.resolve(outfile)), { recursive: true });
await page.screenshot({ path: outfile, fullPage: full === 'true' });
const metrics = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  scrollHeight: document.documentElement.scrollHeight,
  hiddenReveals: document.querySelectorAll('[data-reveal]:not(.is-visible)').length,
}));
console.log(JSON.stringify({ url, outfile, errors, title: await page.title(), metrics }));
await browser.close();
