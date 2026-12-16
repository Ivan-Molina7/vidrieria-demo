/**
 * Fuente única de verdad del negocio.
 * Los campos pendientes son opcionales: si están vacíos (undefined), la UI no
 * muestra esa línea ni inventa un texto sustituto.
 */

import unsplashData from "./unsplash-photos.json";

/**
 * Foto de Unsplash por hotlink (URL original de images.unsplash.com).
 * Datos generados por `scripts/fetch-unsplash.mjs`; la clave de la API NO se guarda.
 * El fotógrafo NO se muestra en el diseño: su crédito está en los comentarios de
 * este archivo, junto a cada imagen en el código y en public/images/README.md.
 */
export interface UnsplashPhoto {
  id: string;
  /** URL original de images.unsplash.com; el tamaño se agrega al usarla. */
  rawUrl: string;
  /** Texto alternativo descriptivo en español (sin nombrar al fotógrafo). */
  alt: string;
}

/**
 * =======================  PROVISORIO  =======================
 * Todas las fotos de abajo son genéricas, de Unsplash, y sirven solo para ver
 * el diseño con imágenes. NO son del negocio ni de sus trabajos. Deben
 * SUSTITUIRSE por fotos reales del cliente antes de publicar (ver
 * public/images/README.md). Si existe el archivo real en /public/images/, se
 * usa ese y la foto provisoria deja de mostrarse.
 *
 * Aviso: las pautas de la API de Unsplash piden atribuir al fotógrafo y a
 * Unsplash de forma visible. Aquí el crédito va solo en alt/comentarios/README
 * por decisión del dueño del proyecto; con fotos reales del cliente no aplica.
 *
 * PENDIENTE DE CONFIRMAR CON EL CLIENTE: la ciudad (Montevideo) y la ubicación
 * exacta (el mapa se busca por dirección "Aries 3358, Montevideo, Uruguay").
 *
 * Créditos (espacio, id de Unsplash, fotógrafo):
 * hero        = galeria-07 (m2QXm3V7mds)  Tsuyoshi Kozu
 * about       = galeria-02 (vkIgPbAIcoE)  Smart Renovations
 * vidrios     = galeria-06 (7Z2OTozIY_0)  Clay Banks
 * aluminio    = galeria-08 (6x_u-OHg7gw)  Emily Wang
 * mamparas    = galeria-01 (Dk_o7KQyGkI)  Lotus Design N Print
 * (las fotos anteriores de hero y about, 36sT8qsdm7U y JSybkRgSy0U, ya no se usan)
 * cortinas    G_HbqSNhYzo  engin akyurt
 * banda       ysgELOy_t0c  Alex Perz
 * contacto    DWz1CeK4za0  Surinder Singh
 * formulario  5OSubEpW9Cg  Marija Zaric
 * galeria-01  Dk_o7KQyGkI  Lotus Design N Print
 * galeria-02  vkIgPbAIcoE  Smart Renovations
 * galeria-03  a5t48en12Ek  Suzanne Rushton
 * galeria-04  6BJu73-UJpg  Christian Mackie
 * galeria-05  yb9b2wbhxG4  Christian Mackie
 * galeria-06  7Z2OTozIY_0  Clay Banks
 * galeria-07  m2QXm3V7mds  Tsuyoshi Kozu
 * galeria-08  6x_u-OHg7gw  Emily Wang
 * galeria-09  WhWyHsj9ULQ  Wilhelm Gunkel
 * galeria-10  byNekVgbGj4  Jonah Townsley
 * galeria-11  -2Khf-1qoCA  Craig Lovelidge
 * galeria-12  PyHrr8nZXvs  Trista Le
 * ============================================================
 */
export const PROVISIONAL_PHOTOS = true;

type Slot = keyof typeof unsplashData.photos;

const SUFFIX = " (foto provisoria de Unsplash)";

const altBySlot: Record<Slot, string> = {
  hero: "Persona con chaleco reflectante trabajando un panel de vidrio en un taller",
  about: "Frente de un local con vidrieras grandes y marco metálico negro sobre la vereda",
  vidrios: "Espejo redondo sobre un estante",
  aluminio: "Ventana con marco de aluminio blanco",
  mamparas: "Baño con mampara de vidrio en la ducha",
  cortinas: "Ventana con cortinas plegables blancas",
  banda: "Puerta corrediza de vidrio junto a una pared",
  contacto: "Frente de un comercio pequeño con grandes vidrieras de exhibición",
  formulario: "Ventana de vidrio con el reflejo de un árbol",
};

const altGallery = [
  "Baño con bañera blanca y ducha con vidrio",
  "Baño moderno con ducha y bañera",
  "Baño con ducha, inodoro y lavatorio",
  "Lavatorio blanco de cerámica",
  "Baño con dos lavatorios y un espejo grande",
  "Dos muebles de baño con espejos ovalados",
  "Puerta de vidrio con marco metálico oscuro hacia un balcón",
  "Ventana de vidrio abatible vista desde adentro",
  "Ventana de vidrio con marco negro en una pared de hormigón",
  "Baranda de vidrio con pasamanos de madera",
  "Pasillo de oficina con paredes de vidrio",
  "Frente negro con puertas de vidrio abiertas",
];

function provisional(slot: Slot): UnsplashPhoto {
  const p = unsplashData.photos[slot];
  return { id: p.id, rawUrl: p.rawUrl, alt: altBySlot[slot] + SUFFIX };
}

/** PROVISORIO: 12 fotos genéricas para la galería (pueden repetirse). */
const provisionalGallery: UnsplashPhoto[] = unsplashData.gallery.map((p, i) => ({
  id: p.id,
  rawUrl: p.rawUrl,
  alt: altGallery[i] + SUFFIX,
}));

export type ServiceId = "vidrios" | "aluminio" | "mamparas" | "cortinas";

export interface Service {
  id: ServiceId;
  /** Etiqueta de la tarjeta (se muestra en mayúsculas por CSS). */
  label: string;
  /** Cómo se nombra el servicio en el mensaje de WhatsApp ("Hola, quiero consultar por …"). */
  topic: string;
  /** Una línea distinta por servicio. */
  description: string;
  /** Imagen opcional en /public. Si el archivo no existe, se usa un placeholder. */
  image: string;
  /** PROVISORIO: foto de Unsplash mientras no exista la del cliente. */
  provisional?: UnsplashPhoto;
  /** Encuadre de la foto (object-position) en los paneles altos. */
  position?: string;
}

export interface SiteData {
  name: string;
  owner: string;
  /** Pendiente de confirmación del cliente. Fácil de cambiar aquí. */
  city: string;
  country: string;
  neighborhood: string;
  address: string;
  phone: { display: string; href: string; e164: string };
  whatsapp: { display: string; number: string };
  services: Service[];
  /** Opciones del selector "¿Qué necesita?" del formulario. */
  needs: string[];

  // Pendientes
  hours?: string;
  email?: string;
  /** Ruta al logo en /public (ej. "/images/logo.svg"). */
  logo?: string;
  social?: { label: string; href: string }[];
  coverage?: string;

  /**
   * Imágenes esperadas en /public. Si el archivo existe al compilar se usa;
   * si no, se muestra un placeholder. Para sustituirlas, copie los archivos
   * con estos nombres a /public/images/.
   */
  media: {
    hero: string;
    /** PROVISORIO: foto de Unsplash para cada imagen hasta tener la del cliente. */
    heroProvisional?: UnsplashPhoto;
    /** Foto del local (Quiénes somos y Contacto). */
    local: string;
    aboutProvisional?: UnsplashPhoto;
    contactProvisional?: UnsplashPhoto;
    /** Fondo de la franja de aluminio. */
    banda: string;
    bandaProvisional?: UnsplashPhoto;
    formBackground: string;
    formBackgroundProvisional?: UnsplashPhoto;
    trabajos: string[];
    /** PROVISORIO: una foto por cada ítem de `trabajos`. */
    trabajosProvisional?: UnsplashPhoto[];
  };
}

const trabajos = Array.from(
  { length: 12 },
  (_, i) => `/images/trabajos/trabajo-${String(i + 1).padStart(2, "0")}.jpg`,
);

export const site: SiteData = {
  name: "Vidriería Walter Barreto",
  owner: "Walter Barreto",
  city: "Montevideo",
  country: "Uruguay",
  neighborhood: "Punta de Rieles",
  address: "Aries 3358",
  phone: { display: "2511 6340", href: "tel:+59825116340", e164: "+59825116340" },
  whatsapp: { display: "094 292 762", number: "59894292762" },
  services: [
    { id: "vidrios", label: "Vidrios y espejos", topic: "vidrios y espejos", description: "Venta y colocación, a la medida que necesite.", image: "/images/servicios/vidrios.jpg", provisional: provisionalGallery[5], position: "25% 50%" },
    {
      id: "aluminio",
      label: "Ventanas y puertas de aluminio",
      topic: "ventanas y puertas de aluminio",
      description: "Trabajamos con aluminio y vidrio, según su medida.",
      image: "/images/servicios/aluminio.jpg",
      provisional: provisionalGallery[7], position: "55% 50%",
    },
    { id: "mamparas", label: "Mamparas", topic: "mamparas", description: "Mamparas de vidrio, a medida del espacio.", image: "/images/servicios/mamparas.jpg", provisional: provisionalGallery[0], position: "15% 50%" },
    {
      id: "cortinas",
      label: "Cortinas plegables en PVC",
      topic: "cortinas plegables en PVC",
      description: "Colocamos cortinas plegables en PVC, a su medida.",
      image: "/images/servicios/cortinas.jpg",
      provisional: provisional("cortinas"),
    },
  ],
  needs: ["Vidrios", "Espejos", "Ventanas", "Mamparas", "Puertas", "Cortinas PVC", "Otro"],

  hours: undefined,
  email: undefined,
  logo: undefined,
  social: undefined,
  coverage: undefined,

  media: {
    hero: "/images/hero.jpg",
    // PROVISORIO: reutiliza galeria-07 (Tsuyoshi Kozu, Unsplash 'm2QXm3V7mds'): puerta de aluminio con luz natural.
    heroProvisional: provisionalGallery[6],
    local: "/images/local.jpg",
    // PROVISORIO: reutiliza galeria-02 (Smart Renovations, Unsplash 'vkIgPbAIcoE'): mampara de ducha terminada.
    aboutProvisional: provisionalGallery[1],
    contactProvisional: provisional("contacto"),
    banda: "/images/aluminio-banda.jpg",
    bandaProvisional: provisional("banda"),
    formBackground: "/images/formulario.jpg",
    formBackgroundProvisional: provisional("formulario"),
    trabajos,
    trabajosProvisional: provisionalGallery,
  },
};

/** Dirección completa para mostrar. */
export const fullAddress = `${site.address}, ${site.neighborhood}, ${site.city}`;

/** Dirección para búsquedas en mapas. */
export const mapsQuery = `${fullAddress}, ${site.country}`;

/**
 * Mapa embebido de Google Maps por búsqueda de dirección (sin clave de API).
 * PENDIENTE DE CONFIRMAR CON EL CLIENTE: ciudad y ubicación exacta.
 */
export const mapEmbedQuery = `${site.address}, ${site.city}, ${site.country}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapEmbedQuery)}&output=embed`;

export const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  mapsQuery,
)}`;

export const navLinks = [
  { href: "#inicio", id: "inicio", label: "Inicio" },
  { href: "#nosotros", id: "nosotros", label: "Nosotros" },
  { href: "#servicios", id: "servicios", label: "Servicios" },
  { href: "#contacto", id: "contacto", label: "Contacto" },
] as const;

/** Contenido textual (en español de Uruguay, trato de usted). */
export const copy = {
  h1: "Venta y colocación de vidrios y espejos",
  subtitle: `Trabajo a medida y atención directa de ${site.owner}.`,
  heroCta: "Pedir presupuesto por WhatsApp",
  headerCta: "WhatsApp",
  about: `Somos ${site.name}, un negocio de barrio en ${site.neighborhood}, ${site.city}. Cada trabajo se hace a medida: usted consulta directamente con ${site.owner} y coordina su presupuesto.`,
  aboutLink: "Cómo contactarnos",
  servicesHeader: {
    title: "Nuestros servicios",
    text: "Elija lo que necesita y pida su presupuesto.",
  },
  galleryHeader: {
    title: "Nuestros trabajos",
    text: "Mire algunos de los trabajos realizados.",
  },
  metaTitle: "Vidriería Walter Barreto | Vidrios, espejos y aluminio",
  metaDescription:
    "Vidriería Walter Barreto en Punta de Rieles, Montevideo. Venta y colocación de vidrios y espejos, ventanas, mamparas y puertas de aluminio y cortinas plegables en PVC. Aries 3358. Pida su presupuesto por WhatsApp.",
} as const;
