import "server-only";
import type { UnsplashPhoto } from "@/data/site";
import { existingMedia } from "./media";

/** Agrega tamaño y formato a la URL original (hotlink) de images.unsplash.com. */
export function unsplashSrc(rawUrl: string, width: number): string {
  const url = new URL(rawUrl);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", "75");
  url.searchParams.set("fm", "jpg");
  url.searchParams.set("fit", "crop");
  return url.toString();
}

export interface ResolvedImage {
  src?: string;
  /** Presente solo si se está mostrando la foto PROVISORIA de Unsplash. */
  provisional?: UnsplashPhoto;
}

/**
 * Prioridad: foto real del cliente en /public > foto provisoria de Unsplash > nada
 * (placeholder). PROVISORIO: la de Unsplash debe sustituirse por fotos reales.
 */
export function resolveImage(
  localSrc: string,
  provisional: UnsplashPhoto | undefined,
  width: number,
): ResolvedImage {
  const local = existingMedia(localSrc);
  if (local) return { src: local };
  if (provisional) return { src: unsplashSrc(provisional.rawUrl, width), provisional };
  return {};
}
