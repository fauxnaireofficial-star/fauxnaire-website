import Link from "next/link";

export function FauxnaireLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group ${className}`}
      aria-label="Fauxnaire Home"
    >
      {/* Gold cracked-F dossier emblem */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="4"
          fill="#111111"
          stroke="#D4AF37"
          strokeWidth="1.5"
        />
        {/* Upper F */}
        <path
          d="M10 8H26V12.5H15V16.5H23.5V20.5H15V28H10V8Z"
          fill="url(#goldGrad)"
        />
        {/* Crack line */}
        <path
          d="M8.5 18.5L14 15.5L17.5 18L22.5 14L27.5 16.5"
          stroke="#0A0A0A"
          strokeWidth="1.8"
          strokeLinecap="square"
        />
        <defs>
          <linearGradient
            id="goldGrad"
            x1="10"
            y1="8"
            x2="26"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F5D76E" />
            <stop offset="0.55" stopColor="#D4AF37" />
            <stop offset="1" stopColor="#9A781C" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#F4F1EA] uppercase">
          FAUX<span className="text-[#D4AF37]">NAIRE</span>
        </span>
        <span className="font-mono-dossier text-[9px] tracking-[0.22em] text-[#D4AF37]/80 uppercase hidden sm:block">
          Case Files &amp; Dispatches
        </span>
      </div>
    </Link>
  );
}
