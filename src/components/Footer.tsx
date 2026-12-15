import Link from "next/link";
import { FauxnaireLogo } from "./Logo";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#D4AF37]/25 bg-[#070707]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <FauxnaireLogo />
            <p className="text-sm leading-relaxed text-[#A8A297]">
              {SITE.tagline} {SITE.subline}
            </p>
            <p className="font-mono-dossier text-xs text-[#D4AF37]">
              Business &amp; Press:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="underline decoration-[#D4AF37]/50 hover:text-[#F4F1EA]"
              >
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm tracking-[0.16em] uppercase text-[#D4AF37]">
              Dossier Sections
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-[#C7C1B5]">
              <li>
                <Link href="/cases" className="hover:text-[#D4AF37]">
                  All Cases
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#D4AF37]">
                  News Portal
                </Link>
              </li>
              <li>
                <Link href="/series" className="hover:text-[#D4AF37]">
                  Series &amp; Playlists
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4AF37]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm tracking-[0.16em] uppercase text-[#D4AF37]">
              Follow the Channel
            </h3>
            <div className="flex flex-wrap gap-3 text-xs font-mono-dossier uppercase">
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#D4AF37]/30 px-3 py-1.5 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                YouTube
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#D4AF37]/30 px-3 py-1.5 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Instagram
              </a>
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded border border-[#D4AF37]/30 px-3 py-1.5 text-[#F4F1EA] hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="gold-rule my-8" />

        <div className="space-y-3 text-xs leading-relaxed text-[#7F7A70]">
          <p>{SITE.disclaimer}</p>
          <p className="font-mono-dossier text-[11px] text-[#969084]">
            &copy; {new Date().getFullYear()} FAUXNAIRE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
