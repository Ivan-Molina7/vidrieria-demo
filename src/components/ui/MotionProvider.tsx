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
 *  - [data-parallax]     capa de imagen con parallax muy leve (solo escritorio).
 *  - [data-hero-glass]   panel esmerilado del hero que se aclara con el scroll (todo el alto del hero;
 *                        en móvil sin blur). [data-hero-text]: el texto del hero se retrasa levemente.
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

    // Hero (escritorio y móvil): el panel de vidrio se aclara a lo largo de TODO el alto del hero
    // y el texto se retrasa un poco respecto del fondo. En móvil: sin blur y con menos recorrido.
    mm.add({ desktop: MOTION.desktopQuery, mobile: "(max-width: 767px)" }, (ctx) => {
      const desktop = Boolean(ctx.conditions?.desktop);
      gsap.utils.toArray<HTMLElement>("[data-hero-glass]").forEach((glass) => {
        const hero = glass.parentElement as HTMLElement;
        // Desde el primer pixel de scroll hasta que el hero sale por completo de la pantalla.
        const end = () => `+=${Math.round(hero.offsetTop + hero.offsetHeight)}`;
        gsap.to(glass, {
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: hero, start: 0, end, scrub: true, invalidateOnRefresh: true },
        });
        const text = hero.querySelector<HTMLElement>("[data-hero-text]");
        if (text) {
          gsap.to(text, {
            y: () => Math.round(hero.offsetHeight * (desktop ? 0.16 : 0.06)),
            ease: "none",
            scrollTrigger: { trigger: hero, start: 0, end, scrub: true, invalidateOnRefresh: true },
          });
        }
      });
    });

    // Parallax ligado al scroll (escritorio y móvil; en móvil al 60 % de amplitud), solo transform.
    // Cada [data-px] es una capa dentro de un contenedor con overflow-hidden.
    mm.add({ desktop: MOTION.desktopQuery, mobile: "(max-width: 767px)" }, (ctx) => {
      const desktop = Boolean(ctx.conditions?.desktop);
      const { scrub, mobileFactor, rows } = MOTION.parallax;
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
        const amp = Number(layer.dataset.pxAmp) / 100;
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
      });
    });

    // Solo escritorio: parallax de fotos de fondo y barrido de luz.
    mm.add(MOTION.desktopQuery, () => {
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

    const failsafe = window.setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
      mm.revert();
    };
  }, []);

  return null;
}
