import type { ReactNode } from "react";

interface Props {
  id: string;
  as?: "h2" | "h3";
  /** Barrita de acento de 40×3px debajo del título. */
  bar?: boolean;
  /** Sobre fondo oscuro: título blanco en vez de petróleo. */
  light?: boolean;
  className?: string;
  children: ReactNode;
}

export function SectionTitle({
  id,
  as: Tag = "h2",
  bar = false,
  light = false,
  className = "",
  children,
}: Props) {
  return (
    <>
      <Tag id={id} className={`${light ? "text-white" : "text-petrol"} ${className}`}>
        {children}
      </Tag>
      {bar && <span aria-hidden="true" className="mt-3 block h-[3px] w-10 rounded-[var(--radius-sm)] bg-petrol" />}
    </>
  );
}
