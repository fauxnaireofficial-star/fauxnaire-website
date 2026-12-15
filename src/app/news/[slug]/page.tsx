import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ExternalLink, Play } from "lucide-react";
import { getAllNews, getNewsBySlug } from "@/lib/news";
import { SITE } from "@/lib/site";

export async function generateStaticParams() {
  return getAllNews().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Link
        href="/news"
        className="inline-flex items-center gap-2 font-mono-dossier text-xs uppercase text-[#D4AF37] hover:underline mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to News Portal
      </Link>

      <header className="space-y-4 border-b border-[#D4AF37]/25 pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded border border-[#D4AF37]/45 bg-[#121212] px-2.5 py-1 font-mono-dossier text-[11px] uppercase text-[#D4AF37]">
            {article.category}
          </span>
          {article.amount && (
            <span className="stamp-badge text-[11px] font-bold">
              {article.amount}
            </span>
          )}
          <span className="font-mono-dossier text-xs text-[#8A8478]">
            {article.publishedAt} &bull; {article.readTime}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-[#F4F1EA]">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#C9C3B8]">
          {article.summary}
        </p>
      </header>

      {/* MDX Body */}
      <div className="mt-8 space-y-5 text-[#DDD7CC] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:uppercase [&_h2]:tracking-wide [&_h2]:text-[#D4AF37] [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:text-base [&_p]:leading-7 [&_strong]:text-[#F4F1EA]">
        <MDXRemote source={article.content} />
      </div>

      {/* Sources Box */}
      {article.sources.length > 0 && (
        <section className="mt-10 rounded-lg border border-[#D4AF37]/30 bg-[#121212] p-6">
          <h2 className="font-display text-lg font-bold uppercase tracking-wider text-[#D4AF37] mb-4">
            Sources &amp; Official Records
          </h2>
          <ul className="space-y-2.5">
            {article.sources.map((src) => (
              <li key={src.label}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#E5E0D5] hover:text-[#D4AF37] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Watch the full case block */}
      {article.relatedCaseSlug && (
        <section className="mt-8 rounded-lg border border-[#DC2626]/40 bg-gradient-to-r from-[#1A0D0D] to-[#121212] p-6 sm:p-7">
          <p className="font-mono-dossier text-xs uppercase tracking-widest text-[#EF4444]">
            Watch the Full Case Documentary
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#F4F1EA]">
            {article.relatedCaseTitle || "Open Related Case File"}
          </h3>
          <Link
            href={`/cases/${article.relatedCaseSlug}`}
            className="mt-4 inline-flex items-center gap-2 rounded bg-[#DC2626] px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#B91C1C]"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch Documentary Case File
          </Link>
        </section>
      )}

      {/* Editorial / Legal Disclaimer */}
      <footer className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#8A8478]">
        {SITE.disclaimer}
      </footer>
    </article>
  );
}
