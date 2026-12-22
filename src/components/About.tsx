import { ArrowRight, MapPin, Ruler, UserRound } from "lucide-react";
import { copy, site } from "@/data/site";
import { Button } from "./ui/Button";
import { Media } from "./ui/Media";
import { ParallaxLayer } from "./ui/ParallaxLayer";
import { SectionTitle } from "./ui/SectionTitle";

/** Rasgos del negocio que ya figuran en el texto de "Quiénes somos" (sin datos nuevos). */
const traits = [
  { icon: Ruler, title: "A medida", text: "Cada trabajo" },
  { icon: UserRound, title: "Trato directo", text: `con ${site.owner}` },
] as const;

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
          <div
            data-a="mask"
            className="relative aspect-[4/3] w-full overflow-hidden md:col-span-6 md:aspect-[5/6]"
          >
            {/* Foto real en /public/images/nosotros.jpg; si faltara, cae a la provisoria de Unsplash (src/data/site.ts). */}
            <ParallaxLayer amp={7} ampDesktop={4} scale={false}>
            <Media
              provisional={site.media.aboutProvisional}
              width={1000}
              src={site.media.about}
              alt="Dos vidrieros con casco llevando el marco de una ventana para colocarla"
              placeholderLabel="Foto del local (pendiente)"
              className="object-[20%_40%]"
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
            />
            </ParallaxLayer>
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-[var(--radius)] border border-white/30 bg-ink/65 px-3 py-2 text-sm font-medium text-white md:backdrop-blur-sm">
              <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
              {site.neighborhood}, {site.city}
            </span>
          </div>

          <div className="md:col-span-6">
            <div data-a>
              <p className="label-caps text-muted">{site.name}</p>
              <SectionTitle
                id="about-title"
                bar
                drawBar
                drift
                className="mt-2 !text-[clamp(2.25rem,4.2vw,3.5rem)] !leading-[1.05]"
              >
                Quiénes somos
              </SectionTitle>
            </div>
            <p data-a className="mt-7 max-w-[60ch] text-lg leading-[1.7] text-pretty">
              {copy.about}
            </p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {traits.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  data-a
                  className="flex min-h-12 items-center gap-3 rounded-[var(--radius)] border border-glass-border bg-white px-4 py-2"
                >
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-petrol text-white"
                  >
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-display text-base font-bold text-ink">{title}</span>
                    <span className="text-sm text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div data-a className="mt-8">
              <Button href="#contacto" icon={<ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />} className="flex-row-reverse">
                {copy.aboutLink}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
