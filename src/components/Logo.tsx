import Link from "next/link";

export function FauxnaireLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group ${className}`}
      aria-label="Fauxnaire Home"
    >
      {/* New identity: FAUX / NAIRE stacked, navy + gold X */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect x="0" y="0" width="36" height="36" rx="4" fill="#0B1F3A" />
        <text
          x="18"
          y="16"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="10.5"
          letterSpacing="0.5"
          fill="#FFFFFF"
        >
          FAU<tspan fill="#D4AF37">X</tspan>
        </text>
        <text
          x="18"
          y="28.5"
          textAnchor="middle"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="8.6"
          letterSpacing="0.4"
          fill="#FFFFFF"
        >
          NAIRE
        </text>
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#F4F1EA] uppercase">
          FAU<span className="text-[#D4AF37]">X</span>NAIRE
        </span>
        <span className="font-mono-dossier text-[9px] tracking-[0.22em] text-[#D4AF37]/80 uppercase hidden sm:block">
          New Documentary Every Week
        </span>
      </div>
    </Link>
  );
}
