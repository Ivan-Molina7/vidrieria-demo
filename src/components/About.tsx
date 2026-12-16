import { ArrowRight } from "lucide-react";
import { copy, site } from "@/data/site";
import { Media } from "./ui/Media";
import { SectionTitle } from "./ui/SectionTitle";

/**
 * Sección dividida: banda de borde a borde (vidrio pálido) con el contenido dentro
 * del contenedor de 1200px. Foto grande a la izquierda, texto a la derecha. Solo cuenta quién
 * está detrás; teléfono, WhatsApp y dirección viven únicamente en Contacto.
 * Sin tarjeta flotante ni sombra.
 */
export function About() {
  return (
    <section
      id="nosotros"
      aria-labelledby="about-title"
      className="section-y border-y border-glass-border bg-glass"
    >
      <div className="container-std">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          {/* Marco fino tipo ventana de aluminio (solo aquí): línea de 1px y una división central. */}
          <div className="window-frame md:col-span-6">
          <div
            data-a="mask"
            className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[5/6]"
          >
            {/* PROVISORIO: foto de Smart Renovations en Unsplash (id vkIgPbAIcoE, galeria-02), reutilizada. Ver src/data/site.ts. */}
            <Media
              provisional={site.media.aboutProvisional}
              width={1000}
              src={site.media.local}
              alt={`Frente del local de ${site.name}`}
              placeholderLabel="Foto del local (pendiente)"
              className="object-[75%_50%]"
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
            />
            <span aria-hidden="true" className="window-frame-bar" />
          </div>
          </div>

          <div className="md:col-span-6">
            <div data-a>
              <p className="label-caps text-muted">{site.name}</p>
              <SectionTitle
                id="about-title"
                bar
                className="mt-2 !text-[clamp(2.25rem,4.2vw,3.5rem)] !leading-[1.05]"
              >
                Quiénes somos
              </SectionTitle>
            </div>
            <p data-a className="mt-7 max-w-[60ch] text-lg leading-[1.7] text-pretty">
              {copy.about}
            </p>

            <p data-a className="mt-6">
              <a
                href="#contacto"
                className="link inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold text-petrol"
              >
                {copy.aboutLink}
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
