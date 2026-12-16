import type { Service } from "@/data/site";
import { Media } from "../ui/Media";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <li data-a className="lift flex flex-col overflow-hidden border border-glass-border bg-white shadow-soft">
      <div className="relative aspect-[8/5] overflow-hidden">
        {/* PROVISORIO: foto de Unsplash (service.provisional) hasta tener la del cliente.
            Créditos en src/data/site.ts y public/images/README.md. */}
        <Media
          src={service.image}
          alt={service.label}
          placeholderLabel="Foto pendiente"
          sizes="(min-width: 1024px) 285px, (min-width: 480px) 50vw, 100vw"
          provisional={service.provisional}
          width={800}
          className="zoom-img"
        />
        <span aria-hidden="true" className="shine" />
      </div>
      <div className="px-3 py-4 text-center">
        <h3 className="label-caps !text-[0.8125rem] !leading-snug text-ink">{service.label}</h3>
        <p className="mt-2 text-base">{service.description}</p>
      </div>
    </li>
  );
}
