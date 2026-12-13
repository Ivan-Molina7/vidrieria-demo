# Vidriería Walter Barreto

Sitio estático (Next.js + TypeScript + Tailwind). Todos los datos del negocio están en `src/data/site.ts`.

```bash
npm run dev     # desarrollo
npm run build   # genera la carpeta out/ (sitio estático)
npm run lint
```

> **PROVISORIO:** todas las imágenes (hero, Quiénes somos, servicios, franja de aluminio, galería, contacto y fondo del formulario) son fotos genéricas de Unsplash. Sustitúyalas por fotos reales del cliente antes de publicar. Créditos y pasos en `public/images/README.md`.

## Sustituir fotos y logo

Copie los archivos a `public/images/` con estos nombres y vuelva a compilar. Si el archivo existe se usa; si no, se muestra un placeholder.

| Archivo | Dónde se usa |
|---|---|
| `hero.jpg` | Fondo del hero |
| `local.jpg` | Foto del local (Quiénes somos y Contacto) |
| `aluminio-banda.jpg` | Fondo de la franja de aluminio |
| `formulario.jpg` | Fondo de la franja del formulario |
| `servicios/vidrios.jpg`, `aluminio.jpg`, `mamparas.jpg`, `cortinas.jpg` | Tarjetas de servicios (proporción 8:5) |
| `trabajos/trabajo-01.jpg` … `trabajo-12.jpg` | Galería (proporción 5:3) |

Optimice las imágenes antes de subirlas (exportación estática, sin optimizador de Next).

**Logo:** copie el archivo a `public/images/` y defina `logo: "/images/su-logo.svg"` en `src/data/site.ts`.

## Datos pendientes del cliente

Horario, email, redes sociales, zona de cobertura / colocaciones a domicilio, confirmar la ciudad (Montevideo), logo, fotos de trabajos, del local y del vehículo. Al completarlos en `site.ts`, la UI muestra esas líneas automáticamente.
# vidreria-demo
