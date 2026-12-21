import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, Clock, ArrowLeft, Play, Zap } from "lucide-react";
import { getCaseBySlug, getCases, SEEDED_CASES } from "@/lib/cases";
import { getAllNews } from "@/lib/news";
import { SITE } from "@/lib/site";
import { BigQuestionPoll } from "@/components/BigQuestionPoll";
import { CaseCard } from "@/components/CaseCard";

export const revalidate = 900;

export async function generateStaticParams() {
  return SEEDED_CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCaseBySlug(slug);
  if (!item) return { title: "Case Not Found" };

  return {
    title: `${item.caseNumber}: ${item.shortTitle} — ${item.title}`,
    description: item.hook,
    openGraph: {
      title: item.title,
      description: item.hook,
      type: "video.other",
      images: [{ url: item.thumbnail, width: 480, height: 360, alt: item.title }],
    },
  };
}

export default async function CaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [item, allCases, allNews] = await Promise.all([
    getCaseBySlug(slug),
    getCases(),
    Promise.resolve(getAllNews()),
  ]);

  if (!item) notFound();

  const relatedCases = allCases.filter((c) => c.slug !== item.slug).slice(0, 2);
  const relatedNews = allNews
    .filter((n) => n.relatedCaseSlug === item.slug)
    .slice(0, 2);

  const videoJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: item.title,
    description: item.summary,
    thumbnailUrl: [item.thumbnail],
    uploadDate: item.publishedAt,
    embedUrl: `https://www.youtube.com/embed/${item.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${item.videoId}`,
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />

      <Link
        href="/cases"
        className="inline-flex items-center gap-2 font-mono-dossier text-xs uppercase text-[#D4AF37] hover:underline mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to All Cases
      </Link>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded border border-[#D4AF37]/50 bg-[#121212] px-3 py-1 font-mono-dossier text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">
            {item.caseNumber}
          </span>
          <span
            className={
              item.statusTone === "red"
                ? "stamp-badge text-xs font-bold"
                : "stamp-badge-gold text-xs font-bold"
            }
          >
            {item.statusStamp}
          </span>
          <span className="font-mono-dossier text-xs uppercase text-[#9A9488]">
            {item.seriesName} &bull; {item.amount}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight uppercase text-[#F4F1EA]">
          {item.title}
        </h1>
        <p className="text-base sm:text-lg text-[#C7C1B5] max-w-3xl">
          {item.hook}
        </p>
      </div>

      {/* Embedded YouTube Player */}
      <div className="mt-8 overflow-hidden rounded-lg border border-[#D4AF37]/35 bg-black shadow-2xl">
        <div className="relative aspect-video w-full">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.videoId}?rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>

      {/* Summary + Chapters + Sources */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-lg border border-[#D4AF37]/20 bg-[#121212] p-6">
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37]">
              Case Summary
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D6D1C7]">
              {item.summary}
            </p>
          </div>

          {item.statusNote && (
            <div className="rounded-lg border border-[#D4AF37]/35 bg-[#121212] p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37]">
                Latest Case Status
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D6D1C7]">
                {item.statusNote}
              </p>
              {item.discussUrl && (
                <a
                  href={item.discussUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded border border-[#D4AF37]/50 px-4 py-2 font-mono-dossier text-xs uppercase text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition"
                >
                  Discuss this case
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {item.chapters.length > 0 && (
            <div className="rounded-lg border border-[#D4AF37]/20 bg-[#121212] p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37] mb-4">
                Documentary Chapters
              </h2>
              <ul className="divide-y divide-white/10">
                {item.chapters.map((ch) => (
                  <li
                    key={ch.time}
                    className="flex items-center gap-4 py-3 text-sm"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono-dossier text-xs text-[#D4AF37] shrink-0">
                      <Clock className="h-3.5 w-3.5" />
                      {ch.time}
                    </span>
                    <span className="text-[#E5E0D5]">{ch.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6">
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37] mb-4">
              Verified Sources &amp; Records
            </h2>
            <ul className="space-y-3">
              {item.sources.map((src) => (
                <li key={src.label}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-3 rounded border border-white/10 bg-[#0A0A0A] p-3 text-sm text-[#E5E0D5] transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {item.shorts && item.shorts.length > 0 && (
            <div className="rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37] mb-4">
                Case Shorts
              </h2>
              <div className="space-y-3">
                {item.shorts.map((short) => (
                  <a
                    key={short.videoId}
                    href={`https://www.youtube.com/shorts/${short.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded border border-white/10 bg-[#0A0A0A] p-3 transition hover:border-[#D4AF37]/50"
                  >
                    <span className="relative shrink-0 overflow-hidden rounded">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://i.ytimg.com/vi/${short.videoId}/hqdefault.jpg`}
                        alt={short.title}
                        className="h-20 w-12 object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                        <Play className="h-4 w-4 fill-current text-white" />
                      </span>
                    </span>
                    <span className="min-w-0">
                      <span className="inline-flex items-center gap-1 font-mono-dossier text-[10px] uppercase text-[#D4AF37]">
                        <Zap className="h-3 w-3" /> YouTube Short
                      </span>
                      <span className="mt-0.5 block text-sm font-medium leading-snug text-[#E5E0D5] group-hover:text-[#D4AF37] transition-colors">
                        {short.title}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {relatedNews.length > 0 && (
            <div className="rounded-lg border border-[#D4AF37]/20 bg-[#121212] p-6">
              <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#D4AF37] mb-4">
                Related Case Updates
              </h2>
              <div className="space-y-3">
                {relatedNews.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/news/${n.slug}`}
                    className="block rounded border border-white/10 bg-[#0A0A0A] p-3.5 transition hover:border-[#D4AF37]/50"
                  >
                    <span className="font-mono-dossier text-[10px] uppercase text-[#D4AF37]">
                      {n.category} &bull; {n.publishedAt}
                    </span>
                    <p className="mt-1 font-display text-base font-bold text-[#F4F1EA]">
                      {n.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Big Question Poll */}
      <div className="mt-10">
        <BigQuestionPoll
          caseSlug={item.slug}
          caseNumber={item.caseNumber}
          poll={item.poll}
        />
      </div>

      {/* Related Cases */}
      {relatedCases.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F4F1EA] mb-6">
            Related Case Files
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedCases.map((rel) => (
              <CaseCard key={rel.videoId} item={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
