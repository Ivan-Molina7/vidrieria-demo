"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MOTION } from "@/lib/motion";
import { X } from "lucide-react";
import { ImagePlaceholder } from "../ui/ImagePlaceholder";
import { ParallaxLayer } from "../ui/ParallaxLayer";

export interface GalleryItem {
  /** Ruta de la foto real, o undefined si todavía es un placeholder. */
  src?: string;
  /** Versión grande para el lightbox (si no se define, se usa `src`). */
  fullSrc?: string;
  alt: string;
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState<GalleryItem | null>(null);

  const open = (item: GalleryItem) => {
    setCurrent(item);
    dialogRef.current?.showModal();
  };

  // Foco rotativo: una sola foto a la vez hace un zoom lento (solo `scale`, ver globals.css) y
  // cada 4,5 s pasa a otra. Solo corre con la galería visible y sin prefers-reduced-motion.
  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia(MOTION.reducedQuery).matches) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-photo]"));
    if (cards.length < 2) return;

    // Recorrido salteado (paso 5, coprimo con 12) para que no se lea como un barrido en orden.
    const step = 5;
    let index = -1;
    let timer: number | undefined;

    const focusNext = () => {
      if (document.hidden) return;
      cards[index]?.removeAttribute("data-focus");
      index = (index + step) % cards.length;
      cards[index].setAttribute("data-focus", "true");
    };
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
      cards.forEach((c) => c.removeAttribute("data-focus"));
      index = -1;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && timer === undefined) {
          focusNext();
          timer = window.setInterval(focusNext, 4500);
        } else if (!entry.isIntersecting) {
          stop();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(list);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <>
      <ul ref={listRef} className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={i}
            data-a="mask"
            data-photo={item.src ? "" : undefined}
            className="lift relative aspect-[5/3] overflow-hidden bg-glass shadow-soft"
          >
            {item.src ? (
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`Ampliar: ${item.alt}`}
                className="focus-inset group absolute inset-0 block h-full w-full cursor-zoom-in"
              >
                {/* Sin escala de entrada: la foto en foco ya hace su zoom lento. */}
                <ParallaxLayer amp={10} scale={false} row>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="zoom-img object-cover"
                  />
                </ParallaxLayer>
                <span aria-hidden="true" className="shine" />
              </button>
            ) : (
              <ImagePlaceholder label="Foto de trabajo" />
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Foto ampliada"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="lightbox m-auto max-h-[92vh] w-[min(92vw,1100px)] overflow-visible bg-transparent p-0"
      >
        {current?.src && (
          <div className="relative">
            <Image
              src={current.fullSrc ?? current.src}
              alt={current.alt}
              width={1600}
              height={1067}
              sizes="92vw"
              className="max-h-[88vh] w-full object-contain"
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar foto"
              className="focus-inset interactive absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius)] bg-white text-ink shadow-soft hover:bg-glass"
            >
              <X size={20} strokeWidth={1.75} />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
