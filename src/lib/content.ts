import { parseMarkdownFile, renderMarkdown, type TocItem } from '@/lib/markdown';

export type WikiCategory = {
  id: string;
  name: string;
  description: string;
};

export type WikiArticle = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  updated: string;
  order: number;
  featured: boolean;
  tags: string[];
  related: string[];
  readingMinutes: number;
  html: string;
  toc: TocItem[];
  plain: string;
  searchText: string;
};

const categoryData = (await import('@/content/site/wiki-categories.json')).default as WikiCategory[];
export const wikiCategories: WikiCategory[] = categoryData;

const rawArticles = import.meta.glob('/src/content/wiki/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 210));
}

function isoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value ?? '');
}

export const wikiArticles: WikiArticle[] = Object.entries(rawArticles)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '');
    const { data, content } = parseMarkdownFile(raw);
    const rendered = renderMarkdown(content);
    const category = String(data.category ?? 'reference');
    const article: WikiArticle = {
      slug,
      title: String(data.title ?? slug),
      category,
      summary: String(data.summary ?? ''),
      updated: isoDate(data.updated),
      order: Number(data.order ?? 999),
      featured: Boolean(data.featured ?? false),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      related: Array.isArray(data.related) ? data.related.map(String) : [],
      readingMinutes: estimateReadingMinutes(rendered.plain),
      html: rendered.html,
      toc: rendered.toc,
      plain: rendered.plain,
      searchText: '',
    };
    const categoryName = wikiCategories.find((c) => c.id === category)?.name ?? category;
    article.searchText = [article.title, categoryName, article.summary, article.tags.join(' '), rendered.plain]
      .join(' ')
      .toLowerCase();
    return article;
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export function getWikiArticle(slug: string): WikiArticle | undefined {
  return wikiArticles.find((article) => article.slug === slug);
}

export function getCategory(id: string): WikiCategory | undefined {
  return wikiCategories.find((category) => category.id === id);
}

export function articlesByCategory(id: string): WikiArticle[] {
  return wikiArticles.filter((article) => article.category === id);
}

export function wikiSearchIndex() {
  return wikiArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
    category: article.category,
    categoryName: getCategory(article.category)?.name ?? article.category,
    summary: article.summary,
    tags: article.tags,
    readingMinutes: article.readingMinutes,
    updated: article.updated,
    text: article.searchText,
  }));
}

export function formatDate(iso: string): string {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
