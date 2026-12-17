import type { ReactNode } from "react";

interface Props {
  id: string;
  as?: "h2" | "h3";
  /** Barrita de acento de 40×3px debajo del título. */
  bar?: boolean;
  /** Sobre fondo oscuro: título blanco en vez de petróleo. */
  light?: boolean;
  /** La barrita se dibuja con el scroll (0 → 100 % de su ancho). Requiere `bar`. */
  drawBar?: boolean;
  /** Desplazamiento muy leve del titular respecto del fondo (solo escritorio). */
  drift?: boolean;
  className?: string;
  children: ReactNode;
}

export function SectionTitle({
  id,
  as: Tag = "h2",
  bar = false,
  light = false,
  drawBar = false,
  drift = false,
  className = "",
  children,
}: Props) {
  return (
    <>
      <Tag id={id} data-drift={drift ? "" : undefined} className={`${light ? "text-white" : "text-petrol"} ${className}`}>
        {children}
      </Tag>
      {bar && (
        <span
          aria-hidden="true"
          data-bar={drawBar ? "" : undefined}
          className="mt-3 block h-[3px] w-10 origin-left rounded-[var(--radius-sm)] bg-petrol"
        />
      )}
    </>
  );
}
