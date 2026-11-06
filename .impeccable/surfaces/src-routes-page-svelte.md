---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/routes/+page.svelte"
related_targets: []
---

# Landing PlacePos (/)

Scope: página principal de placepos_lp. Visitor mode: Persuade.
Audiencia: dueños de tiendas/minimercados, distribuidoras y restaurantes en Colombia evaluando ERP y facturación electrónica.
Acción: empezar la prueba de 10 días (Esencial) o cotizar Facturador/Pro.
Prueba: demo animada del producto (datos sintéticos rotulados), testimonios y cifras confirmados, FE validada en DIAN.
Restricciones: modo claro por defecto + oscuro; precios desde pricing.ts; reduced-motion.

## Direction contract

FORM: Papel de seguridad (seed:1ea7c329d33ecebf)

THESIS: El dinero del negocio, impreso con la seriedad de un billete. PlacePos se presenta como documento de valor: cada venta es un título que cuadra, se factura y se valida. Rechaza el hero SaaS de titular centrado sobre un mockup flotante con tarjetas iguales debajo.

OWN-WORLD: Papel moneda claro (algodón frío, no crema) con fondo de guilloche fino; tinta ñil/violeta profundo como color dominante de bloques, verde DIAN para lo validado, sepia-cobre mínimo para sellos. Tipografía: grotesca técnica de billete para display, cifras tabulares, microtexto de seguridad en mayúsculas espaciadas como textura funcional (datos reales). Bordes de rosetas, numeración serial, sellos circulares. Oscuro: papel nocturno tinta azul-noche con líneas plata.

STORY: Ve que todo cuadra → la FE DIAN sale del mismo ticket → el Agente vende solo por WhatsApp/Telegram → el resto del ERP es la base → testimonios → elige plan → descarga.

FIRST VIEWPORT: Titular de denominación grande a la izquierda con CTA prueba; a la derecha la "pieza de valor": película animada del producto (POS cobra → ticket se imprime → se vuelve factura DIAN con QR/CUFE y sello ✓ → chat del agente arma un pedido) enmarcada por guilloche que se dibuja en vivo; microtexto serial con datos reales.

SIGNATURE: Guilloche generativo SVG que se "imprime" (stroke draw) al entrar y reacciona al puntero; sello de validación que se estampa al completar la factura.

RAISES: (nixie, declinado) las cantidades son interfaz: totales y precios cambian dígito a dígito, tabulares. (exploitation sheet, declinado) jerarquía de "denominaciones": FE y Agente en escala de billete mayor, el resto como fraccionarios.
