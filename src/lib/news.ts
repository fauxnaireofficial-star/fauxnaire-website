import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { NewsCategory } from "./site";

const NEWS_DIR = path.join(process.cwd(), "content", "news");

export interface NewsSource {
  label: string;
  url: string;
}

export interface NewsArticleMeta {
  slug: string;
  title: string;
  summary: string;
  category: NewsCategory;
  publishedAt: string;
  amount: string;
  relatedCaseSlug: string;
  relatedCaseTitle: string;
  sources: NewsSource[];
  readTime: string;
}

export interface NewsArticle extends NewsArticleMeta {
  content: string;
}

export function getAllNews(): NewsArticleMeta[] {
  if (!fs.existsSync(NEWS_DIR)) return [];

  const files = fs
    .readdirSync(NEWS_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const articles = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(NEWS_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const words = content.trim().split(/\s+/).length;
    const readTime = `${Math.max(2, Math.ceil(words / 200))} min read`;

    return {
      slug,
      title: String(data.title || slug),
      summary: String(data.summary || ""),
      category: (data.category as NewsCategory) || "Case Updates",
      publishedAt: String(data.publishedAt || "2026-12-15"),
      amount: String(data.amount || ""),
      relatedCaseSlug: String(data.relatedCaseSlug || ""),
      relatedCaseTitle: String(data.relatedCaseTitle || ""),
      sources: Array.isArray(data.sources) ? data.sources : [],
      readTime,
    };
  });

  return articles.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getNewsBySlug(slug: string): NewsArticle | null {
  const mdxPath = path.join(NEWS_DIR, `${slug}.mdx`);
  const mdPath = path.join(NEWS_DIR, `${slug}.md`);
  const target = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!target) return null;

  const raw = fs.readFileSync(target, "utf-8");
  const { data, content } = matter(raw);
  const words = content.trim().split(/\s+/).length;

  return {
    slug,
    title: String(data.title || slug),
    summary: String(data.summary || ""),
    category: (data.category as NewsCategory) || "Case Updates",
    publishedAt: String(data.publishedAt || "2026-12-15"),
    amount: String(data.amount || ""),
    relatedCaseSlug: String(data.relatedCaseSlug || ""),
    relatedCaseTitle: String(data.relatedCaseTitle || ""),
    sources: Array.isArray(data.sources) ? data.sources : [],
    readTime: `${Math.max(2, Math.ceil(words / 200))} min read`,
    content,
  };
}
