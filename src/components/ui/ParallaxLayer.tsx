import type { ReactNode } from "react";

/**
 * Capa de fondo más alta que su contenedor (que debe ser relative + overflow-hidden)
 * para que MotionProvider la desplace muy poco con el scroll (solo escritorio).
 */
export function ParallaxLayer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div data-parallax className={`absolute inset-x-0 -inset-y-[10%] ${className}`}>
      {children}
    </div>
  );
}
