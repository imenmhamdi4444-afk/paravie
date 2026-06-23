import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

/**
 * Logo — green cross + "ParaVie" wordmark + "Parapharmacie" tagline
 * Works on both white (header) and dark (admin) backgrounds via `variant` prop.
 */
export function Logo({
  className = "",
  variant = "light",
  href = "/",
}: {
  className?: string;
  variant?: "light" | "dark";
  href?: string;
}) {
  const textColor = variant === "dark" ? "text-[#0d2818]" : "text-white";
  const subColor  = variant === "dark" ? "text-[#229966]" : "text-white/70";

  return (
    <Link href={href} className={`flex items-center gap-3 ${className} hover:opacity-80 transition`}>
      {/* SVG mark — elegant leaf shape */}
      <svg
        width="44" height="44" viewBox="0 0 40 40"
        fill="none" xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden
      >
        {/* Outer circle */}
        <circle cx="20" cy="20" r="19" stroke="#229966" strokeWidth="2.5" fill="none"/>
        
        {/* Leaf shape - elegant botanical design */}
        <path 
          d="M 20 8 C 20 8, 12 14, 12 20 C 12 26, 15 30, 20 32 C 25 30, 28 26, 28 20 C 28 14, 20 8, 20 8 Z" 
          fill="#229966"
        />
        
        {/* Leaf vein detail */}
        <path 
          d="M 20 10 Q 20 20, 20 32" 
          stroke="white" 
          strokeWidth="1.5" 
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      <div className="leading-none">
        <span className={`block font-display text-base font-bold tracking-tight ${textColor}`}>
          {SITE_NAME}
        </span>
        <span className={`block text-xs font-bold uppercase tracking-[0.2em] mt-0.5 ${subColor}`}>
          Parapharmacie
        </span>
      </div>
    </Link>
  );
}
