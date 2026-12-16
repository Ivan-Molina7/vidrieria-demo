/**
 * Script local de UNA SOLA VEZ (no forma parte de la web ni del build).
 * PROVISORIO: las fotos que elige se reemplazan por fotos reales del cliente.
 *
 * Busca fotos en la API oficial de Unsplash y guarda SOLO datos públicos
 * (id, URL original para hotlink, autor, enlaces) en src/data/unsplash-photos.json.
 * La clave UNSPLASH_ACCESS_KEY se lee de .env.local y nunca se escribe en ningún
 * archivo ni se expone al navegador.
 *
 *   node scripts/fetch-unsplash.mjs           # 1) busca y guarda (sin registrar descargas)
 *   node scripts/fetch-unsplash.mjs --track   # 2) registra la descarga de las fotos aún no registradas
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

process.loadEnvFile(".env.local");
const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) {
  console.error("Falta UNSPLASH_ACCESS_KEY en .env.local");
  process.exit(1);
}

const API = "https://api.unsplash.com";
const OUT = path.join("src", "data", "unsplash-photos.json");
const UTM = "utm_source=vidrieria_punta_de_rieles&utm_medium=referral";
const headers = { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" };

/** slot -> consulta de búsqueda (en inglés rinde mejor en Unsplash). */
const SLOTS = {
  hero: "glazier glass installation",
  about: "shop storefront glass door",
  vidrios: "mirror glass interior",
  aluminio: "aluminium window frame",
  mamparas: "glass shower enclosure bathroom",
  cortinas: "window roller blinds",
  banda: "aluminium sliding door glass",
  contacto: "small shop street corner building",
  formulario: "tree reflection glass window",
};

/** IDs elegidos a mano tras revisar los resultados (tienen prioridad sobre la búsqueda). */
const FIXED = {
  // Tercera ronda: tono cálido y humano (personas trabajando, entorno de trabajo real).
  hero: "UovTD1dG-lA",
  about: "YbPzTyHycS4",
  vidrios: "eit0yNwi_AE",
  aluminio: "1j0NFW5fZUI",
  mamparas: "nvY2UmZI_Vg",
  cortinas: "PTa8b3gw4D4",
  banda: "nrAFl2kORSs",
  formulario: "5OSubEpW9Cg",
  contacto: "DWz1CeK4za0",
};

/**
 * Galería (12 fotos, en este orden): 7 de trabajo real (personas, taller, obra) y 5 de
 * resultados terminados de rondas anteriores. Ver src/data/site.ts para los créditos.
 */
const GALLERY_FIXED = [
  "yTnxF9i7144", // trabajo: vidriero en escalera frente a una ventana en arco
  "m2QXm3V7mds", // resultado: puerta de aluminio hacia un balcón
  "WsE66WTJCwE", // trabajo: persona con un marco de ventana antiguo
  "a5t48en12Ek", // resultado: ducha con mampara
  "MWti0Vr2A-M", // trabajo: banco de taller con ventana
  "6x_u-OHg7gw", // resultado: ventana abatible
  "8_RxHhvMZz0", // trabajo: manos cortando vidrio
  "7Z2OTozIY_0", // resultado: espejos ovalados
  "E8fXT092H5o", // trabajo: ventana en obra
  "byNekVgbGj4", // resultado: baranda de vidrio
  "9yec6B0CSao", // trabajo: guante sobre borde de vidrio
  "bXRjLeH7zZE", // trabajo: hombre entre marcos de ventana
];

async function api(pathname, params = {}) {
  const url = new URL(pathname.startsWith("http") ? pathname : API + pathname);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} en ${url.pathname}`);
  return res.json();
}

const previous = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { photos: {} };
const wasTracked = (id) =>
  Object.values(previous.photos).some((p) => p.id === id && p.downloadTracked === true);

function toRecord(pick) {
  return {
    id: pick.id,
    description: pick.alt_description ?? pick.description ?? "",
    // URL original de images.unsplash.com (hotlink); el tamaño se agrega al usarla.
    rawUrl: pick.urls.raw,
    width: pick.width,
    height: pick.height,
    authorName: pick.user.name,
    authorUrl: `${pick.user.links.html}?${UTM}`,
    photoUrl: `${pick.links.html}?${UTM}`,
    downloadLocation: pick.links.download_location,
    downloadTracked: wasTracked(pick.id),
  };
}

const free = (p) => p && !p.plus && !p.premium;

async function search(query, skip) {
  const found = await api("/search/photos", {
    query,
    per_page: 20,
    orientation: "landscape",
    content_filter: "high",
  });
  return found.results.filter((p) => free(p) && !skip.has(p.id));
}

if (process.argv.includes("--track")) {
  // Registra la descarga de cada foto usada y aún no registrada (regla de Unsplash).
  const data = previous;
  const done = new Set();
  const all = [...Object.entries(data.photos), ...data.gallery.map((p, i) => [`galeria-${i + 1}`, p])];
  for (const [slot, photo] of all) {
    if (photo.downloadTracked || done.has(photo.id)) {
      continue;
    }
    await api(photo.downloadLocation);
    done.add(photo.id);
    // Marca todas las apariciones de la misma foto.
    for (const [, other] of all) if (other.id === photo.id) other.downloadTracked = true;
    console.log(`descarga registrada: ${slot} (${photo.id})`);
    // Guarda el avance en cada paso: si la API corta por límite de uso, se retoma después.
    fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
  }
  fs.writeFileSync(OUT, JSON.stringify(data, null, 2) + "\n");
  process.exit(0);
}

const photos = {};
const used = new Set();
for (const [slot, query] of Object.entries(SLOTS)) {
  let pick;
  if (FIXED[slot]) {
    pick = await api(`/photos/${FIXED[slot]}`);
  } else {
    pick = (await search(query, used))[0];
  }
  if (!free(pick)) throw new Error(`Sin foto libre válida para "${slot}"`);
  used.add(pick.id);
  photos[slot] = toRecord(pick);
  console.log(`${slot}: ${pick.id} | ${photos[slot].description} | ${pick.user.name}`);
}

const gallery = [];
for (let i = 0; i < GALLERY_FIXED.length; i++) {
  const pick = await api(`/photos/${GALLERY_FIXED[i]}`);
  if (!free(pick)) throw new Error(`Foto de galería no libre: ${GALLERY_FIXED[i]}`);
  gallery.push(toRecord(pick));
  console.log(`galeria-${i + 1}: ${pick.id} | ${pick.alt_description} | ${pick.user.name}`);
}

fs.writeFileSync(
  OUT,
  JSON.stringify(
    {
      provisional: true,
      note: "PROVISORIO: reemplazar por fotos reales del cliente antes de publicar.",
      photos,
      gallery,
    },
    null,
    2,
  ) + "\n",
);
console.log(`\nGuardado en ${OUT}`);
