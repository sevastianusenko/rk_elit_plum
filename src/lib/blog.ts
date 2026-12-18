// Articles (plan/blog, built into src/data/blog.json by scripts/build-blog.mjs).
// Each article answers one question and leads to one service page; service pages link back.
import data from "@/data/blog.json";

/** listFirst: the writer put the list before the paragraphs, so the list renders first. */
export type ArticleSection = { h2: string; paragraphs: string[]; list?: string[]; listFirst?: boolean };
export type Article = {
  slug: string;
  service: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  sections: ArticleSection[];
  faq: { q: string; a: string }[];
  projects: string[];
  updated: string;
};

export const articles = data.articles as Article[];
export const articleHref = (slug: string) => `/blog/${slug}`;
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articlesForService = (service: string) => articles.filter((a) => a.service === service);

/** Other articles: same service first, then the rest in list order. */
export function relatedArticles(a: Article, count = 3): Article[] {
  const others = articles.filter((o) => o.slug !== a.slug);
  return [...others.filter((o) => o.service === a.service), ...others.filter((o) => o.service !== a.service)].slice(0, count);
}

/** Reading time at about 230 words a minute, rounded up. */
export function readingMinutes(a: Article): number {
  const text = [a.excerpt, ...a.sections.flatMap((s) => [s.h2, ...s.paragraphs, ...(s.list ?? [])]), ...a.faq.flatMap((f) => [f.q, f.a])].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 230));
}
