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
  hero: "36sT8qsdm7U",
  vidrios: "WCdkNhlrvoI",
  aluminio: "jMC2Ycq5a-k",
  mamparas: "ckdoA-tv9uw",
  cortinas: "G_HbqSNhYzo",
  formulario: "5OSubEpW9Cg",
  // Segunda ronda: locales con vidriera y marco de aluminio, más cercanos al rubro.
  about: "JSybkRgSy0U",
  contacto: "DWz1CeK4za0",
};

/**
 * Galería: las 6 primeras (baños con mampara y espejos) vienen de la primera ronda y
 * se conservan en el JSON; las 6 últimas (ventanas, puertas, baranda y paredes de vidrio)
 * son de la segunda ronda. Ver src/data/site.ts para los créditos.
 */
const GALLERY_FIXED_LAST = [
  "m2QXm3V7mds",
  "6x_u-OHg7gw",
  "WhWyHsj9ULQ",
  "byNekVgbGj4",
  "-2Khf-1qoCA",
  "PyHrr8nZXvs",
];

/** Galería provisoria (12 fotos; se permite repetir si faltan). */
const GALLERY_QUERIES = [
  "glass shower door bathroom",
  "bathroom mirror wall",
  "aluminium window home",
  "sliding glass door",
  "glass balcony railing",
  "frameless glass partition",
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
const pool = [];
// Si ya existe una galería guardada, se conservan sus 6 primeras y se fijan las 6 últimas.
const keepFirst = (previous.gallery ?? []).slice(0, 6);
for (const q of GALLERY_QUERIES) {
  const list = (await search(q, used)).slice(0, 3);
  for (const p of list) used.add(p.id);
  pool.push(...list);
}
for (let i = 0; i < 12; i++) {
  if (i < 6 && keepFirst[i]) {
    gallery.push(keepFirst[i]);
    console.log(`galeria-${i + 1}: ${keepFirst[i].id} (conservada)`);
    continue;
  }
  const fixedId = GALLERY_FIXED_LAST[i - 6];
  const pick = fixedId ? await api(`/photos/${fixedId}`) : pool[i % pool.length];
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
