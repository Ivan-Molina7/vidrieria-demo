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
  /** Parallax ligado al scroll (ParallaxLayer con `amp`). */
  parallax: {
    /** Suavizado del scrub, en s. */
    scrub: 0.8,
    /** En móvil la amplitud es este factor de la de escritorio. */
    mobileFactor: 0.6,
    /** Escala de entrada de las imágenes (ligada al scroll): de este valor a 1. */
    scaleFrom: 1.06,
    /** Galería: factor de velocidad por fila (se repite cada 3 filas; ≤ 1 para no destapar bordes). */
    rows: [0.65, 0.85, 1],
    /** Titulares: desplazamiento respecto del fondo, ± px (solo escritorio). */
    drift: 3.5,
  },
  /** Hero: los paneles de vidrio terminan de cerrarse cuando se fue esta fracción del hero. */
  heroCloseAt: 0.6,
  desktopQuery: "(min-width: 768px)",
  reducedQuery: "(prefers-reduced-motion: reduce)",
} as const;
