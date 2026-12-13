import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

/** Barra fija inferior solo en móvil (<640px). */
export function StickyContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-glass-border bg-white px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-sticky sm:hidden">
      <Button href={site.phone.href} icon={<Phone size={18} strokeWidth={1.75} />}>
        Llamar
      </Button>
      <Button href={whatsappUrl()} icon={<WhatsAppIcon size={18} />}>
        WhatsApp
      </Button>
    </div>
  );
}
