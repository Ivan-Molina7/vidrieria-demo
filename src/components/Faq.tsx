import { Plus } from "lucide-react";
import { copy, faqs, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { Media } from "./ui/Media";
import { SectionTitle } from "./ui/SectionTitle";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/**
 * Preguntas frecuentes con <details> nativos (teclado y lector de pantalla sin JavaScript).
 * Mismo lenguaje que el resto del sitio: banda de vidrio pálido, título con barrita que se dibuja,
 * panel con foto de un trabajo, tarjetas blancas con borde fino y entradas escalonadas. Las
 * respuestas se despliegan con una transición de alto (ver `.faq-item` en globals.css) que se
 * apaga con prefers-reduced-motion. Dentro del contenedor de 1200px.
 */
export function Faq() {
  if (faqs.length === 0) return null;
  return (
    <section
      id="preguntas"
      aria-labelledby="faq-title"
      className="section-y border-y border-glass-border bg-glass"
    >
      <div className="container-std grid items-start gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
        <div className="md:sticky md:top-[calc(var(--header-h)+1.5rem)] md:col-span-5">
          <div data-a>
            <p className="label-caps text-muted">Resolvemos sus dudas</p>
            <SectionTitle id="faq-title" bar className="mt-2">
              {copy.faqHeader.title}
            </SectionTitle>
            <p className="mt-5 max-w-[40ch] text-lg leading-[1.7]">{copy.faqHeader.text}</p>
          </div>

          <div
            data-a="mask"
            className="relative isolate mt-8 hidden min-h-[300px] flex-col justify-end overflow-hidden p-8 text-white md:flex"
          >
            {/* PROVISORIO: foto genérica de Unsplash (manos con guantes cortando un vidrio) hasta tener una del cliente. */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 brightness-[0.55] saturate-[0.7]">
              <Media
                provisional={site.media.trabajosProvisional?.[6]}
                width={800}
                src={site.media.trabajos[6]}
                alt="Manos con guantes cortando un vidrio"
                placeholderLabel="Foto de un trabajo (pendiente)"
                sizes="(min-width: 1200px) 480px, 40vw"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 -z-[5] bg-[var(--scrim)]/45" />
            <div aria-hidden="true" className="scrim-panel absolute inset-0 -z-[5]" />
            <p className="relative max-w-[22ch] font-display text-xl font-semibold leading-snug">
              ¿No encuentra su pregunta?
            </p>
            <p className="relative mt-2 max-w-[30ch] text-base">Escríbanos y le respondemos.</p>
            <Button
              href={whatsappUrl()}
              size="sm"
              icon={<WhatsAppIcon size={18} />}
              className="focus-light relative mt-5"
            >
              Consultar por WhatsApp
            </Button>
          </div>
        </div>

        <div className="md:col-span-7">
          <ul className="space-y-3">
            {faqs.map((faq, i) => (
              <li key={faq.question} data-a>
                <details
                  name="faq"
                  open={i === 0}
                  className="faq-item group border border-glass-border bg-white transition-micro open:border-petrol open:shadow-soft hover:border-petrol"
                >
                  <summary className="focus-inset flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-3 marker:hidden sm:px-6 [&::-webkit-details-marker]:hidden">
                    <span
                      aria-hidden="true"
                      className="faq-num font-display text-sm font-bold tabular-nums text-muted group-open:text-petrol"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-lg font-semibold leading-snug text-ink">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="faq-icon flex size-9 shrink-0 items-center justify-center rounded-[var(--radius)] bg-glass text-petrol group-open:rotate-45 group-open:bg-petrol group-open:text-white"
                    >
                      <Plus size={20} strokeWidth={1.75} />
                    </span>
                  </summary>
                  <div className="px-5 pb-5 pl-[3.75rem] pr-5 sm:pl-[4.25rem] sm:pr-6">
                    <p className="max-w-[60ch] text-base">{faq.answer}</p>
                    {faq.link && (
                      <p className="mt-1">
                        <a
                          href={faq.link.href}
                          className="link inline-flex min-h-11 items-center font-semibold text-petrol"
                        >
                          {faq.link.label}
                        </a>
                      </p>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
