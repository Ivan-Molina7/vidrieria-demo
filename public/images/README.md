# Imágenes del sitio

## ⚠️ PROVISORIO — fotos de Unsplash

**Todas** las imágenes que hoy se ven en el sitio (hero, "Quiénes somos", las 4 tarjetas de
servicios, la franja de aluminio, la galería "Nuestros trabajos", el contacto y el fondo del
formulario) son **provisorias**: fotos genéricas de [Unsplash](https://unsplash.com/?utm_source=vidrieria_punta_de_rieles&utm_medium=referral)
cargadas por hotlink. **No son del negocio ni de sus trabajos y deben sustituirse por fotos
reales del cliente antes de publicar.** La galería puede repetir fotos de la misma serie de
búsqueda si hace falta.

- Datos generados por `scripts/fetch-unsplash.mjs` en `src/data/unsplash-photos.json`
  (solo datos públicos; la clave `UNSPLASH_ACCESS_KEY` vive en `.env.local`, ignorado por Git).
- Se llamó al endpoint de descarga (`download_location`) de cada foto usada.
- **Crédito:** por decisión del dueño del proyecto, el diseño NO muestra el nombre del fotógrafo
  ni enlaces a Unsplash. El crédito está en el `alt` de cada imagen (descriptivo, sin nombrar al
  fotógrafo), en comentarios junto a cada imagen en el código, en `src/data/site.ts` y en la
  tabla de abajo. Ojo: las pautas de la API de Unsplash piden atribución visible; con fotos
  reales del cliente ese punto deja de aplicar.

### Créditos (PROVISORIO)

| Espacio | Autor (Unsplash) | Foto |
|---|---|---|
| hero (reutiliza galeria-07) | Tsuyoshi Kozu | https://unsplash.com/photos/m2QXm3V7mds |
| about (reutiliza galeria-02) | Smart Renovations | https://unsplash.com/photos/vkIgPbAIcoE |
| vidrios (reutiliza galeria-06) | Clay Banks | https://unsplash.com/photos/7Z2OTozIY_0 |
| aluminio (reutiliza galeria-08) | Emily Wang | https://unsplash.com/photos/6x_u-OHg7gw |
| mamparas (reutiliza galeria-01) | Lotus Design N Print | https://unsplash.com/photos/Dk_o7KQyGkI |
| cortinas | engin akyurt | https://unsplash.com/photos/a-close-up-of-a-window-with-white-blinds-G_HbqSNhYzo |
| banda | Alex Perz | https://unsplash.com/photos/sliding-door-beside-wall-ysgELOy_t0c |
| contacto | Surinder Singh | https://unsplash.com/photos/exterior-view-of-a-small-shop-with-large-display-windows-DWz1CeK4za0 |
| formulario | Marija Zaric | https://unsplash.com/photos/a-window-with-a-reflection-of-a-tree-in-it-5OSubEpW9Cg |
| galeria-01 | Lotus Design N Print | https://unsplash.com/photos/a-bathroom-with-a-large-white-bathtub-next-to-a-walk-in-shower-Dk_o7KQyGkI |
| galeria-02 | Smart Renovations | https://unsplash.com/photos/a-modern-bathroom-with-shower-and-bathtub-vkIgPbAIcoE |
| galeria-03 | Suzanne Rushton | https://unsplash.com/photos/a-bathroom-with-a-shower-toilet-and-sink-a5t48en12Ek |
| galeria-04 | Christian Mackie | https://unsplash.com/photos/white-ceramic-sink-6BJu73-UJpg |
| galeria-05 | Christian Mackie | https://unsplash.com/photos/a-bathroom-with-two-sinks-and-a-large-mirror-yb9b2wbhxG4 |
| galeria-06 | Clay Banks | https://unsplash.com/photos/two-wooden-vanities-with-oval-mirrors-and-gold-fixtures-7Z2OTozIY_0 |
| galeria-07 | Tsuyoshi Kozu | https://unsplash.com/photos/modern-glass-doors-overlooking-trees-and-buildings-m2QXm3V7mds |
| galeria-08 | Emily Wang | https://unsplash.com/photos/closed-glass-windows-showing-gray-concrete-building-6x_u-OHg7gw |
| galeria-09 | Wilhelm Gunkel | https://unsplash.com/photos/black-framed-glass-window-on-gray-concrete-wall-WhWyHsj9ULQ |
| galeria-10 | Jonah Townsley | https://unsplash.com/photos/glass-railing-with-exit-sign-byNekVgbGj4 |
| galeria-11 | Craig Lovelidge | https://unsplash.com/photos/a-hallway-with-glass-walls-and-a-clock-on-the-wall--2Khf-1qoCA |
| galeria-12 | Trista Le | https://unsplash.com/photos/modern-black-storefront-with-open-glass-doors-PyHrr8nZXvs |

### Cómo reemplazarlas por fotos reales

Copie el archivo con el nombre indicado en esta carpeta y vuelva a compilar (`npm run build`).
Si el archivo existe, se usa **en lugar de** la provisoria.

| Archivo | Reemplaza |
|---|---|
| `hero.jpg` | Hero |
| `local.jpg` | Foto del local (Quiénes somos y Contacto) |
| `servicios/vidrios.jpg`, `aluminio.jpg`, `mamparas.jpg`, `cortinas.jpg` | Tarjetas de servicios (8:5) |
| `aluminio-banda.jpg` | Fondo de la franja de aluminio (ancho completo) |
| `trabajos/trabajo-01.jpg` … `trabajo-12.jpg` | Galería (5:3) |
| `formulario.jpg` | Fondo del formulario (ancho completo) |

Cuando todas estén reemplazadas, puede quitar `provisional` y los campos `*Provisional` de
`src/data/site.ts`, el archivo `src/data/unsplash-photos.json`, el script
`scripts/fetch-unsplash.mjs` y el host de Unsplash en `next.config.ts`.

## Pendiente de confirmar con el cliente

La **ciudad** (Montevideo) y la **ubicación exacta**. El mapa de la parte baja es un iframe de
Google Maps por búsqueda de la dirección "Aries 3358, Montevideo, Uruguay" (sin clave de API).

### Fotos provisorias pendientes de reemplazo por fotos reales

Hero, "Quiénes somos" y los paneles de servicios (vidrios, aluminio y mamparas) reutilizan fotos
de la galería (PROVISORIO). Reemplazar con: `hero.jpg`, `local.jpg` y
`servicios/{vidrios,aluminio,mamparas,cortinas}.jpg`. Sin logos, marcas ni texto visibles.
