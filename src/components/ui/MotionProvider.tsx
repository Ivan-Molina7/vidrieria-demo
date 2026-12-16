"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Orquesta el movimiento del sitio a partir de atributos de datos (no renderiza nada):
 *  - [data-a]            aparece (fade + 16px) al entrar en pantalla, una sola vez, escalonado.
 *  - [data-a="mask"]     imagen con revelado de máscara suave (solo escritorio).
 *  - [data-parallax]     capa de imagen con parallax muy leve (solo escritorio).
 *  - [data-hero-glass]   panel esmerilado del hero que se aclara con el scroll (solo escritorio).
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

    // --- Efectos ligados al scroll (solo escritorio) ---
    const mm = gsap.matchMedia();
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

      gsap.utils.toArray<HTMLElement>("[data-hero-glass]").forEach((glass) => {
        const hero = glass.parentElement as HTMLElement;
        gsap.to(glass, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            // Posición absoluta de scroll: empieza al primer movimiento y termina
            // cuando se recorrió el 70% del alto del hero.
            start: 0,
            end: () => `+=${Math.round(hero.offsetHeight * 0.7)}`,
            scrub: true,
          },
        });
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
