import type { Metadata } from "next";
import { getAllNews } from "@/lib/news";
import { NewsFilterClient } from "@/components/NewsFilterClient";

export const metadata: Metadata = {
  title: "News Portal — Business-Crime Case Updates",
  description:
    "Business-crime news dispatches: fraud charges, crypto collapses, bank failures, court verdicts, and ongoing case updates.",
};

export default function NewsPage() {
  const articles = getAllNews();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-[#D4AF37]/25 pb-6">
        <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
          Fauxnaire News Portal
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
          Case Updates &amp; Dispatches
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A8A297]">
          Focused reporting on corporate fraud indictments, Ponzi collapses, bank failures, crypto scams, and federal court rulings.
        </p>
      </div>

      <NewsFilterClient articles={articles} />
    </div>
  );
}
