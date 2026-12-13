import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Devuelve la ruta pública si el archivo existe en /public al compilar;
 * si no, undefined (la UI muestra un placeholder).
 */
export function existingMedia(src: string): string | undefined {
  const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  return fs.existsSync(file) ? src : undefined;
}
