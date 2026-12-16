---
name: Vidriería Walter Barreto
description: Sitio de negocio local, sobrio, claro y directo, con acentos sutiles de vidrio.
colors:
  ink: "#0F2A33"
  petrol: "#0E4F63"
  glass: "#F4F7F8"
  glass-border: "#CFE3E9"
  text: "#3B4A50"
  muted: "#5F6F76"
  action: "#0F7B4F"
  action-hover: "#0B6340"
  accent-light: "#8FD19E"
  white: "#FFFFFF"
  nav-text: "#2F3F45"
  petrol-deep: "#0B3D4D"
  error-on-dark: "#FFD2CC"
  error-border-on-dark: "#FFB4AB"
typography:
  display:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  sm: "2px"
  default: "4px"
  none: "0px"
spacing:
  gutter: "24px"
  gutter-mobile: "16px"
  block: "1.25rem"
  section: "clamp(3.5rem, 6vw, 6rem)"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.white}"
    rounded: "{rounded.default}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  card-service:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.none}"
  panel-about:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.none}"
    padding: "3rem"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.default}"
    height: "48px"
---

# Design System: Vidriería Walter Barreto

## Overview

**Creative North Star: "El mostrador de barrio"**

Sitio de negocio local: sobrio, claro, directo y confiable. Nada de lujo ni glamour. Mucho aire, buena lectura, fotos reales protagonistas y contacto siempre a la vista. Densidad media-baja. Jerarquía: 1) H1 y botón de contacto en el hero, 2) servicios, 3) trabajos realizados, 4) contacto. La estética es limpia, con detalles sutiles de "vidrio" (superficies azul pálido, reflejos diagonales muy tenues) usados solo como acento, nunca como efecto pesado.

La composición reproduce la referencia (hero fotográfico con texto a la izquierda, bloque dividido "Acerca de", 4 tarjetas, galería 4×3, contacto 50/50, formulario sobre foto, mapa en franja, footer de 4 columnas) con las actualizaciones autorizadas por el cliente: paleta petróleo, un solo estilo de botón, títulos con contraste, tarjetas con sombra suave, formulario con etiquetas visibles, mapa más alto, footer sin suscripción, tipografía actual, header sticky y barra fija móvil.

**Key Characteristics:**
- Petróleo como marca; verde solo como color de acción (CTA).
- Superficies azul-vidrio pálido y reflejos diagonales tenues como único adorno.
- Esquinas casi rectas: 4px en botones e inputs, 2px en detalles mínimos, 0 en imágenes y tarjetas con foto. Sin pills ni cápsulas.
- Concepto "vidrio pulido" (rama mejora-visual): movimiento sobrio con GSAP (entradas escalonadas, máscara en imágenes, parallax muy leve solo en escritorio, panel esmerilado en el hero, barrido de luz ≤0.08). Duraciones 0.6–0.9 s y un solo easing (`--ease-motion`, `src/lib/motion.ts`). Sin contadores ni carruseles; sin scroll suave ni pin; todo se apaga con prefers-reduced-motion.

## Colors

Paleta fría y contenida: tinta oscura, petróleo de marca, superficies de vidrio pálido y un verde reservado a la acción.

### Primary
- **Petróleo** (#0E4F63): marca, títulos, enlaces activos, iconos de línea.
- **Verde acción** (#0F7B4F, hover #0B6340): solo botones; texto blanco, contraste ≥ 4.5:1.

### Neutral
- **Tinta** (#0F2A33): texto fuerte, barra superior, barra inferior, overlays.
- **Vidrio** (#F4F7F8): superficies (panel "Acerca de", footer, mapa).
- **Borde vidrio** (#CFE3E9): bordes de header y tarjetas.
- **Texto** (#3B4A50) y **Apagado** (#5F6F76): cuerpo y texto secundario.
- **Verde claro** (#8FD19E): solo sobre fondos oscuros ("un mensaje").

### Named Rules
**La regla del verde.** El verde nunca es marca ni decoración: solo marca acciones.
**La regla AA.** Todo par texto/fondo cumple WCAG AA.

## Typography

**Display, navegación y botones:** Barlow (cercana a la tipografía DIN del cartel del cliente). **Cuerpo:** Source Sans 3. Ambas con `next/font` y fallback `system-ui`.

### Hierarchy
- **Display (H1)**: 700, clamp(2rem, 3.4vw, 3.25rem), 1.1.
- **Headline (H2)**: 700, clamp(1.75rem, 2.4vw, 2.25rem).
- **Title (H3)**: 700, 1.5rem.
- **Body**: 400, 1rem/1.65, medida ≤ 65ch.
- **Label/nav**: 600, 0.8125–0.875rem, mayúsculas, tracking +0.06em.

## Layout

Un único contenedor de 1200px (`.container-std`) para todo el contenido; fondos y bandas de borde a borde; padding lateral 24px. Separación vertical entre secciones: clamp(3.5rem, 6vw, 6rem). Separación entre componentes 1–1.5rem. Breakpoints: menú hamburguesa bajo 900px; "Acerca de" y contacto 50/50 hasta 768px; servicios 4 → 2 → 1 columnas; galería 4 → 3 → 2.

## Elevation & Depth

Casi plano, con una sola sombra suave. **Shadow Vocabulary:** `0 1px 2px rgba(14,79,99,.08), 0 8px 24px -12px rgba(14,79,99,.25)` en tarjetas, "Acerca de" y fotos de galería. El header suma sombra solo al hacer scroll.

## Shapes

Radios definidos en un solo lugar (`:root` de `globals.css`): `--radius-sm: 2px` (barrita de acento) y `--radius: 4px` (botones, inputs, botón de menú y de cerrar). Imágenes, galería, tarjetas de servicio con foto y bloque "Acerca de": esquinas rectas (0). Bordes de 1px en azul-vidrio; sin bordes pesados.

## Components

### Buttons
Un solo estilo: fondo verde acción, texto blanco, peso 600, 48px de alto mínimo (44px mínimo en header, footer y mapa; crecen si el texto pasa a dos líneas), padding 0 20px, icono de 18–20px a la izquierda. Hover: más oscuro y elevación de 1px. Active: sin elevación. Focus: anillo de 3px. Disabled: opacidad .5.

### Cards
Tarjeta de servicio blanca, borde 1px azul-vidrio, esquinas rectas, sombra suave; imagen 8:5 arriba y etiqueta en mayúsculas debajo. Sin tarjetas anidadas.

### Inputs
Fondo blanco, 48px de alto, radio 4px, borde de 1px, etiqueta siempre visible sobre el campo, errores con `role="alert"`.

### Navigation
Header sticky de 72px, fondo blanco, borde inferior azul-vidrio; enlaces en mayúsculas, activo en petróleo con subrayado de 2px. Móvil: hamburguesa con `aria-expanded` y barra fija inferior "Llamar / WhatsApp".

## Do's and Don'ts

### Do
- Leer todos los datos del negocio desde `src/data/site.ts`; omitir la línea si el dato está pendiente.
- Usar placeholders prolijos y reemplazables para fotos pendientes.

### Don't
- No inventar años de experiencia, clientes, testimonios, garantías, precios, horarios, redes ni zonas de cobertura.
- No copiar logo, fotos, textos ni datos de Vidriería Agraciada (solo es referencia visual).
- No usar contadores ni carruseles; el blur y el parallax solo en los usos descritos arriba (hero y fondos), nunca animando un backdrop-filter grande de forma continua.
- No aplicar `bolder`, `quieter`, `overdrive`, `distill`, `delight` ni `craft` (cambian la estética).

### Excepciones registradas
- Ninguna por ahora respecto de los avisos del detector (el hook automático está desactivado; la pasada manual de `impeccable detect` queda pendiente).
