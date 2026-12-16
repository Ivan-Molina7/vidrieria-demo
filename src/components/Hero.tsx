import Image from "next/image";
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
      className="on-dark relative isolate flex min-h-[480px] items-center overflow-hidden bg-[linear-gradient(120deg,var(--petrol)_0%,var(--petrol-deep)_60%,var(--ink)_100%)] sm:h-[clamp(420px,38vw,560px)] sm:min-h-0"
    >
      {src ? (
        /* PROVISORIO: foto de Tsuyoshi Kozu en Unsplash (id m2QXm3V7mds, galeria-07), reutilizada.
           Crédito completo en src/data/site.ts y public/images/README.md. */
        <Image
          src={src}
          alt={provisional ? provisional.alt : `${site.name}, Montevideo`}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
      ) : (
        <div aria-hidden="true" className="glass-reflection absolute inset-0 -z-20" />
      )}
      {/* Panel de vidrio esmerilado: blur estático; MotionProvider solo anima su opacidad
          (borroso → nítido con el scroll). Solo escritorio y con movimiento permitido. */}
      <div data-hero-glass aria-hidden="true" className="hero-glass absolute inset-0 -z-[15]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ink/75 sm:bg-transparent sm:bg-[linear-gradient(to_right,color-mix(in_srgb,var(--ink)_82%,transparent)_0%,color-mix(in_srgb,var(--ink)_74%,transparent)_45%,color-mix(in_srgb,var(--ink)_25%,transparent)_100%)]"
      />
      <div data-sweep aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
        <div className="sweep-band" />
      </div>

      <div data-hero-text className="container-std pb-6 pt-14 sm:pt-12">
        <div className="max-w-[34rem]">
          <h1 id="hero-title" className="text-white">
            {copy.h1}
          </h1>
          <p className="mt-4 max-w-[28rem] text-lg font-semibold leading-snug text-white">
            {copy.subtitle}
          </p>
          <Button
            href={whatsappUrl()}
            icon={<WhatsAppIcon />}
            className="focus-light mt-7 w-full sm:w-auto"
          >
            {copy.heroCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
