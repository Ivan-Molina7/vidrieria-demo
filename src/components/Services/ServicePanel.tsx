import type { Service } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "../ui/Button";
import { Media } from "../ui/Media";
import { ParallaxLayer } from "../ui/ParallaxLayer";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

/**
 * Panel grande con foto de trabajo. En escritorio con cursor (≥1024px) el panel bajo el
 * cursor (o con foco) se expande y muestra la descripción y el enlace; en el resto, la
 * descripción y el enlace están siempre visibles. Ver `.svc-*` en globals.css.
 */
export function ServicePanel({ service }: { service: Service }) {
  const href = whatsappUrl(`Hola, quiero consultar por ${service.topic}.`);

  return (
    <li
      data-a
      className="svc-panel on-dark group relative isolate flex min-h-[26rem] overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 -z-20">
        {/* PROVISORIO: foto de Unsplash (service.provisional) hasta tener la del cliente.
            Créditos en src/data/site.ts y public/images/README.md. */}
        <ParallaxLayer amp={10}>
        <Media
          src={service.image}
          alt={service.label}
          placeholderLabel="Foto pendiente"
          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
          provisional={service.provisional}
          width={1000}
          position={service.position}
          className="zoom-img"
        />
        </ParallaxLayer>
      </div>
      <span aria-hidden="true" className="shine -z-10" />
      {/* Degradado cálido solo en la parte baja, donde va el texto. */}
      <div aria-hidden="true" className="scrim-panel absolute inset-0 -z-10" />

      <div className="flex w-full flex-col justify-end p-6">
        <h3 className="text-[1.375rem] leading-tight text-white">{service.label}</h3>
        <div className="svc-more">
          <p className="mt-2 text-base text-white">{service.description}</p>
          <Button
            href={href}
            size="sm"
            icon={<WhatsAppIcon size={18} />}
            className="mt-4"
            aria-label={`Pedir presupuesto por WhatsApp: ${service.label}`}
          >
            Pedir presupuesto
          </Button>
        </div>
      </div>
    </li>
  );
}
