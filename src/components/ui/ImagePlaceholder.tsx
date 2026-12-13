import { ImageIcon } from "lucide-react";

interface Props {
  label: string;
  className?: string;
}

/**
 * Placeholder prolijo para fotos pendientes. Llena a su contenedor
 * (el contenedor define la proporción).
 */
export function ImagePlaceholder({ label, className = "" }: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`glass-pattern relative flex h-full w-full flex-col items-center justify-center gap-2 bg-placeholder-bg px-4 text-center text-placeholder-text ${className}`}
    >
      <ImageIcon size={28} strokeWidth={1.75} aria-hidden="true" />
      <span className="text-[0.8125rem] font-semibold">{label}</span>
    </div>
  );
}
