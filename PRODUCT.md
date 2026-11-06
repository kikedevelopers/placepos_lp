# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños y administradores de negocios en Colombia que venden productos y manejan inventario: tiendas y minimercados, distribuidoras y mayoristas, y restaurantes y cafés. Llegan a la landing evaluando si cambiar la calculadora, el cuaderno o un sistema viejo por un ERP; muchos además necesitan cumplir con la facturación electrónica de la DIAN. Secundario: el cliente existente que entra a «Mi cuenta» (portal: registro, ingreso, pagos) o a la documentación.

## Product Purpose

PlacePos es el ERP todo-en-uno del negocio: punto de venta, inventario, compras y proveedores, gastos, tesorería, clientes y créditos, finanzas e informes, multi-sucursal, empleados y permisos. Es una app de escritorio (Windows y macOS) para el mostrador, con sección web para informes y gestión. La landing existe para que el dueño entienda qué resuelve, confíe, elija plan y empiece la prueba (o pida cotización).

## Positioning

Todo conectado en un solo sistema: cada venta mueve inventario, caja e informes al instante. Dos soluciones destacadas que un POS común no trae:
- **Facturación electrónica DIAN integrada al POS**: factura de venta, notas crédito y débito validadas por la DIAN desde el mismo ticket, con representación impresa (QR y CUFE/CUDE).
- **Agente de ventas con IA (Place)**: atiende a los clientes por WhatsApp y Telegram, consulta el inventario, arma el pedido y avisa al dueño en tiempo real para llevarlo al POS.

## Operating Context

El negocio vende en el mostrador con la app de escritorio, imprime tickets térmicos, cobra en efectivo, transferencia o crédito y cierra caja al final del día. El dueño revisa informes desde la web o el celular. Los clientes del negocio escriben por WhatsApp/Telegram.

## Capabilities and Constraints

- Planes (decisión del 6-nov-2026): tres niveles.
  - **Esencial**: todo el ERP/POS; Mensual $50.000 o Anual $400.000 (COP), 10 días de prueba sin tarjeta; compra en línea (Wompi) desde el portal.
  - **Facturador**: Esencial + facturación electrónica DIAN. Precio: «Cotizar» (lo activa soporte).
  - **Pro**: Facturador + Agente de ventas. Precio: «Cotizar».
  - Cada sucursal adicional se cotiza aparte. No existe plan gratuito.
- Los precios publicados salen de `src/lib/data/pricing.ts` y deben coincidir con `pos_api` (`billing.constants.ts`).
- Sitio estático SvelteKit (adapter-static) en GitHub Pages: `https://placepos.kikedevs.com`. API del portal: `foxpos.kikedevs.com`.
- Descargas permanentes: Windows `.exe` y macOS `.dmg` (`releases.kikedevs.com`).
- Documentación pública en `/docs`, contenida como datos en `src/lib/data/docs.ts`.
- Modo claro por defecto, con opción de modo oscuro (decisión del usuario, 6-nov-2026).

## Brand Commitments

- Nombre: PlacePos (alternativas aceptadas en SEO: Placepos, Place POS). El asistente de IA se llama «Place».
- Logo: `static/logo.svg`, `static/logo-transparent.svg`, `static/logo-mark.png`.
- Voz: español de Colombia, directa, cercana, sin jerga contable; tutea al dueño.
- Sensación pedida por el usuario: fintech tecnológica moderna, premium, «de otro nivel».

## Evidence on Hand

- Testimonios reales (confirmados por el usuario el 6-nov-2026): Laura Gómez (Minimercado Las Palmas), Andrés Rivera (Distribuidora del Valle), Carolina Méndez (Tostadora Café Cumbre).
- Cifras confirmadas por el usuario: 30 % menos tiempo en cuadrar caja, 3 s para cerrar una venta, informes 24/7 en la web.
- Facturación electrónica validada en habilitación DIAN (facturas, NC y ND aceptadas).
- No hay: logos de clientes, prensa, certificaciones ni número de usuarios. No inventarlos.

## Product Principles

1. La verdad del producto manda: ninguna promesa, precio o cifra que la app o el cobro no cumplan.
2. Todo conectado: mostrar el flujo (vender → inventario → caja → informe → factura), no módulos sueltos.
3. La FE y el Agente son las dos grandes razones nuevas para elegir PlacePos; el resto del ERP es la base sólida.
4. Claridad antes que jerga: el dueño debe entender cada beneficio en una lectura.

## Accessibility & Inclusion

Contraste AA en ambos temas; respeto a `prefers-reduced-motion` (toda animación decorativa se apaga o se reduce); navegación por teclado completa.
