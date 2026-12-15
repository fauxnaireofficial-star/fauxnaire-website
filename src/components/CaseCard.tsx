import Link from "next/link";
import { Play } from "lucide-react";
import type { CaseFile } from "@/lib/cases";
import { CaseThumbnail } from "./CaseThumbnail";

export function CaseCard({ item }: { item: CaseFile }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#121212] transition hover:border-[#D4AF37]/60">
      <Link href={`/cases/${item.slug}`} className="relative aspect-video overflow-hidden bg-black">
        <CaseThumbnail
          src={item.thumbnail}
          alt={item.title}
          caseNumber={item.caseNumber}
          seriesName={item.seriesName}
          className="transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/20 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded bg-[#0A0A0A]/90 border border-[#D4AF37]/50 px-2.5 py-0.5 font-mono-dossier text-[11px] font-semibold tracking-widest text-[#D4AF37] uppercase">
            {item.caseNumber}
          </span>
        </div>

        <div className="absolute right-3 top-3">
          <span
            className={
              item.statusTone === "red"
                ? "stamp-badge text-[10px] font-bold"
                : "stamp-badge-gold text-[10px] font-bold"
            }
          >
            {item.statusStamp}
          </span>
        </div>

        <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-lg transition group-hover:scale-110">
          <Play className="h-4 w-4 fill-current ml-0.5" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono-dossier text-[11px] uppercase text-[#9A9488]">
          <span>{item.seriesName}</span>
          <span className="text-[#D4AF37]">{item.amount}</span>
        </div>

        <Link href={`/cases/${item.slug}`}>
          <h3 className="font-display text-lg sm:text-xl font-bold leading-snug tracking-wide text-[#F4F1EA] group-hover:text-[#D4AF37] transition-colors">
            {item.title}
          </h3>
        </Link>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#A8A297]">
          {item.hook}
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/cases/${item.slug}`}
            className="inline-flex items-center gap-2 font-mono-dossier text-xs font-semibold tracking-[0.14em] uppercase text-[#D4AF37] hover:underline"
          >
            Open Case File &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
