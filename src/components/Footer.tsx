import { fullAddress, navLinks, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { Logo } from "./ui/Logo";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const heading = "label-caps !font-bold text-ink";
const link = "link text-body hover:text-petrol";

export function Footer() {
  return (
    <footer>
      <div className="bg-glass">
        <div className="container-std grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div data-a className="flex flex-col items-start gap-5">
            <Logo />
            <Button href={whatsappUrl()} size="sm" icon={<WhatsAppIcon size={18} />}>
              WhatsApp
            </Button>
          </div>

          <nav data-a aria-labelledby="footer-menu">
            <h2 id="footer-menu" className={`${heading} !text-[0.8125rem]`}>
              Menú
            </h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-a>
            <p className={`${heading} !text-[0.8125rem]`}>Servicios</p>
            <ul aria-label="Servicios" className="mt-4 space-y-2">
              {site.services.map((s) => (
                <li key={s.id}>
                  <a href="#servicios" className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-a>
            <p className={`${heading} !text-[0.8125rem]`}>Contacto</p>
            <ul aria-label="Contacto" className="mt-4 space-y-2">
              <li>{fullAddress}</li>
              <li>
                Teléfono:{" "}
                <a href={site.phone.href} className="link font-semibold text-ink">
                  {site.phone.display}
                </a>
              </li>
              <li>
                WhatsApp:{" "}
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-semibold text-ink"
                >
                  {site.whatsapp.display}
                </a>
              </li>
              {site.email && (
                <li>
                  Email:{" "}
                  <a href={`mailto:${site.email}`} className="link font-semibold text-ink">
                    {site.email}
                  </a>
                </li>
              )}
              {site.hours && <li>Horario: {site.hours}</li>}
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-ink px-4 py-4 text-center text-[0.8125rem] text-white">
        © 2026 {site.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
