import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href || 'https://blackarchive.fun/').replace(/\/+$/, '');
  const base = import.meta.env.BASE_URL || '/';
  const sitemap = `${origin}${base.startsWith('/') ? base : `/${base}`}sitemap-index.xml`;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
