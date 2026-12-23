import matter from 'gray-matter';
import { marked } from 'marked';

export type TocItem = { id: string; text: string; depth: number };

export type ParsedMarkdown = {
  html: string;
  toc: TocItem[];
  plain: string;
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** Render our own trusted wiki markdown to HTML with stable heading IDs and a table of contents. */
export function renderMarkdown(markdown: string): ParsedMarkdown {
  const rawHtml = marked.parse(markdown, { async: false, gfm: true, breaks: false }) as string;
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const base = import.meta.env.BASE_URL || '/';

  // Markdown links are authored root-relative (e.g. /wiki/faq/). Prefix them with
  // Astro's base path so they keep working on GitHub Pages project sites.
  const withBase = (html: string) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}`);

  const withIds = rawHtml.replace(/<h([23])>(.*?)<\/h\1>/g, (_match, level: string, inner: string) => {
    const text = stripTags(inner);
    const baseId = slugify(text) || 'section';
    const count = used.get(baseId) || 0;
    used.set(baseId, count + 1);
    const id = count ? `${baseId}-${count + 1}` : baseId;
    toc.push({ id, text, depth: Number(level) });
    return `<h${level} id="${id}"><a class="heading-anchor" href="#${id}" aria-label="Link to ${text.replace(/"/g, '&quot;')}">${inner}</a></h${level}>`;
  });

  const withTables = withBase(withIds).replace(
    /<table>([\s\S]*?)<\/table>/g,
    '<div class="table-wrap" role="region" aria-label="Data table" tabindex="0"><table>$1</table></div>',
  );

  return { html: withTables, toc, plain: stripTags(rawHtml) };
}

export function parseMarkdownFile(raw: string): { data: Record<string, any>; content: string } {
  const parsed = matter(raw);
  return { data: parsed.data, content: parsed.content };
}
