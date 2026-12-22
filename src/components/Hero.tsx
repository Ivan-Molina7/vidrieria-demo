import Image from "next/image";
import { ClipboardCheck, Clock, Phone, Truck } from "lucide-react";
import { copy, heroStats, site, type HeroStat } from "@/data/site";
import { resolveImage } from "@/lib/unsplash";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { WhatsAppIcon } from "./ui/WhatsAppIcon";

const statIcons = { domicilio: Truck, horario: Clock, presupuesto: ClipboardCheck } as const;

/**
 * Tarjeta de vidrio translúcido, deliberadamente discreta para no competir con el h1 y los botones:
 * ícono pequeño en un cuadro de acento, texto chico y fondo más transparente. Móvil: 3 columnas
 * compactas (ícono arriba) y sin backdrop-filter; desde 640px ícono a la izquierda y desde 768px
 * blur leve. Solo microinteracción de color/borde (sin movimiento).
 */
function HeroStatTile({ stat }: { stat: HeroStat }) {
  const Icon = statIcons[stat.icon];
  return (
    <div className="glass-reflection relative flex w-full flex-col items-start gap-2 overflow-hidden rounded-[var(--radius)] border border-white/20 border-t-accent-light/80 bg-ink/55 p-2.5 text-left text-white interactive hover:border-white/40 hover:bg-ink/70 sm:flex-row sm:items-center sm:gap-3 sm:px-3 sm:py-2.5 md:backdrop-blur-sm">
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-[var(--radius)] bg-accent-light text-ink"
      >
        <Icon size={18} strokeWidth={1.75} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-display text-sm font-bold leading-tight sm:text-base">{stat.value}</span>
        <span className="mt-0.5 text-xs leading-snug text-white/85">{stat.label}</span>
      </span>
    </div>
  );
}

export function Hero() {
  // PROVISORIO: si no hay foto real en /public/images/hero.jpg, se usa la de Unsplash.
  const { src, provisional } = resolveImage(site.media.hero, site.media.heroProvisional, 1920);

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[540px] items-end overflow-hidden bg-[linear-gradient(120deg,var(--petrol)_0%,var(--petrol-deep)_60%,var(--ink)_100%)] sm:min-h-[clamp(500px,46vw,660px)] sm:items-center"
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
      {/* Solo móvil: dos paneles de vidrio a lo ancho (mitad superior e inferior), sin blur. Arriba del todo
          están abiertos (la foto se ve nítida) y se cierran en vertical con el scroll, antes de que
          el hero salga de la pantalla. Van detrás del texto. MotionProvider los anima. */}
      <div data-hero-pane="top" aria-hidden="true" className="hero-pane hero-pane-top absolute inset-x-0 top-0 -z-[15] h-1/2" />
      <div data-hero-pane="bottom" aria-hidden="true" className="hero-pane hero-pane-bottom absolute inset-x-0 bottom-0 -z-[15] h-1/2" />
      {/* Degradado solo del lado del texto (abajo en móvil); el resto de la foto queda con su color. */}
      <div aria-hidden="true" className="scrim-hero absolute inset-y-0 left-0 -z-10 w-full sm:w-[min(100%,64rem)]" />
      {/* Solo escritorio: ventana corrediza de vidrio (sin blur). Arriba del todo está fuera del hero,
          a la derecha; con el scroll se desliza de derecha a izquierda y queda ocupando la mitad derecha. */}
      <div data-hero-slide aria-hidden="true" className="hero-slide absolute inset-y-0 right-0 -z-[15] w-1/2" />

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

        {heroStats.length > 0 && (
          <ul
            aria-label="Datos del negocio"
            className="mt-6 grid max-w-[40rem] grid-cols-3 gap-2 sm:mt-8 sm:gap-3"
          >
            {heroStats.map((stat) => (
              <li key={stat.label} data-a className="flex">
                <HeroStatTile stat={stat} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
