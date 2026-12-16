/**
 * Movimiento: único punto de definición en TypeScript.
 * Los mismos valores viven como tokens CSS en globals.css (--duration-*, --ease-motion).
 * Sin rebotes ni elasticidad.
 */
export const MOTION = {
  duration: { short: 0.6, base: 0.7, long: 0.9 },
  /** Equivale a cubic-bezier(0.215, 0.61, 0.355, 1) (--ease-motion en CSS). */
  ease: "power3.out",
  /** Desplazamiento de las entradas, en px. */
  distance: 16,
  /** Pausa entre elementos que entran juntos, en s. */
  stagger: 0.1,
  /** Bajo este ancho: sin parallax, sin máscaras, solo apariciones simples. */
  desktopQuery: "(min-width: 768px)",
  reducedQuery: "(prefers-reduced-motion: reduce)",
} as const;
