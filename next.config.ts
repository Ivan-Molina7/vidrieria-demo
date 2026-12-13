import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Exportación estática: sin servidor de optimización de imágenes.
    // Optimice los archivos de /public/images antes de subirlos (ver README).
    unoptimized: true,
    // PROVISORIO: fotos de Unsplash por hotlink (ver src/data/site.ts).
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
