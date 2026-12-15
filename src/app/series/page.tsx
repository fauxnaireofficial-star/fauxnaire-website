import type { Metadata } from "next";
import { getCases } from "@/lib/cases";
import { SERIES_LIST } from "@/lib/site";
import { CaseCard } from "@/components/CaseCard";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Series & Playlists",
  description:
    "Explore Fauxnaire documentary series: Fake Fortunes, Fallen Giants, Crypto Graveyard, and Bank Runs & Collapses.",
};

export default async function SeriesPage() {
  const cases = await getCases();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 border-b border-[#D4AF37]/25 pb-6">
        <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
          Curated Playlists
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
          Documentary Series
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A8A297]">
          Four core investigative tracks covering valuation fraud, fallen corporate titans, digital asset collapses, and bank runs.
        </p>
      </div>

      <div className="space-y-14">
        {SERIES_LIST.map((series) => {
          const seriesCases = cases.filter((c) => c.seriesSlug === series.slug);
          return (
            <section
              key={series.slug}
              id={series.slug}
              className="scroll-mt-24 rounded-lg border border-[#D4AF37]/25 bg-[#0F0F0F] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-dossier text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                    {series.code} &bull; {series.accent}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#F4F1EA] mt-1">
                    {series.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#A8A297] max-w-2xl">
                    {series.description}
                  </p>
                </div>
                <span className="font-mono-dossier text-xs uppercase text-[#8A8478]">
                  {seriesCases.length}{" "}
                  {seriesCases.length === 1 ? "Case File" : "Case Files"}
                </span>
              </div>

              {seriesCases.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {seriesCases.map((item) => (
                    <CaseCard key={item.videoId} item={item} />
                  ))}
                </div>
              ) : (
                <p className="font-mono-dossier text-xs uppercase text-[#8A8478]">
                  New investigations in this series are in production.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
