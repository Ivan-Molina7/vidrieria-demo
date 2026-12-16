import { copy, site } from "@/data/site";
import { resolveImage } from "@/lib/unsplash";
import { Media } from "../ui/Media";
import { ParallaxLayer } from "../ui/ParallaxLayer";
import { ServiceBand } from "../Services/ServiceBand";
import { GalleryGrid, type GalleryItem } from "./GalleryGrid";

/**
 * Franja de aluminio (con foto de fondo) + galería 4×3.
 * Las fotos reales del cliente (/public/images/trabajos/trabajo-XX.jpg) se
 * detectan al compilar y reemplazan a las provisorias.
 *
 * PROVISORIO: las 12 fotos de la galería y la foto de la banda son de Unsplash
 * (pueden repetirse). Créditos de cada una en src/data/site.ts y
 * public/images/README.md. Sustituir por trabajos reales antes de publicar.
 */
export function Gallery() {
  const items: GalleryItem[] = site.media.trabajos.map((localSrc, i) => {
    const provisional = site.media.trabajosProvisional?.[i];
    const thumb = resolveImage(localSrc, provisional, 800);
    const full = resolveImage(localSrc, provisional, 1600);
    return {
      src: thumb.src,
      fullSrc: full.src,
      alt: thumb.provisional?.alt ?? `Trabajo realizado ${i + 1} de ${site.name}`,
    };
  });

  return (
    <section id="trabajos" aria-labelledby="galeria-title" className="pb-[var(--space-section)]">
        <div className="on-dark relative isolate overflow-hidden bg-ink py-12 sm:py-16">
          <div className="absolute inset-0 -z-20 overflow-hidden">
            <ParallaxLayer>
            {/* PROVISORIO: foto de Alex Perz en Unsplash (id ysgELOy_t0c). Ver src/data/site.ts. */}
            <Media
              provisional={site.media.bandaProvisional}
              width={1920}
              src={site.media.banda}
              alt="Puerta corrediza de vidrio con marco de aluminio"
              placeholderLabel="Foto de aluminio (pendiente)"
              sizes="100vw"
            />
            </ParallaxLayer>
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/70" />
          <div data-sweep aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
            <div className="sweep-band" />
          </div>
          <ServiceBand
            titleId="galeria-title"
            title={copy.galleryHeader.title}
            text={copy.galleryHeader.text}
            light
          />
        </div>
        <div className="container-std mt-10">
          <div>
            <GalleryGrid items={items} />
          </div>
        </div>
    </section>
  );
}
