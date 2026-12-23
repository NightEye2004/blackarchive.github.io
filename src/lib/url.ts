const BASE = import.meta.env.BASE_URL || '/';

/**
 * Build a root-relative URL that respects Astro's configured base path.
 * Handles both hash links and external URLs without modification.
 */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = BASE.endsWith('/') ? BASE : `${BASE}/`;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function absoluteUrl(path = '/'): string {
  const base = url(path);
  const origin = import.meta.env.SITE || 'https://blackarchive.fun';
  return new URL(base, origin).href;
}

export function isCurrent(current: string, target: string): boolean {
  const a = current.replace(/\/+$/, '') || '/';
  const b = target.replace(/\/+$/, '') || '/';
  if (b === '/') return a === '/';
  return a === b || a.startsWith(`${b}/`);
}
