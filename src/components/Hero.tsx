import Image from "next/image";
import { Phone } from "lucide-react";
import { copy, site } from "@/data/site";
import { resolveImage } from "@/lib/unsplash";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

export function Hero() {
  // PROVISORIO: si no hay foto real en /public/images/hero.jpg, se usa la de Unsplash.
  const { src, provisional } = resolveImage(site.media.hero, site.media.heroProvisional, 1920);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[540px] items-end overflow-hidden bg-[linear-gradient(120deg,var(--petrol)_0%,var(--petrol-deep)_60%,var(--ink)_100%)] sm:h-[clamp(500px,46vw,660px)] sm:min-h-0 sm:items-center"
    >
      {src ? (
        /* Foto real en /public/images/hero.jpg; si faltara, cae a la provisoria de Unsplash
           (crédito en src/data/site.ts y public/images/README.md). */
        <Image
          src={src}
          alt={
            provisional
              ? provisional.alt
              : "Vidriero arrodillado colocando una puerta corrediza de aluminio y vidrio en el patio de una casa"
          }
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[65%_50%]"
        />
      ) : (
        <div aria-hidden="true" className="glass-reflection absolute inset-0 -z-20" />
      )}
      {/* Panel de vidrio esmerilado: blur estático; MotionProvider solo anima su opacidad
          (borroso → nítido con el scroll). Solo escritorio y con movimiento permitido. */}
      <div data-hero-glass aria-hidden="true" className="hero-glass absolute inset-0 -z-[15]" />
      {/* Móvil: dos paneles de vidrio a lo ancho (mitad superior e inferior) que se separan en
          vertical con el scroll, proporcional al alto del hero. Van detrás del texto. */}
      <div data-hero-pane="top" aria-hidden="true" className="hero-pane hero-pane-top absolute inset-x-0 top-0 -z-[15] h-1/2" />
      <div data-hero-pane="bottom" aria-hidden="true" className="hero-pane hero-pane-bottom absolute inset-x-0 bottom-0 -z-[15] h-1/2" />
      {/* Degradado solo del lado del texto (abajo en móvil); el resto de la foto queda con su color. */}
      <div aria-hidden="true" className="scrim-hero absolute inset-y-0 left-0 -z-10 w-full sm:w-[min(100%,64rem)]" />
      <div data-sweep aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
        <div className="sweep-band" />
      </div>

      <div data-hero-text className="container-std pb-10 pt-14 sm:py-12">
        <div className="max-w-[40rem]">
          <h1
            id="hero-title"
            className="text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.04] tracking-[-0.01em] text-white"
          >
            {copy.h1}
          </h1>
          <p className="mt-5 max-w-[32rem] text-lg font-medium leading-snug text-white sm:text-xl">
            {copy.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={whatsappUrl()}
              icon={<WhatsAppIcon />}
              className="focus-light w-full sm:w-auto"
            >
              {copy.heroCta}
            </Button>
            <Button
              href={site.phone.href}
              variant="secondary"
              icon={<Phone size={20} strokeWidth={1.75} />}
              className="focus-light w-full sm:w-auto"
            >
              {copy.heroCallCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
