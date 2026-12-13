import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, mapsDirectionsUrl, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { Media } from "./ui/Media";
import { Reveal } from "./ui/Reveal";
import { SectionTitle } from "./ui/SectionTitle";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

function Item({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4 border-b border-glass-border py-4 first:pt-0 last:border-b-0 last:pb-0">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-petrol">
        {icon}
      </span>
      <div>
        <dt className="label-caps text-petrol">{label}</dt>
        <dd className="mt-1 text-base text-ink">{children}</dd>
      </div>
    </div>
  );
}

const iconProps = { size: 22, strokeWidth: 1.75 } as const;

/**
 * Foto ancha (7/12) pegada a un panel de datos (5/12), ambos dentro del
 * contenedor de 1200px. Horario y email solo aparecen si existen en site.ts.
 */
export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="pb-[var(--space-section)]">
      <div className="container-std">
        <Reveal>
          <div className="grid shadow-soft md:grid-cols-12">
            <div className="relative min-h-[300px] md:order-first md:col-span-7 md:min-h-[460px]">
              {/* PROVISORIO: foto de Surinder Singh en Unsplash (id DWz1CeK4za0). Ver src/data/site.ts. */}
              <Media
                provisional={site.media.contactProvisional}
                width={1600}
                src={site.media.local}
                alt={`Local de ${site.name}`}
                placeholderLabel="Foto del local (pendiente)"
                sizes="(min-width: 1200px) 700px, (min-width: 768px) 58vw, 100vw"
              />
            </div>

            <div className="order-first bg-glass p-8 sm:p-10 md:order-none md:col-span-5">
              <SectionTitle id="contact-title" bar>
                Contacto
              </SectionTitle>
              <p className="mt-5 max-w-[34ch] text-base">
                Llámenos o escríbanos y coordine su presupuesto con {site.owner}.
              </p>

              <dl className="mt-7">
                <Item icon={<MapPin {...iconProps} />} label="Dirección">
                  {fullAddress}
                  <br />
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-base font-semibold text-petrol"
                  >
                    Cómo llegar
                  </a>
                </Item>
                <Item icon={<Phone {...iconProps} />} label="Teléfono">
                  <a href={site.phone.href} className="link font-semibold text-ink">
                    {site.phone.display}
                  </a>
                </Item>
                <Item icon={<WhatsAppIcon size={22} />} label="WhatsApp">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link font-semibold text-ink"
                  >
                    {site.whatsapp.display}
                  </a>
                </Item>
                {site.hours && (
                  <Item icon={<Clock {...iconProps} />} label="Horario">
                    {site.hours}
                  </Item>
                )}
                {site.email && (
                  <Item icon={<Mail {...iconProps} />} label="Email">
                    <a href={`mailto:${site.email}`} className="link text-ink">
                      {site.email}
                    </a>
                  </Item>
                )}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={site.phone.href} icon={<Phone size={18} strokeWidth={1.75} />}>
                  Llamar
                </Button>
                <Button href={whatsappUrl()} icon={<WhatsAppIcon size={18} />}>
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
