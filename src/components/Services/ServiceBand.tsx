import type { ReactNode } from "react";
import { SectionTitle } from "../ui/SectionTitle";

interface Props {
  titleId: string;
  title: string;
  text: string;
  icon?: ReactNode;
  /** Nivel de título (h2 por defecto). */
  as?: "h2" | "h3";
  /** Sobre una foto con overlay oscuro: textos e icono en blanco. */
  light?: boolean;
}

/** Cabecera de franja: icono de línea de 48px + H3 + párrafo corto. */
export function ServiceBand({ titleId, title, text, icon, as = "h2", light = false }: Props) {
  return (
    <div className="container-std">
      <div data-a className="flex items-start gap-5">
        {icon && (
          <span aria-hidden="true" className={`mt-1 shrink-0 ${light ? "text-white" : "text-petrol"}`}>
            {icon}
          </span>
        )}
        <div>
          <SectionTitle id={titleId} as={as} light={light} drift>
            {title}
          </SectionTitle>
          <p className={`mt-2 max-w-[60ch] text-base ${light ? "text-white" : ""}`}>{text}</p>
        </div>
      </div>
    </div>
  );
}
