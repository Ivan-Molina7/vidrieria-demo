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
    <html lang="es-UY" className={`${barlow.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
