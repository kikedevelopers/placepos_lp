import { dev } from '$app/environment';
import { PRICING } from './pricing';
import { annualCostOfMonthly, annualSavings, formatCop } from '$lib/utils/pricing';

export const SITE = {
	name: 'PlacePos',
	// Dominio REAL donde vive el sitio (custom domain de GitHub Pages). Es la
	// base de canonical, Open Graph, JSON-LD y sitemap.
	domain: 'https://placepos.kikedevs.com',
	tagline: 'El ERP con facturación electrónica DIAN y agente de ventas con IA',
	description:
		'PlacePos es el ERP todo-en-uno para tu negocio en Colombia: punto de venta, inventario, compras, gastos, tesorería, créditos e informes, con facturación electrónica validada por la DIAN desde el mismo ticket y un agente de ventas con IA que atiende a tus clientes por WhatsApp y Telegram.',
	email: 'hola@placepos.com',
	/**
	 * API al que llaman las páginas que hablan con el backend (`/activar`).
	 * En desarrollo apunta al pos_api LOCAL (los tokens se emiten contra la base
	 * local, y producción no tiene este origen en su CORS).
	 */
	apiUrl: dev ? 'http://localhost:3010' : 'https://foxpos.kikedevs.com',
	// Prueba de días, no plan gratuito: la promesa del botón principal tiene que
	// coincidir con lo que el cliente encuentra en Precios.
	ctaPrimary: `Pruébalo ${PRICING.trial_days} días gratis`,
	version: '1.0.0',
	// Enlaces PERMANENTES (siempre la última versión publicada).
	downloads: {
		windows: 'https://releases.kikedevs.com/placepos-latest-setup.exe'
	},
	// Plataformas que AÚN no tienen instalador publicado: se muestran como
	// «próximamente», nunca como descarga. Al publicar la de macOS, agregar su
	// enlace a `downloads` y quitarla de aquí.
	upcomingPlatforms: ['macOS'],
	// Contacto directo con el equipo (botón flotante de WhatsApp).
	whatsapp: {
		number: '3117323107',
		message: 'Hola, quiero saber más sobre PlacePos.'
	}
};

/** Navegación principal de la landing (anclas que existen en la página). */
export const NAV_LINKS = [
	{ href: '#facturacion', label: 'Facturación electrónica' },
	{ href: '#agente', label: 'Agente de ventas' },
	{ href: '#plataforma', label: 'Plataforma' },
	{ href: '#precios', label: 'Precios' }
] as const;

// ---------------------------------------------------------------------------
// Facturación electrónica — la primera gran solución.
// Todo lo que se afirma aquí existe en el producto (pos_api electronic-invoices
// + APIDIAN) y se validó en el ambiente de habilitación de la DIAN.
// ---------------------------------------------------------------------------
export interface Point {
	icon: string;
	title: string;
	desc: string;
}

export const FE_POINTS: Point[] = [
	{
		icon: 'receipt',
		title: 'Factura desde el mismo ticket',
		desc: 'Cobras en el POS y facturas con un clic. Sin otro programa, sin volver a digitar productos ni clientes.'
	},
	{
		icon: 'shield',
		title: 'Revisa antes de enviar',
		desc: 'Antes de salir hacia la DIAN, PlacePos valida emisor, cliente, productos e impuestos y te dice exactamente qué corregir.'
	},
	{
		icon: 'file',
		title: 'Notas crédito y débito',
		desc: 'Editas o anulas una venta facturada y las notas quedan listas para enviar, con el IVA de cada línea cuadrado al peso.'
	},
	{
		icon: 'qr',
		title: 'Ticket con QR y CUFE',
		desc: 'El ticket térmico imprime la representación gráfica: número de factura, QR de consulta, CUFE, resolución y forma de pago.'
	},
	{
		icon: 'refresh',
		title: 'Reintentos sin duplicar',
		desc: 'Si la DIAN no responde, se reenvía el mismo documento con el mismo número. Nunca dos facturas por una venta.'
	},
	{
		icon: 'chart',
		title: 'Nada se queda sin facturar',
		desc: 'El informe «Ventas sin factura» y el contador del menú te muestran qué falta emitir hoy y qué está pendiente ante la DIAN.'
	}
];

/** Los pasos que recorre una factura (la demostración de la sección). */
export const FE_STEPS = [
	{ label: 'Venta cobrada', detail: 'Ticket VTA-8134 · $31.500' },
	{ label: 'Validación previa', detail: 'Emisor, cliente, productos e IVA' },
	{ label: 'Enviada a la DIAN', detail: 'Firmada con tu certificado' },
	{ label: 'Aceptada', detail: 'CUFE y QR en el ticket' }
] as const;

// ---------------------------------------------------------------------------
// Agente de ventas — la segunda gran solución.
// ---------------------------------------------------------------------------
export const AGENT_POINTS: Point[] = [
	{
		icon: 'message',
		title: 'Atiende en WhatsApp y Telegram',
		desc: 'Responde a tus clientes en el chat que ya usan, a cualquier hora, con el nombre y el tono de tu negocio.'
	},
	{
		icon: 'boxes',
		title: 'Vende con tu inventario real',
		desc: 'Consulta tus productos, precios y existencias al momento. Nunca ve ni comparte tus costos o tus márgenes.'
	},
	{
		icon: 'cart',
		title: 'Arma el pedido exacto',
		desc: 'Cantidades enteras, precio de lista y datos de entrega y pago confirmados con el cliente antes de cerrar.'
	},
	{
		icon: 'bell',
		title: 'Te avisa al instante',
		desc: 'Cada pedido llega en vivo a tu informe del agente y a la campana, con aviso del sistema en tu computador o celular.'
	},
	{
		icon: 'arrow',
		title: 'Del chat al POS en un clic',
		desc: 'Tomas el pedido, lo llevas al punto de venta y lo cobras como cualquier venta. Todo cuadra en tus informes.'
	},
	{
		icon: 'shield',
		title: 'Se enfoca en vender',
		desc: 'Si alguien solo quiere pasar el rato, el agente deja de responderle. Tu tiempo y tus créditos van a clientes reales.'
	}
];

/**
 * Conversación de DEMOSTRACIÓN del agente (datos sintéticos, rotulados en la
 * página). El negocio y los productos son ilustrativos.
 */
export const AGENT_CHAT = [
	{ from: 'client', text: 'Hola, ¿tienen esencia de vainilla?' },
	{
		from: 'agent',
		text: '¡Hola! Sí 😊 Esencia de vainilla x 60 ml a $8.500. Tengo 24 disponibles. ¿Cuántas necesitas?'
	},
	{ from: 'client', text: 'Mándame 3, y una canela en polvo' },
	{
		from: 'agent',
		text: 'Listo: 3 vainillas ($25.500) + 1 canela 100 g ($6.000). Total $31.500. ¿Te lo enviamos o lo recoges?'
	},
	{ from: 'client', text: 'Envío, pago contra entrega' },
	{ from: 'agent', text: '¡Pedido confirmado! Ya le avisé al negocio. Te escribimos cuando salga 🚚' }
] as const;

// ---------------------------------------------------------------------------
// Todo cuadra: el recorrido de un peso por el negocio.
// ---------------------------------------------------------------------------
export const FLOW = [
	{ icon: 'truck', title: 'Compras', desc: 'Entra la mercancía con su costo real, flete incluido.' },
	{ icon: 'boxes', title: 'Inventario', desc: 'Sabe qué tienes, qué te costó y a cómo lo vendes.' },
	{ icon: 'cart', title: 'Punto de venta', desc: 'Vendes y el stock baja solo; nace un ticket con su ganancia.' },
	{ icon: 'wallet', title: 'Tesorería', desc: 'La plata cae en su caja, billetera o banco. Si fue a crédito, queda por cobrar.' },
	{ icon: 'chart', title: 'Informes', desc: 'Todo se vuelve respuesta: cuánto vendiste, cuánto ganaste, qué falta.' }
] as const;

/** El resto del sistema: la base sólida que hace que todo cuadre. */
export const PLATFORM_MODULES: Point[] = [
	{
		icon: 'cart',
		title: 'Punto de venta veloz',
		desc: 'Lector de códigos, varias listas de precio, venta por monto o por peso, pago dividido, atajos de teclado y venta sin internet.'
	},
	{
		icon: 'boxes',
		title: 'Inventario en tiempo real',
		desc: 'Productos con presentaciones, combos con receta, hasta 4 precios, importación en Excel, fotos y modo auditor.'
	},
	{
		icon: 'truck',
		title: 'Compras y proveedores',
		desc: 'Flete distribuido al costo, compras a crédito con vencimiento, abonos a varias facturas y fotos del soporte.'
	},
	{
		icon: 'wallet',
		title: 'Tesorería completa',
		desc: 'Cajas, billeteras y bancos en una pantalla: traslados, ajustes, cierre de caja y cada movimiento con su rastro.'
	},
	{
		icon: 'receipt',
		title: 'Gastos bajo control',
		desc: 'Gastos variables y fijos con cortes quincenales o mensuales, pagos por abonos y anulaciones que devuelven la plata.'
	},
	{
		icon: 'users',
		title: 'Clientes y créditos',
		desc: 'Fichas, categorías, créditos, abonos, anticipos y puntos. Ves lo que te deben antes de volver a fiar.'
	},
	{
		icon: 'chart',
		title: 'Finanzas e informes',
		desc: 'Meta del mes y cuota diaria, ventas, cartera, comparativa, patrimonio y punto de equilibrio, al centavo.'
	},
	{
		icon: 'sparkles',
		title: 'Place, tu asistente con IA',
		desc: 'Pregúntale cómo va tu negocio, pídele registrar un gasto o una compra desde la foto de la factura. Siempre confirma antes.'
	},
	{
		icon: 'building',
		title: 'Multi-sucursal',
		desc: 'Todas tus sedes desde una cuenta, con datos aislados por negocio y un resumen consolidado cuando lo necesitas.'
	},
	{
		icon: 'shield',
		title: 'Empleados y permisos',
		desc: 'Roles con acceso por módulo: quién cobra, quién ve la caja, quién ve márgenes. Cada operación del ticket queda en su línea de tiempo.'
	},
	{
		icon: 'utensils',
		title: 'Modo restaurante',
		desc: 'Mesas y salones, comandas para la cocina por día y turnos impresos para llamar cada pedido.'
	},
	{
		icon: 'message',
		title: 'Tickets por WhatsApp y catálogo web',
		desc: 'Envía la factura al cliente desde tu propio número y comparte tu catálogo público con precios, sin costos ni stock.'
	}
];

/** Tipos de negocio (los que el usuario confirmó para la landing). */
export const INDUSTRIES = [
	{
		id: 'tiendas',
		title: 'Tiendas y minimercados',
		desc: 'Cobra rápido en el mostrador con el lector, vende por peso o por monto y cierra caja cuadrada cada noche.',
		points: ['Lector de códigos +1 al disparo', 'Venta sin internet', 'Cierre de caja y cuota diaria']
	},
	{
		id: 'distribuidoras',
		title: 'Distribuidoras y mayoristas',
		desc: 'Compra con flete al costo real, vende a crédito con listas de precio y lleva la cartera de cada cliente al día.',
		points: ['Hasta 4 listas de precio', 'Cartera y abonos', 'Compras a crédito con vencimiento']
	},
	{
		id: 'restaurantes',
		title: 'Restaurantes y cafés',
		desc: 'Toma pedidos por mesa, mándalos a la cocina como comandas y llama a cada cliente por su turno impreso.',
		points: ['Mesas y salones', 'Comandas del día', 'Turnos impresos']
	}
] as const;

export interface Stat {
	value: number;
	prefix?: string;
	suffix?: string;
	decimals?: number;
	label: string;
}

export const STATS: Stat[] = [
	{ value: 30, suffix: '%', label: 'menos tiempo en cuadrar caja' },
	{ value: 100, suffix: '%', label: 'de tu negocio en un solo lugar' },
	{ value: 3, suffix: 's', label: 'para cerrar una venta' },
	{ value: 24, suffix: '/7', label: 'tus informes, también en la web' }
];

export interface Testimonial {
	quote: string;
	name: string;
	role: string;
	initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			'Antes cerraba el día con una calculadora y rezando. Con PlacePos sé al segundo cuánto vendí, cuánto gasté y cuánto me queda.',
		name: 'Laura Gómez',
		role: 'Dueña · Minimercado Las Palmas',
		initials: 'LG'
	},
	{
		quote:
			'Tener inventario, compras y caja en el mismo lugar nos cambió la vida. Dejamos de perder plata en descuadres todos los meses.',
		name: 'Andrés Rivera',
		role: 'Gerente · Distribuidora del Valle',
		initials: 'AR'
	},
	{
		quote:
			'Abrí mi segunda sede sin contratar a nadie de administración. PlacePos me da la foto completa de las dos tiendas en un clic.',
		name: 'Carolina Méndez',
		role: 'Fundadora · Tostadora Café Cumbre',
		initials: 'CM'
	}
];

export interface FaqItem {
	q: string;
	a: string;
}

export const FAQ: FaqItem[] = [
	{
		q: '¿Cómo funciona PlacePos?',
		a: 'PlacePos es una aplicación de escritorio para Windows que instalas en el computador de tu negocio: rápida y estable para el ritmo del mostrador. Además incluye una sección web para consultar tus informes y hacer gestión desde donde estés, también en el celular. La versión para macOS está en camino.'
	},
	{
		q: '¿Cómo funciona la facturación electrónica?',
		a: 'Cobras en el punto de venta y, desde el mismo ticket, emites la factura electrónica de venta ante la DIAN. PlacePos revisa antes de enviar, imprime el ticket con QR y CUFE, y genera las notas crédito y débito cuando editas o anulas una venta facturada. Está en los planes Facturador y Pro, y te acompañamos en la habilitación ante la DIAN.'
	},
	{
		q: '¿Qué hace el agente de ventas?',
		a: 'Atiende a tus clientes por WhatsApp y Telegram a cualquier hora: consulta tu inventario y tus precios reales (nunca tus costos), arma el pedido con los datos de entrega y pago, y te avisa al instante para que lo lleves al punto de venta. Está en el plan Pro.'
	},
	{
		q: '¿Sirve para mi tipo de negocio?',
		a: 'Tiendas, minimercados, distribuidoras, mayoristas, restaurantes, cafés, ferreterías y más. Si vendes productos y manejas inventario, PlacePos es para ti. Los restaurantes tienen su propio modo, con mesas, comandas y turnos.'
	},
	{
		q: '¿Puedo manejar varias sucursales?',
		a: 'Sí. Administras todas tus sedes desde una sola cuenta, con datos independientes por negocio y una vista consolidada cuando la necesitas.'
	},
	{
		q: '¿Qué pasa cuando terminan los días de prueba?',
		a: 'Eliges plan y sigues donde ibas: tus productos, tus ventas y tus reportes quedan tal como los dejaste. No te pedimos tarjeta para probar, así que si decides que no es para ti, simplemente no pagas nada.'
	},
	{
		q: '¿Por qué el plan anual es más barato?',
		a: `Porque un negocio que se compromete un año nos permite planear el soporte y el desarrollo con calma, y ese ahorro te lo devolvemos: pagando mes a mes gastas ${formatCop(annualCostOfMonthly())} al año, y con el plan anual pagas ${formatCop(PRICING.annual_price)}. Son ${formatCop(annualSavings())} que se quedan en tu caja por el mismo producto.`
	},
	{
		q: '¿Qué incluye cada plan?',
		a: 'Esencial incluye todo el ERP: punto de venta, inventario, compras, gastos, tesorería, créditos, informes y las actualizaciones que salgan durante tu suscripción. Facturador suma la facturación electrónica DIAN y Pro suma además el agente de ventas; esos dos se cotizan según tu negocio. Cada sucursal adicional también se cotiza aparte, porque es un negocio más dentro de tu cuenta.'
	},
	{
		q: '¿Mis datos están seguros?',
		a: 'Tu información se respalda automáticamente y está disponible donde estés. Tú controlas quién accede y a qué dentro de tu equipo, y el agente de ventas nunca ve tus costos ni tus márgenes.'
	}
];
