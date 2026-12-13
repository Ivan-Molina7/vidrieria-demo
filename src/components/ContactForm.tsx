"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { buildQuoteMessage, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

type Errors = Partial<Record<"name" | "phone", string>>;

const field =
  "transition-micro mt-1.5 h-12 w-full rounded-[var(--radius)] border border-transparent bg-white px-4 text-base text-ink hover:border-glass-border " +
  "placeholder:text-muted aria-[invalid=true]:border-error-border-on-dark";
const labelCls = "block text-base font-semibold text-white";
const errorCls = "error-msg mt-1.5 text-base font-semibold text-error-on-dark";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "");

    const next: Errors = {};
    if (!name.trim()) next.name = "Escriba su nombre para que sepamos cómo llamarlo.";
    if (phone.replace(/\D/g, "").length < 6)
      next.phone = "Escriba un teléfono válido para poder responderle.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = next.name ? "name" : "phone";
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const url = whatsappUrl(buildQuoteMessage({ name, phone, need, message }));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 text-left">
      <p className="mb-4 text-base text-white">
        Los campos con <span aria-hidden="true">*</span>
        <span className="sr-only">asterisco</span> son obligatorios.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={labelCls}>
            Nombre completo <span aria-hidden="true">*</span>
          </label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "f-name-error" : undefined}
            className={field}
          />
          {errors.name && (
            <p id="f-name-error" role="alert" className={errorCls}>
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="f-phone" className={labelCls}>
            Teléfono <span aria-hidden="true">*</span>
          </label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "f-phone-error" : undefined}
            className={field}
          />
          {errors.phone && (
            <p id="f-phone-error" role="alert" className={errorCls}>
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="f-need" className={labelCls}>
          ¿Qué necesita?
        </label>
        <select id="f-need" name="need" defaultValue="" className={`${field} cursor-pointer`}>
          <option value="">Seleccione una opción</option>
          {site.needs.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="f-message" className={labelCls}>
          Mensaje
        </label>
        <textarea
          id="f-message"
          name="message"
          rows={4}
          className={`${field} h-auto min-h-28 py-3`}
        />
      </div>

      <div className="mt-7 flex justify-center">
        <Button type="submit" icon={<WhatsAppIcon />} className="focus-light w-full sm:w-auto">
          Enviar por WhatsApp
        </Button>
      </div>

      {sentUrl && (
        <div
          role="status"
          className="error-msg mt-6 rounded-[var(--radius)] border border-glass-border bg-white p-4 text-left text-base text-ink"
        >
          <p className="font-semibold">Su consulta está lista en WhatsApp.</p>
          <p className="mt-1 text-body">
            Solo falta tocar «Enviar» en WhatsApp para que Walter reciba su mensaje. Si no se
            abrió,{" "}
            <a
              href={sentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link font-semibold text-petrol"
            >
              ábralo desde aquí
            </a>{" "}
            o llame al{" "}
            <a href={site.phone.href} className="link font-semibold text-petrol">
              {site.phone.display}
            </a>
            .
          </p>
        </div>
      )}
    </form>
  );
}
