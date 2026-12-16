import { Phone } from "lucide-react";
import { copy, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Media } from "./ui/Media";
import { SectionTitle } from "./ui/SectionTitle";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/**
 * Sección dividida: banda de borde a borde (vidrio pálido) con el contenido dentro
 * del contenedor de 1200px. Foto grande a la izquierda, texto y contacto a la derecha.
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
          <div
            data-a="mask"
            className="relative aspect-[4/3] w-full overflow-hidden md:col-span-6 md:aspect-[5/6]"
          >
            {/* PROVISORIO: foto de Maven Cost Segregation en Unsplash (id JSybkRgSy0U). Ver src/data/site.ts. */}
            <Media
              provisional={site.media.aboutProvisional}
              width={1000}
              src={site.media.local}
              alt={`Frente del local de ${site.name}`}
              placeholderLabel="Foto del local (pendiente)"
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
            />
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

            <dl data-a className="mt-8 grid gap-x-8 gap-y-5 border-t border-glass-border pt-6 sm:grid-cols-2">
              <div>
                <dt className="label-caps flex items-center gap-2 text-petrol">
                  <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
                  Teléfono
                </dt>
                <dd className="mt-1">
                  <a
                    href={site.phone.href}
                    className="link inline-flex min-h-11 items-center font-display text-3xl font-bold text-ink"
                  >
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label-caps flex items-center gap-2 text-petrol">
                  <WhatsAppIcon size={18} />
                  WhatsApp
                </dt>
                <dd className="mt-1">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-11 items-center font-display text-3xl font-bold text-ink"
                  >
                    {site.whatsapp.display}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
