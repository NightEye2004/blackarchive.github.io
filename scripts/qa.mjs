// Static QA for the built site. Run after `npm run build`.
// Usage: node scripts/qa.mjs [--base /path/]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const baseArgIndex = process.argv.indexOf('--base');
const base = (baseArgIndex > -1 ? process.argv[baseArgIndex + 1] : process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const errors = [];
const warnings = [];
const err = (msg) => errors.push(msg);

if (!fs.existsSync(dist)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const rel = (f) => path.relative(dist, f).replace(/\\/g, '/');

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function resolveInternal(href) {
  if (!href) return null;
  const raw = decodeEntities(href.trim());
  if (!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw) || raw.startsWith('//')) return null;
  let clean = raw.split('#')[0].split('?')[0];
  if (!clean) return null;
  // Strip the configured base prefix for validation.
  const baseNoSlash = base.replace(/\/$/, '');
  if (baseNoSlash && baseNoSlash !== '' && clean.startsWith(baseNoSlash + '/')) clean = clean.slice(baseNoSlash.length);
  else if (baseNoSlash && clean === baseNoSlash) clean = '/';
  clean = clean.replace(/^\/+/, '');
  let target = path.join(dist, clean);
  if (clean === '' || clean.endsWith('/')) target = path.join(dist, clean, 'index.html');
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return { raw, file: target };
  if (!path.extname(target) && fs.existsSync(path.join(target, 'index.html'))) return { raw, file: path.join(target, 'index.html') };
  return { raw, file: null };
}

const titles = new Map();
let totalLinks = 0;
let totalImages = 0;

for (const file of htmlFiles) {
  const name = rel(file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = name === '404.html';

  // Head essentials
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]).trim() : '';
  if (!title) err(`${name}: missing <title>`);
  if (title) {
    if (titles.has(title)) err(`${name}: duplicate title shared with ${titles.get(title)} ("${title}")`);
    titles.set(title, name);
  }
  if (!/<meta[^>]+name="description"[^>]+content="[^"]{40,}"/i.test(html)) err(`${name}: missing or short meta description`);
  if (!/<html[^>]+lang="en"/i.test(html)) err(`${name}: missing html lang`);
  if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1/i.test(html)) err(`${name}: viewport blocks zoom`);
  if (!/<link[^>]+rel="canonical"/i.test(html)) err(`${name}: missing canonical`);
  if (!/<meta[^>]+property="og:title"/i.test(html)) err(`${name}: missing og:title`);
  if (!/<meta[^>]+property="og:image"/i.test(html)) err(`${name}: missing og:image`);

  // Landmarks and headings
  const h1s = html.match(/<h1[\s>]/gi) || [];
  if (h1s.length !== 1) err(`${name}: expected exactly one <h1>, found ${h1s.length}`);
  if (!/<main[\s>]/i.test(html)) err(`${name}: missing <main>`);
  if (!/<header[\s>]/i.test(html)) err(`${name}: missing <header>`);
  if (!/<footer[\s>]/i.test(html)) err(`${name}: missing <footer>`);
  if (!/class="skip-link"/i.test(html)) err(`${name}: missing skip link`);
  if (!is404 && !/<nav[^>]+aria-label="Primary"/i.test(html)) err(`${name}: missing primary nav`);

  // Duplicate IDs
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const idSet = new Set();
  const dupes = new Set();
  for (const id of ids) {
    if (idSet.has(id)) dupes.add(id);
    idSet.add(id);
  }
  if (dupes.size) err(`${name}: duplicate id(s): ${[...dupes].join(', ')}`);

  // Images
  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    totalImages += 1;
    const tag = img[0];
    if (!/\salt="[^"]*"/i.test(tag)) err(`${name}: <img> missing alt: ${tag.slice(0, 110)}`);
    if (!/\swidth="\d+"/i.test(tag) || !/\sheight="\d+"/i.test(tag)) err(`${name}: <img> missing width/height: ${tag.slice(0, 110)}`);
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (src) {
      const r = resolveInternal(src);
      if (r && !r.file) err(`${name}: broken image src "${r.raw}"`);
    }
    if (/\ssrcset="([^"]+)"/i.test(tag)) {
      const srcset = tag.match(/\ssrcset="([^"]+)"/i)?.[1] || '';
      for (const part of srcset.split(',')) {
        const candidate = part.trim().split(/\s+/)[0];
        const r = resolveInternal(candidate);
        if (r && !r.file) err(`${name}: broken image srcset "${candidate}"`);
      }
    }
  }

  // Anchors
  for (const a of html.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>/gi)) {
    totalLinks += 1;
    const href = decodeEntities(a[1]);
    if (!href) {
      err(`${name}: empty href`);
      continue;
    }
    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id && !idSet.has(id)) err(`${name}: in-page anchor "#${id}" has no target`);
      continue;
    }
    if (/^(https?:|mailto:|tel:)/i.test(href) || href.startsWith('//')) continue;
    const [pathPart, hashPart] = href.split('#');
    const r = resolveInternal(pathPart);
    if (!r) {
      if (href.startsWith('#') && hashPart && !idSet.has(hashPart)) err(`${name}: in-page anchor missing target "${href}"`);
      continue;
    }
    if (!r.file) {
      err(`${name}: broken internal link "${r.raw}"`);
      continue;
    }
    if (hashPart && r.file.endsWith('.html')) {
      const targetHtml = fs.readFileSync(r.file, 'utf8');
      const hasId = new RegExp(`\\sid="${hashPart.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(targetHtml);
      if (!hasId) err(`${name}: link "${href}" points to missing anchor on ${rel(r.file)}`);
    }
  }

  // Stylesheet and script src references
  for (const m of html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"[^>]*>/gi)) {
    const ref = m[1];
    if (!/\.(css|js)(\?|$)/i.test(ref)) continue;
    const r = resolveInternal(ref);
    if (r && !r.file) err(`${name}: broken asset "${r.raw}"`);
  }

  // Obvious placeholder text
  const visibleText = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  if (/\b(lorem ipsum|TODO|FIXME|\[REAL DATA\]|placeholder text)\b/i.test(visibleText)) {
    err(`${name}: placeholder/TODO text found in visible output`);
  }
  if (visibleText.includes('\u2014')) err(`${name}: contains an em dash in visible text`);
}

// Required root files
for (const required of ['index.html', '404.html', '.nojekyll', 'robots.txt', 'sitemap-index.xml', 'news/feed.xml', 'favicon.ico', 'apple-touch-icon.png']) {
  if (!fs.existsSync(path.join(dist, required))) err(`Missing required output: dist/${required}`);
}

// Content integrity checks
const cosmetics = JSON.parse(fs.readFileSync(path.join(root, 'src/content/cosmetics.json'), 'utf8'));
if (cosmetics.total !== cosmetics.cosmetics.length) err(`Cosmetics total mismatch: ${cosmetics.total} vs ${cosmetics.cosmetics.length}`);
for (const item of cosmetics.cosmetics) {
  if (item.preview && !fs.existsSync(path.join(root, 'public', item.preview.replace(/^\//, '')))) {
    err(`Cosmetic ${item.slug}: preview file missing (${item.preview})`);
  }
  if (!fs.existsSync(path.join(dist, 'cosmetics', item.slug, 'index.html'))) {
    err(`Cosmetic ${item.slug}: detail page missing from build`);
  }
}
const wikiFiles = fs.readdirSync(path.join(root, 'src/content/wiki')).filter((f) => f.endsWith('.md'));
for (const f of wikiFiles) {
  const slug = f.replace(/\.md$/, '');
  if (!fs.existsSync(path.join(dist, 'wiki', slug, 'index.html'))) err(`Wiki article ${slug}: page missing from build`);
}
const kingdomFiles = fs.readdirSync(path.join(root, 'src/content/kingdoms')).filter((f) => f.endsWith('.json'));
for (const f of kingdomFiles) {
  const slug = f.replace(/\.json$/, '');
  if (!fs.existsSync(path.join(dist, 'kingdoms', slug, 'index.html'))) err(`Kingdom ${slug}: page missing from build`);
}

// Source-level em dash check for content and templates (excluding generated third-party files)
function sourceEmDashes(dir) {
  const out = [];
  const exts = new Set(['.md', '.json', '.astro', '.ts', '.mjs', '.css']);
  for (const f of walk(dir)) {
    if (!exts.has(path.extname(f))) continue;
    const text = fs.readFileSync(f, 'utf8');
    if (text.includes('\u2014')) out.push(path.relative(root, f).replace(/\\/g, '/'));
  }
  return out;
}
const emDashFiles = [...sourceEmDashes(path.join(root, 'src')), ...sourceEmDashes(path.join(root, 'scripts'))];
for (const f of [...new Set(emDashFiles)]) err(`Em dash (U+2014) found in source file: ${f}`);

// Report
const summary = {
  base,
  htmlPages: htmlFiles.length,
  linksChecked: totalLinks,
  imagesChecked: totalImages,
  cosmetics: cosmetics.cosmetics.length,
  wikiArticles: wikiFiles.length,
  kingdoms: kingdomFiles.length,
  errors: errors.length,
  warnings: warnings.length,
};

fs.mkdirSync(path.join(root, 'qa-artifacts'), { recursive: true });
const report = [
  '# Static QA Report',
  '',
  `- HTML pages: ${summary.htmlPages}`,
  `- Internal links checked: ${summary.linksChecked}`,
  `- Images checked: ${summary.imagesChecked}`,
  `- Cosmetics: ${summary.cosmetics}`,
  `- Wiki articles: ${summary.wikiArticles}`,
  `- Kingdoms: ${summary.kingdoms}`,
  `- Base path tested: ${summary.base}`,
  `- Errors: ${summary.errors}`,
  `- Warnings: ${summary.warnings}`,
  '',
  '## Errors',
  ...(errors.length ? errors.map((e) => `- ${e}`) : ['- None']),
  '',
  '## Warnings',
  ...(warnings.length ? warnings.map((w) => `- ${w}`) : ['- None']),
  '',
].join('\n');
fs.writeFileSync(path.join(root, 'qa-artifacts', 'static-qa-report.md'), report, 'utf8');

console.log(JSON.stringify(summary, null, 2));
if (errors.length) {
  console.error('\nErrors:\n' + errors.slice(0, 60).map((e) => ' - ' + e).join('\n') + (errors.length > 60 ? `\n ... and ${errors.length - 60} more` : ''));
  process.exit(1);
}
