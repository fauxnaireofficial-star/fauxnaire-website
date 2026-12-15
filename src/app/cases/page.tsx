import type { Metadata } from "next";
import { getCases } from "@/lib/cases";
import { CaseCard } from "@/components/CaseCard";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Cases — Documentary Archive",
  description:
    "Browse all Fauxnaire business-crime documentary case files, covering corporate fraud, collapsed crypto exchanges, and high-profile federal indictments.",
};

export default async function CasesPage() {
  const cases = await getCases();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#D4AF37]/25 pb-6">
        <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
          Fauxnaire Archive &bull; Auto-Synced with YouTube
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
          All Case Files
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A8A297]">
          Full-length investigative documentaries examining billion-dollar collapses, federal fraud cases, and fallen empires.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((item) => (
          <CaseCard key={item.videoId} item={item} />
        ))}
      </div>
    </div>
  );
}
