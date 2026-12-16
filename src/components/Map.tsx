import { MapPin } from "lucide-react";
import { fullAddress, mapEmbedQuery, mapEmbedUrl, mapsDirectionsUrl, site } from "@/data/site";
import { Button } from "./ui/Button";

/**
 * Mapa de Google Maps embebido por búsqueda de dirección (sin clave de API).
 * Búsqueda: "Aries 3358, Montevideo, Uruguay" (ver `mapEmbedQuery` en site.ts).
 * PENDIENTE DE CONFIRMAR CON EL CLIENTE: la ciudad y la ubicación exacta.
 *
 * Tarjeta con la dirección + botón "Cómo llegar", fijos en la esquina inferior
 * izquierda, siempre visibles aunque el iframe no cargue. Van 40px por encima del
 * borde para no tapar el logo ni los términos de Google (abajo a la izquierda), y
 * el lado derecho queda libre para los controles de zoom del mapa.
 */
export function MapSection() {
  return (
    <section id="mapa" aria-label="Ubicación" className="relative h-[300px] bg-glass sm:h-[320px]">
      <iframe
        title={`Mapa de ${site.name}: ${mapEmbedQuery}`}
        src={mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full w-full border-0"
      />
      <div className="container-std pointer-events-none absolute inset-x-0 bottom-10">
       <div className="flex max-w-[calc(100%-4.5rem)] flex-col items-start gap-2 sm:max-w-none sm:flex-row sm:items-stretch sm:gap-3">
        <address className="pointer-events-auto flex min-h-11 items-center gap-2 rounded-[var(--radius)] border border-glass-border bg-white px-4 py-2 text-base font-semibold not-italic text-ink shadow-soft">
          <MapPin size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-petrol" />
          <span>{fullAddress}</span>
        </address>
        <Button
          href={mapsDirectionsUrl}
          size="sm"
          icon={<MapPin size={18} strokeWidth={1.75} />}
          className="pointer-events-auto"
        >
          Cómo llegar
        </Button>
       </div>
      </div>
    </section>
  );
}
