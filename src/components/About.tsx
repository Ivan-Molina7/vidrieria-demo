import { copy, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Media } from "./ui/Media";
import { Reveal } from "./ui/Reveal";
import { SectionTitle } from "./ui/SectionTitle";

export function About() {
  return (
    <section id="nosotros" aria-labelledby="about-title" className="section-y">
      <div className="container-narrow">
        <Reveal>
          <div className="grid overflow-hidden shadow-soft md:grid-cols-2">
            <div className="bg-glass p-8 sm:p-12">
              <SectionTitle id="about-title" bar>
                Quiénes somos
              </SectionTitle>
              <p className="mt-6 text-base leading-[1.65] text-pretty">{copy.about}</p>
              <p className="mt-6 text-base leading-[1.65] text-ink">
                Teléfono:{" "}
                <a href={site.phone.href} className="link text-lg font-bold text-petrol">
                  {site.phone.display}
                </a>
                <br />
                WhatsApp:{" "}
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link text-lg font-bold text-petrol"
                >
                  {site.whatsapp.display}
                </a>
              </p>
            </div>
            <div className="relative aspect-[9/10] max-h-[420px] w-full md:aspect-auto md:max-h-none">
              {/* PROVISORIO: foto de Maven Cost Segregation en Unsplash (id JSybkRgSy0U). Ver src/data/site.ts. */}
              <Media
                provisional={site.media.aboutProvisional}
                width={1000}
                src={site.media.local}
                alt={`Frente del local de ${site.name}`}
                placeholderLabel="Foto del local (pendiente)"
                sizes="(min-width: 960px) 480px, (min-width: 768px) 50vw, 100vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
