import type { Metadata } from "next";
import Link from "next/link";
import {
  Play,
  Youtube,
  Instagram,
  Facebook,
  AtSign,
  Twitter,
  MessageSquare,
  Mail,
  ArrowUpRight,
  FolderOpen,
  Newspaper,
  Layers,
  Info,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { getCases } from "@/lib/cases";

export const metadata: Metadata = {
  title: "Links",
  description:
    "All official Fauxnaire links in one place — YouTube, Instagram, Facebook, Threads, X, Reddit, case files, and news.",
};

const SOCIAL_ICONS: Record<string, typeof Play> = {
  YouTube: Youtube,
  Instagram: Instagram,
  Facebook: Facebook,
  Threads: AtSign,
  X: Twitter,
  Reddit: MessageSquare,
};

const SOCIAL_NOTES: Record<string, string> = {
  YouTube: "Weekly documentaries",
  Instagram: "Reels & case clips",
  Facebook: "Full videos & reels",
  Threads: "Clips & quick updates",
  X: "Clips & breaking case news",
  Reddit: "Case discussions & next-topic votes",
};

export default async function LinksPage() {
  const cases = await getCases();
  const latest = cases[0];

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="text-center">
        <p className="font-mono-dossier text-xs tracking-[0.24em] uppercase text-[#D4AF37]">
          Official Links
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
          Fauxnaire
        </h1>
        <p className="mt-3 font-mono-dossier text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#A8A297]">
          {SITE.tagline}
        </p>
        <p className="mt-2 text-sm text-[#A8A297]">
          Every official Fauxnaire link — one page, no clutter.
        </p>
      </div>

      {/* Latest case file */}
      {latest && (
        <a
          href={`https://www.youtube.com/watch?v=${latest.videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 block overflow-hidden rounded-lg border border-[#D4AF37]/40 bg-[#121212] transition hover:border-[#D4AF37]"
        >
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={latest.thumbnail}
              alt={latest.title}
              className="aspect-video w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/35 transition group-hover:bg-black/20">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-lg">
                <Play className="h-6 w-6 fill-current" />
              </span>
            </span>
            <span className="stamp-badge absolute left-3 top-3 text-[10px]">
              {latest.statusStamp}
            </span>
          </div>
          <div className="p-4">
            <p className="font-mono-dossier text-[11px] tracking-[0.2em] uppercase text-[#D4AF37]">
              Latest Case File · {latest.caseNumber}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold uppercase leading-snug text-[#F4F1EA]">
              {latest.title}
            </h2>
            <p className="mt-1 text-sm text-[#A8A297]">{latest.hook}</p>
          </div>
        </a>
      )}

      {/* Subscribe */}
      <a
        href={SITE.youtube.subscribeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3.5 font-display text-sm font-semibold tracking-[0.16em] uppercase text-white transition hover:bg-[#B91C1C]"
      >
        <Youtube className="h-5 w-5" />
        Subscribe on YouTube
      </a>

      {/* Social links */}
      <h2 className="mt-10 font-mono-dossier text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
        Follow Fauxnaire
      </h2>
      <div className="mt-3 space-y-3">
        {SITE.socialList.map((item) => {
          const Icon = SOCIAL_ICONS[item.name] ?? AtSign;
          return (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-5 py-4 transition hover:border-[#D4AF37] hover:bg-[#181818]"
            >
              <Icon
                className={`h-6 w-6 shrink-0 ${
                  item.name === "YouTube" ? "text-[#DC2626]" : "text-[#D4AF37]"
                }`}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-base font-bold uppercase tracking-wide text-[#F4F1EA]">
                  {item.name}
                </span>
                <span className="block truncate font-mono-dossier text-xs text-[#A8A297]">
                  {item.handle} · {SOCIAL_NOTES[item.name]}
                </span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8A297] transition group-hover:text-[#D4AF37]" />
            </a>
          );
        })}
      </div>

      {/* Website sections */}
      <h2 className="mt-10 font-mono-dossier text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
        On This Website
      </h2>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Link
          href="/cases"
          className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-4 py-3.5 transition hover:border-[#D4AF37]"
        >
          <FolderOpen className="h-5 w-5 text-[#D4AF37]" />
          <span className="font-display text-sm font-bold uppercase tracking-wide text-[#F4F1EA]">
            Case Files
          </span>
        </Link>
        <Link
          href="/news"
          className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-4 py-3.5 transition hover:border-[#D4AF37]"
        >
          <Newspaper className="h-5 w-5 text-[#D4AF37]" />
          <span className="font-display text-sm font-bold uppercase tracking-wide text-[#F4F1EA]">
            News
          </span>
        </Link>
        <Link
          href="/series"
          className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-4 py-3.5 transition hover:border-[#D4AF37]"
        >
          <Layers className="h-5 w-5 text-[#D4AF37]" />
          <span className="font-display text-sm font-bold uppercase tracking-wide text-[#F4F1EA]">
            Series
          </span>
        </Link>
        <Link
          href="/about"
          className="flex items-center gap-3 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-4 py-3.5 transition hover:border-[#D4AF37]"
        >
          <Info className="h-5 w-5 text-[#D4AF37]" />
          <span className="font-display text-sm font-bold uppercase tracking-wide text-[#F4F1EA]">
            About
          </span>
        </Link>
      </div>

      {/* Email */}
      <a
        href={`mailto:${SITE.email}`}
        className="group mt-3 flex items-center gap-4 rounded-lg border border-[#D4AF37]/25 bg-[#121212] px-5 py-4 transition hover:border-[#D4AF37]"
      >
        <Mail className="h-6 w-6 shrink-0 text-[#D4AF37]" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-bold uppercase tracking-wide text-[#F4F1EA]">
            Business &amp; Press
          </span>
          <span className="block truncate font-mono-dossier text-xs text-[#A8A297]">
            {SITE.email}
          </span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8A297] transition group-hover:text-[#D4AF37]" />
      </a>

      <p className="mt-10 text-center font-mono-dossier text-[11px] tracking-[0.18em] uppercase text-[#7F7A70]">
        {SITE.subline}
      </p>
    </div>
  );
}
