import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  /**
   * Amplitud del parallax en % del alto del contenedor, en cada sentido (el desplazamiento total
   * es el doble). Si se define, MotionProvider la mueve con el scroll (escritorio y móvil, este
   * último al 60%) y la capa se agranda esa misma cantidad por arriba y por abajo.
   * Sin `amp` queda el comportamiento anterior: capa de 120 % con parallax suave solo en escritorio.
   */
  amp?: number;
  /** Amplitud propia para escritorio (la de móvil sale de `amp` al 60 %). Debe ser ≤ `amp`. */
  ampDesktop?: number;
  /** Escala de 1.06 a 1 ligada al scroll mientras la imagen entra (por defecto sí). */
  scale?: boolean;
  /** Galería: velocidad distinta según la fila. */
  row?: boolean;
}

/**
 * Capa de imagen más alta que su contenedor (que debe ser relative + overflow-hidden) para que
 * MotionProvider la desplace con el scroll. Solo transform: nada fuerza layout.
 */
export function ParallaxLayer({ children, className = "", amp, ampDesktop, scale = true, row = false }: Props) {
  if (amp === undefined) {
    return (
      <div data-parallax className={`absolute inset-x-0 -inset-y-[10%] ${className}`}>
        {children}
      </div>
    );
  }
  return (
    <div
      data-px
      data-px-amp={amp}
      data-px-amp-desktop={ampDesktop}
      data-px-scale={scale ? "" : undefined}
      data-px-row={row ? "" : undefined}
      style={{ top: `-${amp}%`, bottom: `-${amp}%` }}
      className={`absolute inset-x-0 ${className}`}
    >
      {children}
    </div>
  );
}
