"use client";

import { useState } from "react";

interface CaseThumbnailProps {
  src: string;
  alt: string;
  caseNumber: string;
  seriesName: string;
  priority?: boolean;
  className?: string;
}

export function CaseThumbnail({
  src,
  alt,
  caseNumber,
  seriesName,
  className = "",
}: CaseThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1A150B] via-[#0E0E0E] to-[#190B0B] p-6 text-center">
        <span className="font-mono-dossier text-[11px] tracking-[0.22em] uppercase text-[#D4AF37]">
          {caseNumber} &bull; {seriesName}
        </span>
        <p className="mt-2 font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#F4F1EA] line-clamp-2 max-w-sm">
          {alt}
        </p>
        <span className="mt-3 rounded border border-[#D4AF37]/40 bg-[#0A0A0A]/80 px-2.5 py-1 font-mono-dossier text-[10px] uppercase tracking-widest text-[#D4AF37]">
          Video Dossier Ready
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 120) {
          setFailed(true);
        }
      }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
