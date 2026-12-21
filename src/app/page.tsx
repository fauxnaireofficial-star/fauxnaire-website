import Link from "next/link";
import { Play, ArrowRight, Film, Newspaper, ShieldAlert, Zap } from "lucide-react";
import { getCases } from "@/lib/cases";
import { getAllNews } from "@/lib/news";
import { SERIES_LIST, SITE } from "@/lib/site";
import { CaseCard } from "@/components/CaseCard";
import { CaseThumbnail } from "@/components/CaseThumbnail";
import { BigQuestionPoll } from "@/components/BigQuestionPoll";

export const revalidate = 900;

export default async function HomePage() {
  const [cases, news] = await Promise.all([getCases(), Promise.resolve(getAllNews())]);
  const heroCase = cases[0];
  const latestNews = news.slice(0, 3);
  const shortsCase = cases.find((c) => c.shorts && c.shorts.length > 0);
  const latestShorts = shortsCase?.shorts ?? [];

  return (
    <div className="pb-16">
      {/* 1. HERO: Latest Case */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/25 bg-[#070707]">
        <div className="absolute inset-0 opacity-25">
          <CaseThumbnail
            src={heroCase.thumbnail}
            alt={heroCase.title}
            caseNumber={heroCase.caseNumber}
            seriesName={heroCase.seriesName}
            className="blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-[#0A0A0A]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded border border-[#D4AF37]/50 bg-[#0A0A0A]/90 px-3 py-1 font-mono-dossier text-xs font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
                  {heroCase.caseNumber} &bull; LATEST INVESTIGATION
                </span>
                <span className="stamp-badge text-xs font-bold">
                  {heroCase.statusStamp}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight text-[#F4F1EA] uppercase">
                {heroCase.title}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#C9C3B8]">
                {heroCase.hook}
              </p>

              <div className="border-l-2 border-[#D4AF37] pl-4">
                <p className="font-display text-xs sm:text-sm tracking-[0.18em] text-[#D4AF37] uppercase">
                  {SITE.tagline}
                </p>
                <p className="text-xs text-[#9A9488] mt-0.5">{SITE.subline}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/cases/${heroCase.slug}`}
                  className="inline-flex items-center gap-2.5 rounded bg-[#DC2626] px-6 py-3.5 font-display text-sm font-semibold tracking-[0.14em] uppercase text-white shadow-lg transition hover:bg-[#B91C1C]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Watch the Case
                </Link>
                <a
                  href={`https://www.youtube.com/watch?v=${SITE.youtube.trailerId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-[#D4AF37]/45 bg-[#121212]/90 px-5 py-3.5 font-display text-sm font-medium tracking-[0.12em] uppercase text-[#F4F1EA] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <Film className="h-4 w-4 text-[#D4AF37]" />
                  Channel Trailer (30s)
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href={`/cases/${heroCase.slug}`}
                className="group relative block aspect-video overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-black shadow-2xl"
              >
                <CaseThumbnail
                  src={heroCase.thumbnail}
                  alt={heroCase.title}
                  caseNumber={heroCase.caseNumber}
                  seriesName={heroCase.seriesName}
                  className="transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DC2626]/95 text-white shadow-2xl transition group-hover:scale-110">
                    <Play className="h-7 w-7 fill-current ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono-dossier text-[11px] uppercase text-[#D4AF37]">
                  <span>{heroCase.seriesName}</span>
                  <span>{heroCase.amount}</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LATEST CASES (Auto-pulled from YouTube RSS + Seeded) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
              Documentary Archive
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-[#F4F1EA] mt-1">
              Latest Cases
            </h2>
          </div>
          <Link
            href="/cases"
            className="inline-flex items-center gap-1.5 font-mono-dossier text-xs tracking-[0.14em] uppercase text-[#D4AF37] hover:underline"
          >
            All Case Files <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.slice(0, 6).map((item) => (
            <CaseCard key={item.videoId} item={item} />
          ))}
        </div>
      </section>


      {/* 2b. LATEST SHORTS */}
      {latestShorts.length > 0 && shortsCase && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
                60-Second Case Files
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-[#F4F1EA] mt-1">
                Latest Shorts
              </h2>
            </div>
            <Link
              href={`/cases/${shortsCase.slug}`}
              className="inline-flex items-center gap-1.5 font-mono-dossier text-xs tracking-[0.14em] uppercase text-[#D4AF37] hover:underline"
            >
              {shortsCase.caseNumber} Full Case <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {latestShorts.map((short) => (
              <a
                key={short.videoId}
                href={`https://www.youtube.com/shorts/${short.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-lg border border-[#D4AF37]/25 bg-[#121212] transition hover:border-[#D4AF37]"
              >
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${short.videoId}/hqdefault.jpg`}
                    alt={short.title}
                    className="aspect-[9/16] w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/15">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#DC2626]/95 text-white shadow-lg transition group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </span>
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded bg-black/80 px-2 py-1 font-mono-dossier text-[10px] uppercase text-[#D4AF37]">
                    <Zap className="h-3 w-3" /> Short
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono-dossier text-[10px] uppercase text-[#D4AF37]">
                    {shortsCase.caseNumber} · {shortsCase.shortTitle}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                    {short.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-rule my-14" />
      </div>

      {/* 3. CASE UPDATES (NEWS PORTAL) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
              Business-Crime Wire
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-[#F4F1EA] mt-1">
              Case Updates
            </h2>
          </div>
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 font-mono-dossier text-xs tracking-[0.14em] uppercase text-[#D4AF37] hover:underline"
          >
            Open News Portal <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestNews.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col rounded-lg border border-[#D4AF37]/20 bg-[#121212] p-6 transition hover:border-[#D4AF37]/55"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-dossier text-[11px] uppercase text-[#D4AF37]">
                  <Newspaper className="h-3.5 w-3.5" />
                  {article.category}
                </span>
                <span className="font-mono-dossier text-[11px] text-[#8A8478]">
                  {article.publishedAt}
                </span>
              </div>

              <Link href={`/news/${article.slug}`}>
                <h3 className="font-display text-xl font-bold leading-snug text-[#F4F1EA] hover:text-[#D4AF37] transition-colors">
                  {article.title}
                </h3>
              </Link>

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#A8A297]">
                {article.summary}
              </p>

              <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/5 mt-5">
                <span className="font-mono-dossier text-[11px] text-[#8A8478]">
                  {article.readTime}
                </span>
                <Link
                  href={`/news/${article.slug}`}
                  className="font-mono-dossier text-xs uppercase text-[#D4AF37] hover:underline"
                >
                  Read Dispatch &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-rule my-14" />
      </div>

      {/* 4. SERIES ROW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
              Playlists &amp; Dossiers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wide uppercase text-[#F4F1EA] mt-1">
              Investigative Series
            </h2>
          </div>
          <Link
            href="/series"
            className="inline-flex items-center gap-1.5 font-mono-dossier text-xs tracking-[0.14em] uppercase text-[#D4AF37] hover:underline"
          >
            View All Series <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERIES_LIST.map((series) => (
            <Link
              key={series.slug}
              href={`/series#${series.slug}`}
              className="group rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-5 transition hover:border-[#D4AF37]"
            >
              <div className="flex items-center justify-between font-mono-dossier text-[11px] uppercase text-[#D4AF37]">
                <span>{series.code}</span>
                <span className="text-[#8A8478]">{series.accent}</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
                {series.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A8A297]">
                {series.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. THE BIG QUESTION */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <BigQuestionPoll
          caseSlug={heroCase.slug}
          caseNumber={heroCase.caseNumber}
          poll={heroCase.poll}
        />
      </section>

      {/* 6. SUBSCRIBE / FOLLOW BLOCK */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#D4AF37]/35 bg-gradient-to-r from-[#14110B] via-[#121212] to-[#140B0B] p-8 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 font-mono-dossier text-xs uppercase text-[#D4AF37]">
                <ShieldAlert className="h-4 w-4" />
                <span>New Documentary Every Week</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F4F1EA]">
                Follow Fauxnaire Across Every Platform
              </h2>
              <p className="text-sm sm:text-base text-[#B6B0A4]">
                Subscribe on YouTube for full-length business-crime documentaries, and follow daily case updates across Instagram, Facebook, Threads, X, and Reddit.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SITE.youtube.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded bg-[#DC2626] px-5 py-3 font-display text-sm font-semibold tracking-[0.14em] uppercase text-white transition hover:bg-[#B91C1C]"
              >
                Subscribe on YouTube
              </a>
              {SITE.socialList
                .filter((s) => s.name !== "YouTube")
                .map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#D4AF37]/40 px-4 py-3 font-mono-dossier text-xs uppercase text-[#F4F1EA] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
                  >
                    {item.name}
                  </a>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
