import settings from '@/content/site/settings.json';

export type SiteSettings = typeof settings;

export const site = settings;

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Kingdoms', href: '/kingdoms/' },
  { label: 'Wiki', href: '/wiki/' },
  { label: 'Cosmetics', href: '/cosmetics/' },
  { label: 'Noble Titles', href: '/ranks/' },
  { label: 'Voting', href: '/voting/' },
  { label: 'Rules', href: '/rules/' },
] as const;
