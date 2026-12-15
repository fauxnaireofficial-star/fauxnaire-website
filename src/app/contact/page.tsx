import type { Metadata } from "next";
import { Mail, Play, AtSign, Globe } from "lucide-react";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Fauxnaire for business inquiries, sponsorships, press, or research tips.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="font-mono-dossier text-xs tracking-[0.2em] uppercase text-[#D4AF37]">
        Press &amp; Business Inquiries
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-wide text-[#F4F1EA] mt-2">
        Contact Fauxnaire
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#A8A297] max-w-2xl">
        For brand sponsorships, media inquiries, corrections, or public-record document tips, reach out via our official business email or social channels.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <a
          href={`mailto:${SITE.email}`}
          className="rounded-lg border border-[#D4AF37]/35 bg-[#121212] p-6 transition hover:border-[#D4AF37]"
        >
          <Mail className="h-6 w-6 text-[#D4AF37]" />
          <h2 className="mt-4 font-display text-xl font-bold uppercase text-[#F4F1EA]">
            Official Email
          </h2>
          <p className="mt-1 font-mono-dossier text-sm text-[#D4AF37]">
            {SITE.email}
          </p>
        </a>

        <a
          href={SITE.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6 transition hover:border-[#D4AF37]"
        >
          <Play className="h-6 w-6 text-[#DC2626]" />
          <h2 className="mt-4 font-display text-xl font-bold uppercase text-[#F4F1EA]">
            YouTube Channel
          </h2>
          <p className="mt-1 font-mono-dossier text-sm text-[#A8A297]">
            youtube.com/@Fauxnaire
          </p>
        </a>

        <a
          href={SITE.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6 transition hover:border-[#D4AF37]"
        >
          <AtSign className="h-6 w-6 text-[#D4AF37]" />
          <h2 className="mt-4 font-display text-xl font-bold uppercase text-[#F4F1EA]">
            Instagram
          </h2>
          <p className="mt-1 font-mono-dossier text-sm text-[#A8A297]">
            @fauxnaire
          </p>
        </a>

        <a
          href={SITE.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-[#D4AF37]/25 bg-[#121212] p-6 transition hover:border-[#D4AF37]"
        >
          <Globe className="h-6 w-6 text-[#D4AF37]" />
          <h2 className="mt-4 font-display text-xl font-bold uppercase text-[#F4F1EA]">
            Facebook
          </h2>
          <p className="mt-1 font-mono-dossier text-sm text-[#A8A297]">
            facebook.com/fauxnaire
          </p>
        </a>
      </div>
    </div>
  );
}
