import { AppWindow } from "lucide-react";
import { copy, site } from "@/data/site";
import { ServiceBand } from "./ServiceBand";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="section-y">
        <ServiceBand
          titleId="servicios-title"
          title={copy.servicesHeader.title}
          text={copy.servicesHeader.text}
          icon={<AppWindow size={48} strokeWidth={1.75} />}
        />
        <div className="container-std mt-8">
          <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {site.services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </ul>
        </div>
    </section>
  );
}
