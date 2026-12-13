"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { ImagePlaceholder } from "../ui/ImagePlaceholder";

export interface GalleryItem {
  /** Ruta de la foto real, o undefined si todavía es un placeholder. */
  src?: string;
  /** Versión grande para el lightbox (si no se define, se usa `src`). */
  fullSrc?: string;
  alt: string;
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<GalleryItem | null>(null);

  const open = (item: GalleryItem) => {
    setCurrent(item);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={i}
            className="relative aspect-[5/3] overflow-hidden bg-glass shadow-soft"
          >
            {item.src ? (
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`Ampliar: ${item.alt}`}
                className="focus-inset group absolute inset-0 block h-full w-full cursor-zoom-in"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-[scale,opacity] duration-[var(--duration-micro)] ease-[var(--ease-micro)] motion-safe:group-hover:scale-[1.03] motion-reduce:group-hover:opacity-85"
                />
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
