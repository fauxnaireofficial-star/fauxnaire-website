"use client";

import Link from "next/link";
import { useState } from "react";
import { Newspaper } from "lucide-react";
import type { NewsArticleMeta } from "@/lib/news";
import { NEWS_CATEGORIES } from "@/lib/site";

export function NewsFilterClient({
  articles,
}: {
  articles: NewsArticleMeta[];
}) {
  const [selected, setSelected] = useState<string>("All");

  const filtered =
    selected === "All"
      ? articles
      : articles.filter((a) => a.category === selected);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {["All", ...NEWS_CATEGORIES].map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded border px-3.5 py-1.5 font-mono-dossier text-xs uppercase tracking-wider transition ${
                active
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A] font-bold"
                  : "border-[#D4AF37]/30 bg-[#121212] text-[#D6D1C7] hover:border-[#D4AF37]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#D4AF37]/20 bg-[#121212] p-10 text-center">
          <p className="font-mono-dossier text-sm uppercase text-[#D4AF37]">
            No dispatches filed under &ldquo;{selected}&rdquo; yet.
          </p>
          <p className="mt-2 text-sm text-[#A8A297]">
            New business-crime updates are added weekly as court filings and enforcement actions develop.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6 transition hover:border-[#D4AF37]/65"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-dossier text-[11px] uppercase text-[#D4AF37]">
                  <Newspaper className="h-3.5 w-3.5" />
                  {article.category}
                </span>
                {article.amount && (
                  <span className="stamp-badge text-[10px] font-bold">
                    {article.amount}
                  </span>
                )}
              </div>

              <Link href={`/news/${article.slug}`}>
                <h2 className="font-display text-xl font-bold leading-snug text-[#F4F1EA] hover:text-[#D4AF37] transition-colors">
                  {article.title}
                </h2>
              </Link>

              <p className="mt-3 text-sm leading-relaxed text-[#A8A297]">
                {article.summary}
              </p>

              <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10 mt-5">
                <span className="font-mono-dossier text-[11px] text-[#8A8478]">
                  {article.publishedAt} &bull; {article.readTime}
                </span>
                <Link
                  href={`/news/${article.slug}`}
                  className="font-mono-dossier text-xs uppercase text-[#D4AF37] hover:underline"
                >
                  Read &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
