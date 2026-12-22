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
 * hero        yTnxF9i7144  Zack Yeo
 * about       YbPzTyHycS4  Bob van Aubel
 * vidrios     eit0yNwi_AE  Jakub Żerdzicki
 * aluminio    1j0NFW5fZUI  Annie Spratt
 * mamparas    nvY2UmZI_Vg  Sleepline
 * cortinas    PTa8b3gw4D4  Raisha Nastiti
 * banda       nrAFl2kORSs  Dominique Stueben
 * contacto    DWz1CeK4za0  Surinder Singh
 * formulario  5OSubEpW9Cg  Marija Zaric
 * galeria-01  JNEIllCSGwU  Sushanta Rokka        (trabajo)
 * galeria-02  m2QXm3V7mds  Tsuyoshi Kozu          (resultado)
 * galeria-03  WsE66WTJCwE  Bob van Aubel          (trabajo)
 * galeria-04  a5t48en12Ek  Suzanne Rushton        (resultado)
 * galeria-05  MWti0Vr2A-M  Darin Wicentowich      (trabajo)
 * galeria-06  6x_u-OHg7gw  Emily Wang             (resultado)
 * galeria-07  8_RxHhvMZz0  Jakub Żerdzicki        (trabajo)
 * galeria-08  7Z2OTozIY_0  Clay Banks             (resultado)
 * galeria-09  E8fXT092H5o  Fabian Kleiser         (trabajo)
 * galeria-10  byNekVgbGj4  Jonah Townsley         (resultado)
 * galeria-11  9yec6B0CSao  Chandler Cruttenden    (trabajo)
 * galeria-12  bXRjLeH7zZE  Random Institute       (trabajo)
 * ============================================================
 */
export const PROVISIONAL_PHOTOS = true;

type Slot = keyof typeof unsplashData.photos;

const SUFFIX = " (foto provisoria de Unsplash)";

const altBySlot: Record<Slot, string> = {
  hero: "Vidriero sobre una escalera trabajando en una ventana en arco de una fachada",
  about: "Persona con gorra y guantes sosteniendo un marco de ventana antiguo en un taller",
  vidrios: "Manos con guantes negros trabajando un vidrio",
  aluminio: "Martillo y taladro sobre el marco de una ventana durante una reparación",
  mamparas: "Mano con destornillador fijando un herraje de vidrio a una pared blanca",
  cortinas: "Cortinas venecianas de madera con la luz del día",
  banda: "Persona sentada junto a ventanales con marcos de madera y vista al jardín",
  contacto: "Frente de un comercio pequeño con grandes vidrieras de exhibición",
  formulario: "Ventana de vidrio con el reflejo de un árbol",
};

const altGallery = [
  "Hombre mayor mirando por una ventana rústica",
  "Puerta de vidrio con marco metálico oscuro hacia un balcón",
  "Persona con un marco de ventana antiguo en un taller",
  "Baño con ducha cerrada con mampara de vidrio",
  "Banco de taller con herramientas junto a una ventana con luz natural",
  "Ventana de vidrio abatible vista desde adentro",
  "Manos con guantes cortando un vidrio",
  "Dos muebles de baño con espejos ovalados",
  "Ventana abierta con una obra en construcción afuera",
  "Baranda de vidrio con pasamanos de madera",
  "Mano con guante de trabajo sujetando el borde de un vidrio",
  "Hombre entre marcos de ventana blancos al aire libre",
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

export interface HeroStat {
  /** Ícono de la tarjeta (se resuelve en Hero.tsx). */
  icon: "domicilio" | "horario" | "presupuesto";
  /** Dato destacado (grande). */
  value: string;
  /** Línea de apoyo (pequeña). */
  label: string;
  /** true = dato que figura en los datos del negocio; false = PROVISORIO. */
  confirmed: boolean;
  /** Si existe, el indicador es un enlace (se abre en pestaña nueva). */
  href?: string;
}

export interface Faq {
  question: string;
  /** Respuesta corta (2 a 3 líneas). No repetir teléfono, dirección ni horarios: viven en Contacto. */
  answer: string;
  /** true = respaldado por los datos del negocio; false = PROVISORIO (pendiente de confirmar con el dueño). */
  confirmed: boolean;
  /** Enlace interno opcional al final de la respuesta. */
  link?: { label: string; href: string };
}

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
    /** Foto de "Quiénes somos" (solo esa sección; el contacto usa `local`). */
    about: string;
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
    { id: "vidrios", label: "Vidrios y espejos", topic: "vidrios y espejos", description: "Venta y colocación, a la medida que necesite.", image: "/images/servicios/vidrios.jpg", provisional: provisional("vidrios"), position: "50% 50%" },
    {
      id: "aluminio",
      label: "Ventanas y puertas de aluminio",
      topic: "ventanas y puertas de aluminio",
      description: "Trabajamos con aluminio y vidrio, según su medida.",
      image: "/images/servicios/aluminio.jpg",
      provisional: provisional("aluminio"), position: "70% 60%",
    },
    { id: "mamparas", label: "Mamparas", topic: "mamparas", description: "Mamparas de vidrio, a medida del espacio.", image: "/images/servicios/mamparas.jpg", provisional: provisional("mamparas"), position: "72% 50%" },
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
    heroProvisional: provisional("hero"),
    local: "/images/local.jpg",
    about: "/images/nosotros.jpg",
    aboutProvisional: provisional("about"),
    contactProvisional: provisional("contacto"),
    banda: "/images/aluminio-banda.jpg",
    bandaProvisional: provisional("banda"),
    formBackground: "/images/formulario.jpg",
    formBackgroundProvisional: provisional("formulario"),
    trabajos,
    trabajosProvisional: provisionalGallery,
  },
};

/**
 * Indicadores del hero (máximo 3 para que entren en una fila). Hoy son PROVISORIOS (inventados
 * para la maqueta): reemplazar o quitar los que el dueño no confirme.
 */
export const heroStats: HeroStat[] = [
  // PROVISORIO: dato inventado a pedido para la maqueta; confirmar con el dueño antes de publicar.
  { icon: "domicilio", value: "A domicilio", label: "soluciones en su casa", confirmed: false },
  // PROVISORIO: horario inventado a pedido; confirmar con el dueño antes de publicar.
  { icon: "horario", value: "Lun a Sáb", label: "de 8 a 18 hs", confirmed: false },
  // PROVISORIO: dato inventado a pedido; confirmar con el dueño antes de publicar.
  { icon: "presupuesto", value: "Presupuesto", label: "sin compromiso", confirmed: false },
];

/**
 * Preguntas frecuentes (en este orden). Las `confirmed: false` llevan PROVISORIO y quedan
 * pendientes de confirmar con el dueño. Sin teléfono, dirección ni horarios: eso va en Contacto.
 */
export const faqs: Faq[] = [
  {
    question: "¿Qué servicios ofrecen?",
    answer:
      "Vendemos y colocamos vidrios y espejos, ventanas y puertas de aluminio, mamparas y cortinas plegables en PVC.",
    // Confirmado: los cuatro servicios figuran en los datos del negocio.
    confirmed: true,
    link: { label: "Ver servicios", href: "#servicios" },
  },
  {
    question: "¿Los trabajos son a medida?",
    answer: "Sí. Cada trabajo se hace a la medida de su espacio y lo coordina directamente con Walter.",
    // Confirmado: figura en el texto de "Quiénes somos".
    confirmed: true,
  },
  {
    question: "¿Cómo pido un presupuesto?",
    answer:
      "Por WhatsApp, por teléfono o con el formulario de esta página. Cuantos más datos nos dé, más rápido podremos responderle.",
    // PROVISORIO: depende de que el número tenga WhatsApp (sin confirmar).
    confirmed: false,
    link: { label: "Ir a Contacto", href: "#contacto" },
  },
  {
    question: "¿Qué datos necesito para cotizar?",
    answer:
      "Las medidas aproximadas (alto y ancho), el tipo de vidrio o material si lo sabe, y una foto del lugar o de lo que hay que reponer.",
    // PROVISORIO: qué datos pide el negocio no está confirmado.
    confirmed: false,
  },
  {
    question: "¿Cuánto tardan en resolver un trabajo?",
    answer: "Depende de cada trabajo. Consúltenos y le damos una fecha estimada.",
    // Sin plazos concretos: no hay datos. Es una respuesta neutra.
    confirmed: false,
  },
  {
    question: "¿Dónde están y en qué horario atienden?",
    answer:
      "Los datos completos y el mapa están en Contacto. Para consultar horarios, escríbanos o llámenos.",
    // PROVISORIO: el horario no está confirmado.
    confirmed: false,
    link: { label: "Ir a Contacto", href: "#contacto" },
  },
];

/** Dirección completa para mostrar. */
export const fullAddress = `${site.address}, ${site.neighborhood}, ${site.city}`;

/** Dirección para búsquedas en mapas. */
export const mapsQuery = `${fullAddress}, ${site.country}`;

/**
 * Coordenadas de Aries 3358, Punta de Rieles (nodo OpenStreetMap 944493124).
 * PENDIENTE DE CONFIRMAR CON EL CLIENTE: la ubicación exacta.
 */
export const mapCoords = { lat: -34.8250873, lon: -56.101036 };

/** Mapa embebido de Google Maps por coordenadas (sin clave de API). */
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapCoords.lat},${mapCoords.lon}&z=17&hl=es&output=embed`;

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
  subtitle: `Trabajo a medida y atención directa de ${site.owner} en ${site.neighborhood}, ${site.city}.`,
  heroCta: "Pedir presupuesto por WhatsApp",
  heroCallCta: "Llamar",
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
  faqHeader: {
    title: "Preguntas frecuentes",
    text: "Respuestas breves a lo que más nos consultan.",
  },
  metaTitle: "Vidriería Walter Barreto | Vidrios, espejos y aluminio",
  metaDescription:
    "Vidriería Walter Barreto en Punta de Rieles, Montevideo. Venta y colocación de vidrios y espejos, ventanas, mamparas y puertas de aluminio y cortinas plegables en PVC. Aries 3358. Pida su presupuesto por WhatsApp.",
} as const;
