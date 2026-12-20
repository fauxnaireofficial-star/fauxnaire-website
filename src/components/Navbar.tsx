"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FauxnaireLogo } from "./Logo";
import { SITE } from "@/lib/site";

const NAV_LINKS = [
  { href: "/cases", label: "Cases" },
  { href: "/news", label: "News" },
  { href: "/series", label: "Series" },
  { href: "/about", label: "About" },
  { href: "/links", label: "Links" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D4AF37]/25 bg-[#0A0A0A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <FauxnaireLogo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-display text-sm tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? "text-[#D4AF37]"
                    : "text-[#D6D1C7] hover:text-[#F4F1EA]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={SITE.youtube.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#DC2626] px-4 py-2 font-display text-xs font-semibold tracking-[0.14em] uppercase text-white transition hover:bg-[#B91C1C]"
          >
            Subscribe
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={SITE.youtube.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-[#DC2626] px-3 py-1.5 font-display text-xs font-semibold tracking-[0.12em] uppercase text-white"
          >
            Subscribe
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded border border-[#D4AF37]/30 p-2 text-[#F4F1EA]"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {open && (
        <div className="border-t border-[#D4AF37]/20 bg-[#0E0E0E] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`font-display text-base tracking-[0.14em] uppercase py-1 ${
                    active ? "text-[#D4AF37]" : "text-[#E5E0D5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="font-display text-base tracking-[0.14em] uppercase py-1 text-[#E5E0D5]"
            >
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
