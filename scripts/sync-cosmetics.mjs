// Normalise the research cosmetics dataset into the website's content model.
// Run after updating research/cosmetics.json: node scripts/sync-cosmetics.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const raw = JSON.parse(fs.readFileSync(path.join(root, 'research', 'cosmetics.json'), 'utf8'));
const publicDir = path.join(root, 'public');

const CATEGORY_ORDER = ['Wings', 'Hat', 'Backpack', 'Cloak', 'Elytra', 'Accessory', 'Pet'];
const CATEGORY_LABELS = {
  Wings: 'Wings',
  Hat: 'Hats & Headwear',
  Backpack: 'Backpacks',
  Cloak: 'Cloaks',
  Elytra: 'Elytras',
  Accessory: 'Accessories',
  Pet: 'Pets',
};
const SMALL_WORDS = new Set(['of', 'the', 'and', 'in', 'on', 'a', 'an', 'to', 'for', 'with', 'no', 'de', 'la']);

function titleCaseToken(token, isFirst) {
  if (!token) return token;
  const lower = token.toLowerCase();
  if (!isFirst && SMALL_WORDS.has(lower)) return lower;
  // Keep apostrophes and existing internal capitals, capitalise a leading lowercase letter.
  return token.replace(/^([a-z])/, (_, c) => c.toUpperCase());
}

function cleanName(rawName) {
  let name = rawName.replace(/[✦✧]/g, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  const hadUnderscore = rawName.includes('_');
  name = name
    .split(' ')
    .map((word, index) => (hadUnderscore || word === word.toLowerCase() ? titleCaseToken(word, index === 0) : word))
    .join(' ');
  if (/_1$/.test(rawName.trim())) name += ' (Variant II)';
  return name;
}

function collectionLabel(collection) {
  if (!collection) return 'Uncategorised';
  const cleaned = collection.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
  return cleaned
    .split(' ')
    .filter(Boolean)
    .map((word, i) => (i > 0 && SMALL_WORDS.has(word.toLowerCase()) ? word.toLowerCase() : titleCaseToken(word, i === 0)))
    .join(' ');
}

function normalisePreview(preview) {
  if (!preview) return null;
  const rel = preview.replace(/^public[\\/]/, '').replace(/\\/g, '/');
  return fs.existsSync(path.join(publicDir, rel)) ? `/${rel}` : null;
}

const usedNames = new Map();
const seenBase = new Set();
const records = [];

for (const item of raw.cosmetics) {
  let name = cleanName(item.name);
  // Disambiguate exact duplicates in a way that helps a reader tell them apart.
  if (raw.cosmetics.some((other) => other.slug !== item.slug && cleanName(other.name) === name.replace(/ \(Variant II\)$/, ''))) {
    if (name.endsWith('(Variant II)')) {
      // already disambiguated
    } else if (seenBase.has(name)) {
      name = `${name} (Variant II)`;
    } else {
      seenBase.add(name);
    }
  }
  if (usedNames.has(name)) {
    name = `${name} (${CATEGORY_LABELS[item.category] || item.category})`;
  }
  usedNames.set(name, (usedNames.get(name) || 0) + 1);

  const crateMatch = item.howToObtain?.match(/from the (.+? Crate)/);
  const obtainSummary =
    item.availability === 'crate-active' && crateMatch
      ? `Listed in the reward pool of the ${crateMatch[1]}.`
      : 'Obtain method is not documented in the server files.';

  const lore = Array.isArray(item.lore) ? item.lore : [];
  const loreParagraphs = lore
    .join('\n')
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean).join(' '))
    .filter(Boolean);

  records.push({
    slug: item.slug,
    name,
    rawName: item.name,
    category: item.category,
    categoryLabel: CATEGORY_LABELS[item.category] || item.category,
    description: item.description || null,
    lore,
    loreParagraphs,
    rarity: item.rarity || 'Unknown',
    rarityKnown: Boolean(item.rarity && item.rarity !== 'Unknown'),
    raritySource: item.raritySource || null,
    availability: item.availability,
    availabilityLabel: item.availability === 'crate-active' ? 'Crate-active' : 'Source undocumented',
    obtainSummary,
    obtain: Array.isArray(item.obtain) ? item.obtain : [],
    restrictions: item.restrictions || {},
    collection: item.collection || null,
    collectionLabel: collectionLabel(item.collection),
    nexoId: item.nexoId || null,
    model: item.model || null,
    preview: normalisePreview(item.preview),
    previewNote: item.previewNote || null,
    sourceFiles: item.sourceFiles || [],
    featured: item.availability === 'crate-active' || loreParagraphs.length > 0,
  });
}

records.sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  const cat = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
  if (cat !== 0) return cat;
  return a.name.localeCompare(b.name);
});

const categories = CATEGORY_ORDER.map((id) => ({
  id,
  label: CATEGORY_LABELS[id],
  count: records.filter((r) => r.category === id).length,
})).filter((c) => c.count > 0);

const output = {
  generated: raw.meta?.generated || '2026-12-23',
  total: records.length,
  categories,
  availabilityOptions: [
    { id: 'crate-active', label: 'Crate-active', count: records.filter((r) => r.availability === 'crate-active').length },
    { id: 'configured-unreferenced', label: 'Source undocumented', count: records.filter((r) => r.availability !== 'crate-active').length },
  ],
  rarityOptions: [
    { id: 'legendary', label: 'Legendary', count: records.filter((r) => r.rarity === 'Legendary').length },
    { id: 'common', label: 'Common', count: records.filter((r) => r.rarity === 'Common').length },
    { id: 'unknown', label: 'Unknown', count: records.filter((r) => !r.rarityKnown).length },
  ],
  notes: raw.gaps || [],
  cosmetics: records,
};

const target = path.join(root, 'src', 'content', 'cosmetics.json');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(`Wrote ${records.length} cosmetics to ${path.relative(root, target)}`);
console.log('categories:', categories.map((c) => `${c.label} ${c.count}`).join(', '));
console.log('previews:', records.filter((r) => r.preview).length, 'missing:', records.filter((r) => !r.preview).map((r) => r.slug).join(', ') || 'none');
