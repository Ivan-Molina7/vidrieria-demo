"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);
// En móvil, la barra de direcciones cambia el alto de la ventana: no recalcular por eso.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Orquesta el movimiento del sitio a partir de atributos de datos (no renderiza nada):
 *  - [data-a]            aparece (fade + 16px) al entrar en pantalla, una sola vez, escalonado.
 *  - [data-a="mask"]     imagen con revelado de máscara suave (solo escritorio).
 *  - [data-parallax]     capa de imagen con parallax muy leve (solo escritorio; heredado, lo usa el formulario).
 *  - [data-px]           capa de imagen con parallax y escala ligados al scroll (escritorio y móvil al 60 %).
 *  - [data-bar] / [data-drift]  línea de título que se dibuja con el scroll / titulares con deriva leve (escritorio).
 *  - [data-hero-slide]   hero, solo escritorio: ventana corrediza de vidrio que entra de derecha a izquierda
 *                        y queda ocupando la mitad derecha del hero (termina al 60 % del hero).
 *  - [data-hero-pane]    hero, solo móvil: dos paneles de vidrio (arriba/abajo, sin blur) que se cierran con el scroll.
 *                        [data-hero-text]: el texto del hero se retrasa levemente.
 *  - [data-sweep]        barrido de luz tenue en secciones oscuras (solo escritorio).
 *
 * El HTML sale visible. Un script en <head> añade la clase `anim` a <html> (si no hay
 * prefers-reduced-motion) y el CSS oculta lo pendiente de animar; si algo falla, la clase se quita.
 */
export function MotionProvider() {
  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia(MOTION.reducedQuery);
    if (reduced.matches) {
      html.classList.remove("anim");
      html.dataset.motion = "off";
      return;
    }
    html.dataset.motion = "on";

    // --- Entradas escalonadas (una sola vez) ---
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-a]")).filter(
      (el) => el.dataset.a !== "in",
    );
    const reveal = (els: HTMLElement[]) => {
      const desktop = window.matchMedia(MOTION.desktopQuery).matches;
      const masks = els.filter((el) => desktop && el.dataset.a === "mask");
      const plain = els.filter((el) => !masks.includes(el));
      const done = (el: Element) => {
        (el as HTMLElement).dataset.a = "in";
        gsap.set(el, { clearProps: "all" });
      };
      if (plain.length) {
        gsap.fromTo(
          plain,
          { opacity: 0, y: desktop ? MOTION.distance : 0 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION.duration.base,
            ease: MOTION.ease,
            stagger: MOTION.stagger,
            onComplete: () => plain.forEach(done),
          },
        );
      }
      if (masks.length) {
        gsap.fromTo(
          masks,
          { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: MOTION.duration.long,
            ease: MOTION.ease,
            stagger: MOTION.stagger,
            onComplete: () => masks.forEach(done),
          },
        );
      }
    };

    const pending = new Set<HTMLElement>();
    let queued = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          pending.add(entry.target as HTMLElement);
        });
        if (queued || pending.size === 0) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          const batch = targets.filter((el) => pending.has(el));
          pending.clear();
          reveal(batch);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));

    // --- Efectos ligados al scroll ---
    const mm = gsap.matchMedia();

    // Hero (escritorio y móvil): dos paneles de vidrio (sin blur) que arriba del todo están abiertos,
    // fuera del hero, y se cierran en vertical con el scroll. Terminan de cerrarse cuando se fue
    // el 60 % del hero, para que el efecto se note antes de que salga de la pantalla. El texto
    // se retrasa un poco respecto del fondo (todo el recorrido del hero).
    mm.add({ desktop: MOTION.desktopQuery, mobile: "(max-width: 767px)" }, (ctx) => {
      const desktop = Boolean(ctx.conditions?.desktop);
      gsap.utils.toArray<HTMLElement>("[data-hero-text]").forEach((text) => {
        const hero = text.closest("section") as HTMLElement;
        const full = () => `+=${Math.round(hero.offsetTop + hero.offsetHeight)}`;
        const closed = () => `+=${Math.round((hero.offsetTop + hero.offsetHeight) * MOTION.heroCloseAt)}`;
        // Escritorio: sin persianas; una ventana corrediza que entra de derecha a izquierda y termina
        // ocupando la mitad derecha del hero (pegada al borde, sin hueco a la derecha).
        const slide = hero.querySelector<HTMLElement>("[data-hero-slide]");
        if (desktop && slide) {
          gsap.fromTo(
            slide,
            { x: () => Math.round(hero.offsetWidth * 0.5) },
            {
              x: 0,
              ease: "none",
              scrollTrigger: {
                trigger: hero,
                start: 0,
                end: closed,
                scrub: MOTION.parallax.scrub,
                invalidateOnRefresh: true,
              },
            },
          );
        }
        if (!desktop) hero.querySelectorAll<HTMLElement>("[data-hero-pane]").forEach((pane) => {
          const sign = pane.dataset.heroPane === "top" ? -1 : 1;
          gsap.fromTo(
            pane,
            { y: () => sign * Math.round(hero.offsetHeight * 0.5) },
            {
              y: 0,
              ease: "none",
              scrollTrigger: { trigger: hero, start: 0, end: closed, scrub: true, invalidateOnRefresh: true },
            },
          );
        });
        gsap.to(text, {
          y: () => Math.round(hero.offsetHeight * (desktop ? 0.16 : 0.06)),
          ease: "none",
          scrollTrigger: { trigger: hero, start: 0, end: full, scrub: true, invalidateOnRefresh: true },
        });
      });
    });

    // Parallax ligado al scroll (escritorio y móvil; en móvil al 60 % de amplitud), solo transform.
    // Cada [data-px] es una capa dentro de un contenedor con overflow-hidden.
    mm.add({ desktop: MOTION.desktopQuery, mobile: "(max-width: 767px)" }, (ctx) => {
      const desktop = Boolean(ctx.conditions?.desktop);
      const { scrub, mobileFactor, scaleFrom, rows } = MOTION.parallax;
      const k = desktop ? 1 : mobileFactor;

      // Velocidad por fila de la galería: cuenta las filas por su posición vertical.
      const rowFactor = (layer: HTMLElement) => {
        const li = layer.closest("li");
        const list = li?.parentElement;
        if (!li || !list) return 1;
        const tops = Array.from(new Set(Array.from(list.children).map((c) => (c as HTMLElement).offsetTop))).sort(
          (a, b) => a - b,
        );
        return rows[Math.max(0, tops.indexOf(li.offsetTop)) % rows.length];
      };

      gsap.utils.toArray<HTMLElement>("[data-px]").forEach((layer) => {
        const box = layer.parentElement;
        if (!box) return;
        const amp = Number(desktop && layer.dataset.pxAmpDesktop ? layer.dataset.pxAmpDesktop : layer.dataset.pxAmp) / 100;
        const travel = () =>
          Math.round(box.offsetHeight * amp * k * (layer.hasAttribute("data-px-row") ? rowFactor(layer) : 1));
        gsap.fromTo(
          layer,
          { y: () => -travel() },
          {
            y: () => travel(),
            ease: "none",
            scrollTrigger: {
              trigger: box,
              start: "top bottom",
              end: "bottom top",
              scrub: desktop ? scrub : true,
              invalidateOnRefresh: true,
            },
          },
        );

        // Escala de entrada ligada al scroll: 1.06 → 1 mientras la imagen sube hasta el tercio superior.
        if (layer.hasAttribute("data-px-scale")) {
          gsap.fromTo(
            layer,
            { scale: scaleFrom },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: box, start: "top bottom", end: "top 30%", scrub: desktop ? scrub : true },
            },
          );
        }
      });
    });

    // Línea bajo el título: se dibuja con el scroll (0 → 100 % de su ancho). Escritorio y móvil.
    gsap.utils.toArray<HTMLElement>("[data-bar]").forEach((bar) => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: bar, start: "top 92%", end: "top 62%", scrub: MOTION.parallax.scrub },
        },
      );
    });

    // Solo escritorio: titulares con un desplazamiento mínimo respecto del fondo, y barrido de luz.
    mm.add(MOTION.desktopQuery, () => {
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((title) => {
        const d = MOTION.parallax.drift;
        gsap.fromTo(
          title,
          { y: d },
          {
            y: -d,
            ease: "none",
            scrollTrigger: {
              trigger: title.closest("section") ?? title,
              start: "top bottom",
              end: "bottom top",
              scrub: MOTION.parallax.scrub,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((layer) => {
        gsap.fromTo(
          layer,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: layer.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-sweep]").forEach((sweep) => {
        const band = sweep.firstElementChild;
        if (!band) return;
        gsap.fromTo(
          band,
          { xPercent: -120 },
          {
            xPercent: 280,
            ease: "none",
            scrollTrigger: {
              trigger: sweep.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    // Los acordeones (FAQ) cambian el alto de la página al abrirse: se recalculan los ScrollTrigger
    // cuando termina la transición, para que las secciones de abajo no queden con medidas viejas.
    let toggleTimer = 0;
    const onToggle = (e: Event) => {
      if (!(e.target as HTMLElement).matches?.("details")) return;
      window.clearTimeout(toggleTimer);
      toggleTimer = window.setTimeout(
        () => ScrollTrigger.refresh(),
        MOTION.duration.short * 1000 + 60,
      );
    };
    document.addEventListener("toggle", onToggle, true);

    const failsafe = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(toggleTimer);
      document.removeEventListener("toggle", onToggle, true);
      io.disconnect();
      mm.revert();
    };
  }, []);

  return null;
}
