"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { copy, navLinks, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "../ui/Button";
import { Logo } from "../ui/Logo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";
import { MobileMenu } from "./MobileMenu";

/** Secciones de la página (en orden) y a qué enlace del menú pertenecen. */
const sectionToNav: Record<string, string> = {
  inicio: "inicio",
  nosotros: "nosotros",
  servicios: "servicios",
  trabajos: "servicios",
  preguntas: "servicios",
  contacto: "contacto",
  formulario: "contacto",
  mapa: "contacto",
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const ids = Object.keys(sectionToNav);
    const onScroll = () => {
      setScrolled(window.scrollY > 4);
      const line = 120;
      let current = "inicio";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = sectionToNav[id];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 h-[var(--header-h)] border-b border-glass-border bg-white transition-micro ${
        scrolled ? "shadow-header" : ""
      }`}
    >
      <div className="container-std flex h-full items-center justify-between gap-4">
        <a href="#inicio" aria-label={`${site.name}, ir al inicio`} className={`interactive origin-left no-underline transition-[scale,opacity] duration-[var(--duration-micro)] hover:opacity-80 ${
            scrolled ? "scale-[0.92]" : ""
          }`}>
          <Logo />
        </a>

        <nav aria-label="Menú principal" className="hidden min-[900px]:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`label-caps border-b-2 py-1.5 no-underline interactive ${
                      isActive
                        ? "border-petrol text-petrol"
                        : "border-transparent text-nav-text hover:text-petrol"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Button href={whatsappUrl()} size="sm" icon={<WhatsAppIcon size={18} />}>
              {copy.headerCta}
            </Button>
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center interactive rounded-[var(--radius)] border border-glass-border text-petrol hover:bg-glass min-[900px]:hidden"
          >
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
      <MobileMenu open={open} active={active} onClose={close} />
    </header>
  );
}
