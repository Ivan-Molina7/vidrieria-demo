import { site } from "@/data/site";

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  need: string;
  message: string;
}

/** Arma el mensaje que se envía por WhatsApp desde el formulario. */
export function buildQuoteMessage({ name, phone, need, message }: QuoteRequest): string {
  const lines = [
    `Hola, soy ${name.trim()}.`,
    `Mi teléfono: ${phone.trim()}`,
    need ? `Necesito: ${need}` : "",
    message.trim() ? `Mensaje: ${message.trim()}` : "",
    "Quisiera pedir un presupuesto.",
  ];
  return lines.filter(Boolean).join("\n");
}
