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
| hero | Jimmy Nilsson Masth | https://unsplash.com/photos/UovTD1dG-lA |
| about | Bob van Aubel | https://unsplash.com/photos/YbPzTyHycS4 |
| vidrios | Jakub Żerdzicki | https://unsplash.com/photos/eit0yNwi_AE |
| aluminio | Annie Spratt | https://unsplash.com/photos/1j0NFW5fZUI |
| mamparas | Sleepline | https://unsplash.com/photos/nvY2UmZI_Vg |
| cortinas | Raisha Nastiti | https://unsplash.com/photos/PTa8b3gw4D4 |
| banda | Dominique Stueben | https://unsplash.com/photos/nrAFl2kORSs |
| contacto | Surinder Singh | https://unsplash.com/photos/DWz1CeK4za0 |
| formulario | Marija Zaric | https://unsplash.com/photos/5OSubEpW9Cg |
| galeria-01 | Zack Yeo | https://unsplash.com/photos/yTnxF9i7144 |
| galeria-02 | Tsuyoshi Kozu | https://unsplash.com/photos/m2QXm3V7mds |
| galeria-03 | Bob van Aubel | https://unsplash.com/photos/WsE66WTJCwE |
| galeria-04 | Suzanne Rushton | https://unsplash.com/photos/a5t48en12Ek |
| galeria-05 | Darin Wicentowich | https://unsplash.com/photos/MWti0Vr2A-M |
| galeria-06 | Emily Wang | https://unsplash.com/photos/6x_u-OHg7gw |
| galeria-07 | Jakub Żerdzicki | https://unsplash.com/photos/8_RxHhvMZz0 |
| galeria-08 | Clay Banks | https://unsplash.com/photos/7Z2OTozIY_0 |
| galeria-09 | Fabian Kleiser | https://unsplash.com/photos/E8fXT092H5o |
| galeria-10 | Jonah Townsley | https://unsplash.com/photos/byNekVgbGj4 |
| galeria-11 | Chandler Cruttenden | https://unsplash.com/photos/9yec6B0CSao |
| galeria-12 | Random Institute | https://unsplash.com/photos/bXRjLeH7zZE |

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

### Fotos provisorias pendientes de reemplazo por fotos reales de Walter

Tercera ronda (tono cálido y humano): hero, "Quiénes somos", los 4 paneles de servicios, la banda
de "Nuestros trabajos" y las 12 fotos de la galería (7 de trabajo real, 5 de resultados) son
PROVISORIAS. Reemplazar con: `hero.jpg`, `local.jpg`, `aluminio-banda.jpg`,
`servicios/{vidrios,aluminio,mamparas,cortinas}.jpg` y `trabajos/trabajo-01.jpg` … `trabajo-12.jpg`.
Sin logos, marcas ni texto visibles. Nota: el hero (UovTD1dG-lA) muestra un taladro con marca
apenas visible; al ser provisorio, se cambia con la foto real.

Registro de descargas (regla de Unsplash): `node scripts/fetch-unsplash.mjs --track`. Si la API
responde 403 por límite de uso, repetir pasados unos minutos (guarda el avance en cada paso).

## Pendiente de confirmar con el cliente

La **ciudad** (Montevideo) y la **ubicación exacta**. El mapa de la parte baja es un iframe de
Google Maps por búsqueda de la dirección "Aries 3358, Montevideo, Uruguay" (sin clave de API).

### Fotos provisorias pendientes de reemplazo por fotos reales

Hero, "Quiénes somos" y los paneles de servicios (vidrios, aluminio y mamparas) reutilizan fotos
de la galería (PROVISORIO). Reemplazar con: `hero.jpg`, `local.jpg` y
`servicios/{vidrios,aluminio,mamparas,cortinas}.jpg`. Sin logos, marcas ni texto visibles.
