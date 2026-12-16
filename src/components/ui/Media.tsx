import Image from "next/image";
import type { UnsplashPhoto } from "@/data/site";
import { resolveImage } from "@/lib/unsplash";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface Props {
  src: string;
  alt: string;
  placeholderLabel: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** PROVISORIO: foto de Unsplash si no existe el archivo real. */
  provisional?: UnsplashPhoto;
  /** Ancho a pedir a Unsplash para la foto provisoria. */
  width?: number;
  /** Encuadre de la foto (object-position CSS). */
  position?: string;
}

/**
 * Foto real si el archivo existe en /public al compilar; si no, la provisoria
 * de Unsplash (si hay); si no, placeholder. El padre debe ser `relative` y
 * definir la proporción. El crédito del fotógrafo no se muestra: está en
 * src/data/site.ts y public/images/README.md (PROVISORIO).
 */
export function Media({
  src,
  alt,
  placeholderLabel,
  sizes,
  priority,
  className = "",
  provisional,
  width = 1200,
  position,
}: Props) {
  const image = resolveImage(src, provisional, width);
  if (!image.src) return <ImagePlaceholder label={placeholderLabel} />;
  return (
    <Image
      src={image.src}
      alt={image.provisional ? image.provisional.alt : alt}
      fill
      sizes={sizes}
      priority={priority}
      style={position ? { objectPosition: position } : undefined}
      className={`object-cover ${className}`}
    />
  );
}
