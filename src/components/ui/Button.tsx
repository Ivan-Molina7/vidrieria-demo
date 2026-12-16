import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-5 font-display font-semibold text-white no-underline " +
  "interactive motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 " +
  "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-petrol " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0";

type Variant = "primary" | "secondary";

const variants: Record<Variant, string> = {
  primary: "bg-action hover:bg-action-hover disabled:hover:bg-action",
  // Secundario para fondos con foto: contorno blanco y velo oscuro suave.
  secondary: "border-2 border-white bg-black/25 hover:bg-black/40",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 py-2 text-base",
  sm: "min-h-11 py-2 text-base",
};

interface CommonProps {
  size?: Size;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string };
type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined };

/** Único estilo de botón del sitio: mismo radio, altura y color de acción. */
export function Button(props: AnchorProps | NativeButtonProps) {
  const { size = "md", variant = "primary", icon, className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<AnchorProps, keyof CommonProps>;
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...anchorRest}
      >
        {icon}
        {children}
      </a>
    );
  }

  const buttonRest = rest as Omit<NativeButtonProps, keyof CommonProps>;
  return (
    <button type="button" className={classes} {...buttonRest}>
      {icon}
      {children}
    </button>
  );
}
