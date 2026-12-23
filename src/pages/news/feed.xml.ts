import type { APIRoute } from 'astro';
import announcements from '@/content/site/announcements.json';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site: astroSite }) => {
  const origin = (astroSite?.href || 'https://blackarchive.fun/').replace(/\/+$/, '');
  const base = import.meta.env.BASE_URL || '/';
  const newsUrl = `${origin}${base.replace(/\/+$/, '')}/news/`;
  const sorted = [...announcements].sort((a, b) => b.date.localeCompare(a.date));

  const items = sorted
    .map((item) => {
      const link = item.sourceUrl || newsUrl;
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">blackarchive-${escapeXml(item.id)}</guid>
      <pubDate>${new Date(`${item.date}T12:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.summary)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>The BlackArchive Chronicle</title>
    <link>${escapeXml(newsUrl)}</link>
    <description>Verified announcements, changelogs, events, and milestones from BlackArchive.</description>
    <language>en</language>
    <lastBuildDate>${new Date(`${sorted[0]?.date || '2026-12-23'}T12:00:00Z`).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
