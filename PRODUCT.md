# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router) con React 19, TypeScript y Tailwind 4, exportación estática (`output: "export"`), sin backend. Dependencias mínimas: `lucide-react` y `next/font`. Hosting por decidir.

## Users

Personas y empresas del barrio Punta de Rieles y alrededores (Montevideo) que necesitan vidrios, espejos, aluminio o cortinas plegables y quieren un presupuesto rápido. Llegan sobre todo desde el móvil. Español de Uruguay, trato de usted.

## Product Purpose

Sitio de Vidriería Walter Barreto (titular y contacto: Walter Barreto), en el barrio Punta de Rieles. Éxito = que el visitante pida presupuesto por WhatsApp o llamada en pocos segundos y confíe en el negocio.

## Positioning

Negocio de barrio con trato directo: se consulta con el titular y se coordina el presupuesto. No se afirma ninguna ventaja que el cliente no haya confirmado (sin "líderes", años de experiencia ni garantías).

## Operating Context

Oficio a medida: venta y colocación de vidrios y espejos; aluminio (ventanas, mamparas, puertas); cortinas plegables en PVC. Contacto por teléfono y WhatsApp. La prueba de calidad serán fotos reales de trabajos (aún no entregadas).

## Capabilities and Constraints

- Datos confirmados: Aries 3358, Punta de Rieles; teléfono 2511 6340; WhatsApp 094 292 762.
- Ciudad: Montevideo, Uruguay. Inferencia muy probable, pendiente de confirmación del cliente.
- Pendientes (la UI no muestra la línea ni inventa sustituto): horario, email, coordenadas del mapa, logo en archivo, fotos de trabajos/local/vehículo, redes sociales, zona de cobertura y si hace colocaciones a domicilio.
- Fuente única de datos: `src/data/site.ts`.
- Sin backend: el formulario arma un mensaje y abre WhatsApp.

## Brand Commitments

Nombre: "Vidriería Walter Barreto" (antes "Vidriería Punta de Rieles"). Logo provisional tipográfico inspirado en el cartel del cliente (tipografía tipo DIN) hasta recibir el archivo. Tono: sobrio, directo, confiable. Referencia visual y estructural: sitio de otra empresa (Vidriería Agraciada), sin reutilizar su logo, fotos, textos ni datos.

## Evidence on Hand

Ninguna foto, testimonio ni cifra. No fabricar testimonios, reseñas, años de experiencia, cantidad de clientes, garantías, certificaciones, precios, marcas ni zonas de cobertura. Placeholders prolijos y reemplazables desde `/public/images/`.

## Product Principles

1. Llamar o escribir por WhatsApp siempre está a un toque (header, hero, barra fija en móvil).
2. Solo datos confirmados; lo pendiente no se muestra ni se inventa.
3. Fotos reales protagonistas cuando existan; mientras tanto, placeholders honestos.
4. Sobrio y legible por encima de lo decorativo.

## Accessibility & Inclusion

Contraste WCAG AA en todos los pares texto/fondo, foco visible, etiquetas visibles en formularios, `lang="es-UY"`, respeto de `prefers-reduced-motion`.
