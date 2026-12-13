Actúa como un Senior Frontend Engineer, UI/UX Designer y Creative Developer. Vas a construir la web de una vidriería local a partir de una referencia visual, con los datos reales del cliente y siguiendo estas especificaciones al pie de la letra.

======================================================
1. NEGOCIO Y DATOS (FUENTE ÚNICA DE VERDAD)
======================================================
Negocio: Vidriería Punta de Rieles (titular/contacto: Walter Barreto)
Rubro: vidriería local. Venta y colocación de vidrios y espejos. Aluminio: ventanas, mamparas y puertas. Cortinas plegables en PVC.
Objetivo de la web: que el visitante pida presupuesto por WhatsApp o llamada en pocos segundos y confíe en el negocio.

Datos CONFIRMADOS (del cartel del cliente y del propio cliente):
- Dirección: Aries 3358
- Barrio: Punta de Rieles
- Teléfono: 2511 6340
- WhatsApp: 094 292 762
- Servicios: venta y colocación de vidrios y espejos; aluminio (ventanas, mamparas, puertas); cortinas plegables en PVC.
- Ciudad: Montevideo, Uruguay (inferencia muy probable, pendiente de confirmación del cliente; guardar en site.ts como city: "Montevideo" y mantenerlo fácil de cambiar).

Datos PENDIENTES (no inventar; si están vacíos, la UI NO muestra esa línea ni inventa un texto sustituto):
- Horario de atención
- Email
- Coordenadas exactas para el mapa
- Logo en archivo, fotos de trabajos, foto del local, foto de vehículo
- Redes sociales
- Zona de cobertura / si realiza colocaciones a domicilio

Crea un único archivo src/data/site.ts con todos estos datos, tipado, con los campos pendientes como opcionales (undefined). Todas las secciones leen de ahí. Enlaces a usar (a confirmar): WhatsApp https://wa.me/59894292762 y tel:+59825116340.

PROHIBIDO inventar: años de experiencia, cantidad de clientes, testimonios, reseñas, garantías, certificaciones, precios, marcas de productos, horarios, redes sociales, zonas de cobertura, ni frases como "líderes del mercado".

======================================================
2. REGLA PRINCIPAL Y ACTUALIZACIONES AUTORIZADAS
======================================================
"No rediseñes la página ni introduzcas una estética diferente. Tu objetivo es reproducir la dirección visual, estructura, composición y jerarquía de la referencia, adaptándola únicamente al negocio y contenido proporcionados."

La referencia es la web de OTRA empresa (Vidriería Agraciada). No copies su logo, fotos, textos, nombre, teléfonos ni ningún contenido propio. Úsala solo como referencia visual y estructural.

ACTUALIZACIONES AUTORIZADAS (únicas excepciones a la regla anterior; el cliente las pidió porque la referencia se ve anticuada y para que el resultado no sea idéntico):
a) Paleta: marca en azul petróleo/vidrio; el verde queda solo como color de acción (CTA).
b) Un solo radio y estilo para todos los botones (en la referencia mezclan rectángulos y píldoras).
c) Títulos con contraste suficiente (en la referencia el verde claro sobre blanco no cumple).
d) Textos del panel "Acerca de" alineados a la izquierda, con cuerpo de 16px mínimo.
e) Tarjetas sin borde pesado, con más separación y sombra suave.
f) Formulario con etiquetas visibles y campos más grandes.
g) Mapa más alto y usable.
h) Footer sin bloque de suscripción (se reemplaza por columna de Servicios).
i) Tipografía más actual, con la misma jerarquía.
j) Añadidos recomendados que NO están en la referencia: header sticky y barra inferior fija en móvil con "Llamar" y "WhatsApp".
Todo lo demás se reproduce fielmente.

======================================================
3. DIRECCIÓN ARTÍSTICA
======================================================
Sitio de negocio local: sobrio, claro, directo, confiable. Nada de lujo ni glamour. Mucho aire, buena lectura, fotos reales protagonistas, contacto siempre a la vista. Densidad de información media-baja. Jerarquía: 1) H1 + botón de contacto en el hero, 2) servicios, 3) trabajos realizados, 4) contacto. Estética limpia, con detalles sutiles de "vidrio" (superficies azul pálido, reflejos diagonales muy tenues) usados solo como acento, nunca como efecto pesado.

======================================================
4. ESTRUCTURA DE LA PÁGINA (ARRIBA → ABAJO)
======================================================
Medidas de la referencia como proporciones del ancho de pantalla; implementar con valores relativos (rem, %, clamp, aspect-ratio). Línea base de diseño: escritorio 1440px.

4.1 BARRA SUPERIOR
- Fondo tinta oscura, texto blanco 12–13px, centrado, alto ~32px. Contenido: "Llámenos: 2511 6340 · WhatsApp 094 292 762 · Aries 3358, Punta de Rieles". Se oculta en móvil.

4.2 HEADER (sticky)
- Alto ~72px, fondo blanco, borde inferior 1px azul-vidrio claro; sombra suave solo al hacer scroll.
- Izquierda: logo (ver 5.8). Centro: 4 enlaces (Inicio, Nosotros, Servicios, Contacto) en mayúsculas, 14px, peso 600, tracking +0.06em, color gris oscuro; activo en color petróleo con subrayado de 2px. Sin desplegables (es una página de anclas). Derecha: botón "WhatsApp" con icono.
- Móvil: logo + botón hamburguesa; menú a pantalla completa o panel.

4.3 HERO
- A todo el ancho. Proporción de la referencia ≈ 3:1; implementar con altura clamp(420px, 38vw, 560px).
- Foto de fondo con overlay oscuro en degradé de izquierda a derecha (rgba(14,42,51,.75) → rgba(14,42,51,.2)) para asegurar contraste del texto.
- Bloque de texto alineado a la izquierda, alineado con el borde izquierdo del contenedor de 1200px, centrado verticalmente ligeramente por debajo de la mitad.
- H1 blanco, 2 líneas, peso 700. Subtítulo blanco de 2 líneas cortas. UN solo botón primario con icono de WhatsApp. Sin chips, sin etiquetas "eyebrow", sin puntos pulsantes.
- Si no hay foto: fondo en degradé petróleo con reflejos diagonales CSS muy tenues (placeholder elegante). Pedir al cliente foto de su vehículo o del local.

4.4 ACERCA DE NOSOTROS
- Contenedor angosto de ~960px, centrado. Un solo bloque de 2 columnas 50/50 SIN espacio entre ellas, con esquinas redondeadas 16px y overflow hidden (el panel y la foto se ven como una sola pieza).
- Izquierda: panel azul-vidrio muy pálido (#F4F7F8), padding 3rem. H2 "Quiénes somos" en petróleo + barrita de acento de 40×3px debajo. Texto de 16px, interlineado 1.65. Al final, los números de contacto en negrita, destacados.
- Derecha: foto del local, proporción ≈ 9:10, object-cover. Mientras no exista, placeholder con etiqueta "Foto del local (pendiente)".

4.5 SERVICIOS (franja 1)
- Cabecera de franja alineada a la izquierda en el contenedor angosto: icono de línea de 48px (petróleo) a la izquierda + H3 + párrafo corto a la derecha del icono.
- Debajo: fila de 4 tarjetas en grid de 4 columnas, ancho máx. 1200px, gap 16px. Cada tarjeta: imagen arriba (proporción 8:5) y etiqueta debajo en mayúsculas, 13px, peso 600, tracking +0.06em. Tarjeta blanca, borde 1px azul-vidrio, radio 14px, sombra suave. SIN tarjetas anidadas.
- Las 4 tarjetas: VIDRIOS Y ESPEJOS / VENTANAS Y PUERTAS DE ALUMINIO / MAMPARAS / CORTINAS PLEGABLES EN PVC.

4.6 FRANJA DE ALUMINIO + GALERÍA
- Misma cabecera de franja (icono + H3 + párrafo). Debajo, galería de 12 fotos en grid 4×3 (escritorio), ancho máx. 1440px con 24px de margen lateral, gap 12px, cada imagen proporción 5:3, radio 12px, sombra suave, object-cover. Hover: la imagen se amplía 1.03 dentro de su marco. Opcional: lightbox simple al hacer clic.
- Sin fotos reales: 12 placeholders neutros (azul-vidrio con patrón sutil y etiqueta "Foto de trabajo"). Preparar el componente para que al poner archivos en /public/images/trabajos/ se sustituyan automáticamente (lista en site.ts).

4.7 CONTACTO (50/50 a todo el ancho)
- Izquierda: fondo blanco, H2 "Contacto" en petróleo. Lista de datos con etiqueta en mayúsculas pequeñas, peso 700, color petróleo, y valor a 17px: Dirección ("Aries 3358, Punta de Rieles, Montevideo"), Teléfono (enlace tel:), WhatsApp (enlace wa.me), y Horario y Email SOLO si existen en site.ts.
- Derecha: foto del local a sangre, altura mín. 360px, object-cover (placeholder mientras tanto).

4.8 FORMULARIO
- Franja a todo el ancho con foto de fondo (vidrio/reflejos de árboles) y overlay oscuro ~55%. Sin foto: degradé petróleo.
- Contenido centrado, ancho máx. 640px: H2 blanco "Envíenos un mensaje" con "un mensaje" en verde claro (#8FD19E); subtítulo blanco 600 "Déjenos sus datos"; línea en azul-vidrio "y le responderemos a la brevedad."
- Campos con etiqueta visible: fila 1 (Nombre completo | Teléfono), fila 2 (select "¿Qué necesita?": vidrios, espejos, ventanas, mamparas, puertas, cortinas PVC, otro), fila 3 (Mensaje, textarea). Inputs blancos, altura 48px, radio 10px. Botón centrado "Enviar por WhatsApp".
- Sin backend: al enviar, arma el mensaje y abre https://wa.me/59894292762?text=<mensaje codificado>. Validación básica y estados de error accesibles.

4.9 MAPA
- Franja a todo el ancho, altura 320px escritorio / 260px móvil. Embed de OpenStreetMap (iframe) sin claves de API, con coordenadas desde site.ts; enlace "Cómo llegar" a Google Maps usando la búsqueda "Aries 3358, Punta de Rieles, Montevideo, Uruguay". Si faltan coordenadas, mostrar solo el bloque con la dirección y el enlace.

4.10 FOOTER
- Fondo #F4F7F8, 4 columnas (escritorio): marca + botón WhatsApp | MENÚ (Inicio, Nosotros, Servicios, Contacto) | SERVICIOS (los 4) | CONTACTO (dirección "Aries 3358, Punta de Rieles, Montevideo", teléfono, WhatsApp, y solo si existen: email y horario). Títulos de columna en mayúsculas pequeñas, peso 700.
- Barra inferior tinta oscura con "© 2026 Vidriería Punta de Rieles. Todos los derechos reservados."

======================================================
5. SISTEMA DE DISEÑO
======================================================
5.1 COLOR (valores propuestos; los de la referencia solo son aproximados: verde ≈ #4CB848, verde oscuro ≈ #0B6B4A, panel ≈ #EFEFEF, barra superior negra)
Variables CSS/Tailwind theme:
--ink: #0F2A33 (texto fuerte, barra superior, barra inferior)
--petrol: #0E4F63 (marca, títulos, enlaces activos)
--glass: #F4F7F8 (superficies)
--glass-border: #CFE3E9
--text: #3B4A50 / --muted: #5F6F76
--action: #0F7B4F (botones; hover #0B6340; texto blanco) — contraste ≥ 4.5:1
--accent-light: #8FD19E (solo sobre fondos oscuros)
--white: #FFFFFF
Todos los pares texto/fondo deben cumplir WCAG AA.

5.2 TIPOGRAFÍA (la referencia parece usar Roboto; se actualiza)
- Titulares, navegación y botones: Barlow (cercana a la tipografía DIN del cartel del cliente). Cuerpo: Source Sans 3. Cargar con next/font y fallback system-ui.
- H1: clamp(2rem, 3.4vw, 3.25rem), peso 700, interlineado 1.1. H2: clamp(1.75rem, 2.4vw, 2.25rem), peso 700. H3: 1.5rem, peso 700. Cuerpo: 1rem/1.65. Pequeño: 0.875rem. Etiquetas y nav: 0.8125–0.875rem, mayúsculas, tracking +0.06em, peso 600.

5.3 ESPACIADO Y GRID
- Contenedores: angosto 960px, estándar 1200px, ancho 1440px; padding lateral 24px (16px en móvil).
- Separación vertical entre secciones: 5–7rem escritorio, 3.5–4rem móvil. Separación entre componentes: 1–1.5rem. Usar variables de espaciado.

5.4 BORDES, RADIOS, SOMBRAS
- Radios: botones e inputs 10px, tarjetas 14px, imágenes 12px, bloque "Acerca de" 16px.
- Sombra suave: 0 1px 2px rgba(14,79,99,.08), 0 8px 24px -12px rgba(14,79,99,.25). Sin glassmorphism ni blur salvo el sticky header (blur leve opcional).

5.5 BOTONES
- Primario: fondo --action, texto blanco, peso 600, altura 48px (40px en header), padding 0 20px, radio 10px, icono de 18–20px a la izquierda. Hover: color más oscuro y elevación de 1px. Active: sin elevación. Focus: anillo de 3px visible. Disabled: opacidad .5 y cursor not-allowed.

5.6 ICONOS
- Librería lucide-react (alternativa a los iconos de línea verdes de la referencia): trazo 1.75, color petróleo. Iconos para las franjas (vidrio/ventana/puerta) y para teléfono y WhatsApp (SVG propio del logo de WhatsApp para el botón).

5.7 IMÁGENES
- next/image, object-cover, tamaños responsivos, lazy loading (el hero con priority). Alt descriptivo. Componente ImagePlaceholder para todo lo pendiente.

5.8 LOGO
- Mientras no exista el archivo del cliente: logotipo tipográfico inspirado en el cartel: "VIDRIERÍA" en mayúsculas pequeñas con tracking + "Punta de Rieles" en peso 700 grande, junto a un pequeño icono SVG propio (marco de vidrio con un reflejo diagonal). Debe ser fácil de sustituir por un archivo.

======================================================
6. CONTENIDO (copiar tal cual, en español de Uruguay, trato de usted)
======================================================
- H1: "Venta y colocación de vidrios y espejos"
- Subtítulo: "Aluminio, mamparas, puertas y cortinas plegables en PVC."
- CTA hero: "Pedir presupuesto por WhatsApp". CTA header: "WhatsApp".
- Quiénes somos: "Somos Vidriería Punta de Rieles, ubicada en Aries 3358, en el barrio Punta de Rieles, Montevideo. Nos dedicamos a la venta y colocación de vidrios y espejos, y trabajamos con aluminio: ventanas, mamparas y puertas. También colocamos cortinas plegables en PVC. Consulte directamente con Walter Barreto y coordine su presupuesto."
- Franja 1: H3 "Venta y colocación de vidrios y espejos". Párrafo: "Vidrios y espejos a medida, y cortinas plegables en PVC. Consúltenos por medidas y presupuesto."
- Franja 2: H3 "Ventanas, mamparas y puertas de aluminio". Párrafo: "Trabajamos con aluminio y vidrio. Mire algunos de nuestros trabajos."
- Tarjetas: las 4 etiquetas del punto 4.5.
- Meta title: "Vidriería Punta de Rieles | Vidrios, espejos y aluminio".
- Meta description: "Vidriería en Punta de Rieles, Montevideo. Venta y colocación de vidrios y espejos, ventanas, mamparas y puertas de aluminio y cortinas plegables en PVC. Aries 3358. Pida su presupuesto por WhatsApp."
- JSON-LD LocalBusiness solo con datos confirmados: name, telephone, streetAddress "Aries 3358", addressLocality "Montevideo", addressCountry "UY". No incluir horario, email ni redes mientras estén vacíos.

======================================================
7. RESPONSIVE (conservar la intención visual)
======================================================
Escritorio (≥1024px): todo según la sección 4.
Tablet (640–1023px): servicios en 2 columnas; galería en 3 columnas; "Acerca de" mantiene 2 columnas hasta 768px; contacto 50/50 hasta 768px; footer en 2 columnas; menú en hamburguesa bajo 900px.
Móvil (<640px): header con logo + hamburguesa; hero con altura mín. 480px, H1 de 2rem y botón a ancho completo; "Acerca de" apilado (foto arriba, texto abajo); servicios en 1–2 columnas; galería en 2 columnas con gap 8px; contacto apilado (datos y luego foto); formulario con campos en una sola columna; mapa de 260px; footer en una columna; la barra superior se oculta; barra fija inferior con "Llamar" y "WhatsApp" (añadir padding-bottom al body para que no tape contenido).

======================================================
8. INTERACCIONES Y ANIMACIÓN
======================================================
La referencia no muestra animaciones; se pide solo lo sobrio: hover de botones y enlaces (150–200ms), hover de las fotos de galería, scroll suave a anclas, aparición con fade-in corto en secciones (≤300ms). Todo respeta prefers-reduced-motion. Sin parallax, contadores ni carruseles.

======================================================
9. STACK Y ARQUITECTURA
======================================================
Next.js (App Router) + TypeScript + Tailwind CSS, exportación estática. Dependencias mínimas: lucide-react y next/font. Sin librerías de mapas ni de animación.

src/
├── app/ (layout.tsx, page.tsx, globals.css)
├── components/
│   ├── Header/ (Header, TopBar, MobileMenu)
│   ├── Hero
│   ├── About
│   ├── Services (ServiceBand, ServiceCard)
│   ├── Gallery
│   ├── Contact
│   ├── ContactForm
│   ├── Map
│   ├── Footer
│   ├── StickyContactBar (móvil)
│   └── ui/ (Button, ImagePlaceholder, SectionTitle, Logo)
├── data/site.ts
└── lib/whatsapp.ts

======================================================
10. REGLAS DE IMPLEMENTACIÓN
======================================================
Código limpio y tipado; componentes reutilizables; HTML semántico (header, nav, main, section con aria-labelledby, footer); accesibilidad básica (skip link, foco visible, alt, labels en formularios, aria-expanded en el menú, enlaces tel: y wa.me, lang="es-UY"); contraste AA; variables para colores y espaciado; sin código duplicado ni dependencias innecesarias; imágenes optimizadas; sin textos "lorem ipsum".

======================================================
11. FLUJO CON IMPECCABLE (si el skill está instalado)
======================================================
1) Si /impeccable init no se ejecutó, ejecútalo. Registra en PRODUCT.md: negocio local en el barrio Punta de Rieles, Montevideo; público (personas y empresas de la zona que necesitan vidrios, aluminio y presupuesto rápido); objetivo (contacto por WhatsApp/llamada); tono (sobrio, directo, confiable).
2) Vuelca las secciones 3 y 5 de este prompt en DESIGN.md (color, tipografía, espaciado, radios, sombras, componentes).
3) La referencia y este prompt mandan sobre Impeccable. Si el detector marca algo que la referencia sí tiene y las "actualizaciones autorizadas" no cambian, déjalo y regístralo como excepción en DESIGN.md.
4) Después de construir, usa SOLO: audit, polish, harden, adapt, optimize y critique (contra la referencia).
5) NO uses: bolder, quieter, overdrive, distill, delight ni craft, porque cambian la estética.

======================================================
12. FIDELIDAD A LA REFERENCIA
======================================================
Respeta: la composición; las proporciones; la jerarquía; el spacing; las alineaciones; los tamaños relativos; la tipografía aproximada; los bordes; las sombras; las formas; la posición de las imágenes; la densidad visual; el ritmo entre secciones. Las únicas diferencias admitidas son las "actualizaciones autorizadas" del punto 2 y los datos del negocio. No conviertas la referencia en una plantilla genérica: reconstruye su lenguaje visual (hero fotográfico con texto a la izquierda, bloque dividido de "Acerca de", 4 tarjetas, galería 4×3, contacto 50/50, formulario sobre foto, mapa en franja, footer de 4 columnas).

======================================================
13. CÓMO TRABAJAR Y ENTREGAR
======================================================
Orden: 1) scaffold y tokens; 2) site.ts y componentes ui; 3) secciones de arriba abajo; 4) responsive; 5) accesibilidad y rendimiento; 6) revisión contra la referencia y la checklist. Al terminar, ejecuta build y lint sin errores, y entrega: lista de archivos creados, instrucciones para sustituir fotos y logo, y la lista de datos pendientes del cliente. No agregues funciones ni secciones que no estén aquí.

CHECKLIST FINAL (verifícala antes de entregar):
- Orden de secciones: barra, header, hero, quiénes somos, servicios, aluminio + galería, contacto, formulario, mapa, footer.
- Hero con texto a la izquierda, un solo botón y buen contraste.
- "Acerca de" en bloque 50/50 pegado, panel pálido + foto.
- Exactamente 4 tarjetas de servicio, sin tarjetas anidadas.
- Galería 12 fotos: 4×3 escritorio, 3 columnas tablet, 2 móvil.
- Contacto 50/50 con foto a sangre.
- Formulario con etiquetas visibles, abre WhatsApp con el mensaje armado.
- Mapa completo con "Cómo llegar".
- Footer de 4 columnas con barra inferior oscura.
- Todos los botones con el mismo radio y estilo.
- Contraste AA en todos los textos.
- Ningún dato inventado; ningún texto, logo ni foto de Vidriería Agraciada.
- Datos del negocio centralizados en site.ts.
- Placeholders prolijos y reemplazables desde /public/images/.
- Móvil con hamburguesa y barra fija Llamar / WhatsApp.
- Sin comandos prohibidos de Impeccable aplicados.
- build y lint sin errores.