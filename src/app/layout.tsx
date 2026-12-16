import type { Metadata } from "next";
import { Barlow, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { copy } from "@/data/site";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: copy.metaTitle,
  description: copy.metaDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-UY" className={`${barlow.variable} ${sourceSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Activa las entradas animadas solo si hay JS y no hay prefers-reduced-motion.
            Si MotionProvider no arranca en 4 s, se quita la clase y todo queda visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("anim");setTimeout(function(){if(!d.dataset.motion)d.classList.remove("anim")},4000)})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
