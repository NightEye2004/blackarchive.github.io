import catalogueData from '@/content/cosmetics.json';

export type Cosmetic = {
  slug: string;
  name: string;
  rawName: string;
  category: string;
  categoryLabel: string;
  description: string | null;
  lore: string[];
  loreParagraphs: string[];
  rarity: string;
  rarityKnown: boolean;
  raritySource: string | null;
  availability: string;
  availabilityLabel: string;
  obtainSummary: string;
  obtain: {
    crate?: string;
    reward?: string;
    rarity?: string;
    weight?: number;
    crateFile?: string;
  }[];
  restrictions: {
    permission?: string | null;
    slot?: string | null;
    mechanics?: string[];
    effects?: string[];
    attributeModifiers?: boolean;
    mountable?: boolean;
    mythicMob?: string;
  };
  collection: string | null;
  collectionLabel: string;
  nexoId: string | null;
  model: string | null;
  preview: string | null;
  previewNote: string | null;
  sourceFiles: string[];
  featured: boolean;
};

export type CosmeticCategory = { id: string; label: string; count: number };

export const cosmeticsCatalogue = catalogueData as unknown as {
  generated: string;
  total: number;
  categories: CosmeticCategory[];
  availabilityOptions: { id: string; label: string; count: number }[];
  rarityOptions: { id: string; label: string; count: number }[];
  notes: string[];
  cosmetics: Cosmetic[];
};

export const cosmetics: Cosmetic[] = cosmeticsCatalogue.cosmetics;
export const cosmeticCategories = cosmeticsCatalogue.categories;

export function getCosmetic(slug: string): Cosmetic | undefined {
  return cosmetics.find((item) => item.slug === slug);
}

export function relatedCosmetics(current: Cosmetic, limit = 4): Cosmetic[] {
  const sameCategory = cosmetics.filter((item) => item.category === current.category && item.slug !== current.slug);
  const score = (item: Cosmetic) => {
    let value = 0;
    if (item.collection && item.collection === current.collection) value += 4;
    if (item.featured) value += 2;
    if (item.preview) value += 1;
    return value;
  };
  return [...sameCategory].sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name)).slice(0, limit);
}

export function cosmeticCounts() {
  const withPreview = cosmetics.filter((item) => item.preview).length;
  const crateActive = cosmetics.filter((item) => item.availability === 'crate-active').length;
  const withLore = cosmetics.filter((item) => item.loreParagraphs.length > 0).length;
  return { withPreview, crateActive, withLore, undocumented: cosmetics.length - crateActive };
}
