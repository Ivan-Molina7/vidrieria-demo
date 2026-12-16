import Image from "next/image";
import { ParallaxLayer } from "./ui/ParallaxLayer";
import { site } from "@/data/site";
import { resolveImage } from "@/lib/unsplash";
import { ContactForm } from "./ContactForm";

/** Franja a todo el ancho: foto de fondo con overlay (o degradé petróleo). */
export function ContactFormSection() {
  // PROVISORIO: foto de Marija Zaric en Unsplash (id 5OSubEpW9Cg). Ver src/data/site.ts.
  const { src: photo, provisional } = resolveImage(
    site.media.formBackground,
    site.media.formBackgroundProvisional,
    1920,
  );

  return (
    <section
      id="formulario"
      aria-labelledby="form-title"
      className="on-dark relative isolate overflow-hidden bg-[linear-gradient(135deg,var(--petrol),var(--ink))] py-[var(--space-section)]"
    >
      {photo ? (
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <ParallaxLayer>
            <Image src={photo} alt={provisional ? provisional.alt : ""} fill sizes="100vw" className="object-cover" />
          </ParallaxLayer>
        </div>
      ) : (
        <div aria-hidden="true" className="glass-reflection absolute inset-0 -z-20" />
      )}
      {/* Capa oscura al 75%: con la zona más clara posible de la foto (blanco puro) el texto
          blanco da ≥6.7:1 y el de error/subtítulo ≥4.9:1 (mínimo AA 4.5:1). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75" />
      <div data-sweep aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
        <div className="sweep-band" />
      </div>

      <div className="container-std">
       <div className="mx-auto w-full max-w-[640px] text-center">
        <div data-a>
        <h2 id="form-title" className="text-white">
          Envíenos <span className="text-accent-light">un mensaje</span>
        </h2>
        <p className="mt-3 font-display text-xl font-semibold text-white">Déjenos sus datos</p>
        <p className="mt-1 text-base text-glass-border">y le responderemos a la brevedad.</p>
        </div>
        <div data-a>
          <ContactForm />
        </div>
       </div>
      </div>
    </section>
  );
}
