import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Size = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-action px-5 font-display font-semibold text-white no-underline " +
  "interactive motion-safe:hover:-translate-y-px hover:bg-action-hover motion-safe:active:translate-y-0 " +
  "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-petrol " +
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:bg-action";

const sizes: Record<Size, string> = {
  md: "min-h-12 py-2 text-base",
  sm: "min-h-11 py-2 text-base",
};

interface CommonProps {
  size?: Size;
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
  const { size = "md", icon, className = "", children, ...rest } = props;
  const classes = `${base} ${sizes[size]} ${className}`;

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
