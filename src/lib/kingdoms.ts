import vlossaire from '@/content/kingdoms/vlossaire.json';
import sylpharis from '@/content/kingdoms/sylpharis.json';
import arcania from '@/content/kingdoms/arcania.json';
import frosthearth from '@/content/kingdoms/frosthearth.json';
import hushpierre from '@/content/kingdoms/hushpierre.json';
import alcnaria from '@/content/kingdoms/alcnaria.json';

export type KingdomProfile = {
  location: string;
  climate: string;
  capital: string;
  highlights: { name: string; description: string }[];
  culture: string;
  governance: string;
  strengths: string[];
  weaknesses: string[];
  currentFocus: string;
  values: string[];
};

export type Kingdom = {
  slug: string;
  name: string;
  shortName: string;
  house: string | null;
  status: 'current' | 'fallen' | 'ancient';
  statusLabel: string;
  act: string;
  order: number;
  realm: string;
  accent: string;
  accentSoft: string;
  accentDeep: string;
  summary: string;
  motto: string | null;
  mottoSource: string | null;
  overview: string[];
  pullQuote: string | null;
  profile: KingdomProfile | null;
  profileNote: string;
  history: { heading: string; paragraphs: string[] }[];
  culture: string[];
  figures: { name: string; role: string; description: string; portrayer?: string }[];
  locations: { name: string; description: string }[];
  heraldry: {
    symbol: string;
    crestImage: string | null;
    crestAlt: string | null;
    bannerImage: string | null;
    bannerAlt: string | null;
    cityImage?: string | null;
    cityAlt?: string | null;
    colors: string[];
    notes: string[];
  };
  recordNotes: string[];
  gaps: string[];
  sources: { label: string; url: string }[];
};

export const kingdoms: Kingdom[] = [
  vlossaire,
  sylpharis,
  arcania,
  frosthearth,
  hushpierre,
  alcnaria,
].sort((a, b) => a.order - b.order) as Kingdom[];

export const currentKingdoms = kingdoms.filter((k) => k.status === 'current');
export const archiveKingdoms = kingdoms.filter((k) => k.status !== 'current');

export function getKingdom(slug: string): Kingdom | undefined {
  return kingdoms.find((k) => k.slug === slug);
}

export function kingdomStyle(k: Pick<Kingdom, 'accent' | 'accentSoft' | 'accentDeep'>): string {
  return `--realm-accent: ${k.accent}; --realm-soft: ${k.accentSoft}; --realm-deep: ${k.accentDeep};`;
}
