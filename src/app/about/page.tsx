import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Fauxnaire",
  description:
    "Fauxnaire is the case-file home of business crime — independent documentaries and sourced case updates.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
        Editorial Dossier
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
        About Fauxnaire
      </h1>

      <div className="mt-6 rounded-lg border border-[#D4AF37]/30 bg-[#121212] p-6 sm:p-8 space-y-5 text-[#D6D1C7] leading-relaxed">
        <p className="font-display text-lg sm:text-xl tracking-wide text-[#D4AF37] uppercase">
          {SITE.tagline}
        </p>
        <p>
          <strong>Fauxnaire</strong> is an independent business-crime documentary channel and case-file portal built for viewers across the United States, United Kingdom, Canada, and Australia. Every week, we examine how billion-dollar companies, celebrated founders, and financial institutions unravel.
        </p>
        <p>
          Every documentary on the channel is filed as a <strong>Case</strong>, and every ongoing court filing, indictment, or regulatory action in our{" "}
          <Link href="/news" className="text-[#D4AF37] underline">
            News Portal
          </Link>{" "}
          is published as a <strong>Case Update</strong>.
        </p>

        <div className="border-t border-white/10 pt-5 space-y-3">
          <h2 className="font-display text-xl font-bold uppercase text-[#F4F1EA]">
            Editorial &amp; Sourcing Standards
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#B6B0A4]">
            <li>
              <strong>Primary Records First:</strong> Claims are anchored to public DOJ indictments, SEC/CFTC enforcement complaints, bankruptcy dockets, and established news wires (Reuters, AP).
            </li>
            <li>
              <strong>Presumption of Innocence:</strong> Individuals who are charged or indicted but not convicted are described strictly as charged or alleged, with defense positions represented.
            </li>
            <li>
              <strong>No Fabricated Imagery:</strong> We do not present synthetic AI images of real people as authentic documentary photographs.
            </li>
          </ul>
        </div>

        <div className="border-t border-white/10 pt-5">
          <p className="font-mono-dossier text-xs uppercase text-[#D4AF37]">
            Contact &amp; Sponsorships
          </p>
          <p className="mt-1 text-sm">
            Reach us directly at{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-[#D4AF37] underline"
            >
              {SITE.email}
            </a>{" "}
            or visit our{" "}
            <Link href="/contact" className="text-[#D4AF37] underline">
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
