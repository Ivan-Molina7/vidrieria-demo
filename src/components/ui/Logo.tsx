import Image from "next/image";
import { site } from "@/data/site";

/** Marco de vidrio con un reflejo diagonal. */
function GlassMark() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="3" />
      <path d="M10 30 26 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
      <path d="M17 31 30 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

/**
 * Logotipo provisional tipográfico. Para usar el archivo del cliente,
 * defina `logo` en src/data/site.ts.
 */
export function Logo({ className = "" }: { className?: string }) {
  if (site.logo) {
    return (
      <Image
        src={site.logo}
        alt={site.name}
        width={180}
        height={48}
        className={`h-11 w-auto ${className}`}
      />
    );
  }
  return (
    <span className={`inline-flex items-center gap-2.5 text-petrol ${className}`}>
      <GlassMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-ink">
          Vidriería
        </span>
        <span className="mt-1 font-display text-[1.5rem] font-bold leading-none tracking-tight">
          Walter Barreto
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
