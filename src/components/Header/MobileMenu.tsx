"use client";

import { useEffect } from "react";
import { navLinks, site, copy } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "../ui/Button";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

interface Props {
  open: boolean;
  active: string;
  onClose: () => void;
}

/** Panel de navegación a pantalla completa para móvil/tablet (<900px). */
export function MobileMenu({ open, active, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      id="menu-movil"
      inert={!open}
      className={`absolute inset-x-0 top-full z-40 h-[calc(100dvh-var(--header-h))] overflow-y-auto bg-white px-[var(--gutter)] py-8 transition-[opacity,visibility,translate] duration-[var(--duration-enter)] ease-[var(--ease-enter)] min-[900px]:hidden ${
        open ? "visible opacity-100" : "invisible opacity-0 motion-safe:-translate-y-2"
      }`}
    >
      <nav aria-label="Menú principal móvil">
        <ul className="flex flex-col">
          {navLinks.map((link) => (
            <li key={link.id} className="border-b border-glass-border">
              <a
                href={link.href}
                onClick={onClose}
                aria-current={active === link.id ? "true" : undefined}
                className={`interactive label-caps block py-4 text-base no-underline ${
                  active === link.id ? "text-petrol" : "text-ink hover:text-petrol"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-8 flex flex-col gap-3">
        <Button href={whatsappUrl()} icon={<WhatsAppIcon />} onClick={onClose}>
          {copy.heroCta}
        </Button>
        <p className="text-center text-base text-muted">
          Teléfono:{" "}
          <a href={site.phone.href} className="link font-semibold text-petrol">
            {site.phone.display}
          </a>
        </p>
      </div>
    </div>
  );
}
