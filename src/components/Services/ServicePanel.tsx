import type { Service } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "../ui/Button";
import { Media } from "../ui/Media";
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
        {/* PROVISORIO: foto de la galería (service.provisional) hasta tener la del cliente.
            Créditos en src/data/site.ts y public/images/README.md. */}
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
      </div>
      <span aria-hidden="true" className="shine -z-10" />
      {/* Degradé oscuro bajo el texto: el texto blanco queda sobre ≥ 74% de tinta en su zona. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--ink)_92%,transparent)_0%,color-mix(in_srgb,var(--ink)_78%,transparent)_45%,color-mix(in_srgb,var(--ink)_15%,transparent)_100%)]"
      />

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
