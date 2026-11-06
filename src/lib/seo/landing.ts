// ---------------------------------------------------------------------------
// SEO + GEO de la landing.
//
// Datos estructurados (JSON-LD) en un solo `@graph` con entidades enlazadas
// por `@id`: la Organización PUBLICA el SoftwareApplication que esta WebPage
// DESCRIBE, con sus precios REALES, su video y su FAQ citable. Un grafo
// conectado es lo que mejor entienden Google y los motores generativos
// (ChatGPT, Perplexity, AI Overviews).
//
// Regla: cada dato aquí existe también, visible, en la página. Nada inventado
// (sin ratings falsos ni reseñas con estrellas que la página no muestra), y
// solo las plataformas con instalador publicado (hoy Windows + web).
// ---------------------------------------------------------------------------
import { SITE, FAQ, INDUSTRIES } from '$lib/data/site';
import { PRICING } from '$lib/data/pricing';
import { buildTiers, monthlyEquivalent } from '$lib/utils/pricing';
import { normalizeWhatsappNumber, whatsappHref } from '$lib/utils/whatsapp';

/** Fecha de la última revisión de contenido (señal de frescura). A mano. */
export const LANDING_DATE_MODIFIED = '2026-11-06';

export const LANDING_TITLE = `${SITE.name} — ${SITE.tagline}`;

/** Tarjeta social 1200×630 (cuadro real del software + marca). */
export const OG_IMAGE = {
	url: `${SITE.domain}/og-placepos.jpg`,
	width: 1200,
	height: 630,
	type: 'image/jpeg',
	alt: 'PlacePos: el ERP con facturación electrónica DIAN y agente de ventas con IA, con su dashboard en pantalla'
} as const;

/** El video del hero, tal como se sirve en la página. */
export const HERO_VIDEO = {
	content_url: `${SITE.domain}/media/placepos-hero.mp4`,
	thumbnail_url: `${SITE.domain}/media/placepos-hero-poster.webp`,
	duration: 'PT19S',
	upload_date: '2026-11-06'
} as const;

export const LANDING_KEYWORDS = [
	'ERP Colombia',
	'facturación electrónica DIAN',
	'factura electrónica POS',
	'software de facturación electrónica',
	'agente de ventas con IA',
	'chatbot de ventas WhatsApp',
	'ventas por Telegram',
	'punto de venta',
	'POS para tiendas',
	'software para minimercados',
	'software para distribuidoras',
	'POS para restaurantes',
	'inventario',
	'cartera y créditos',
	'tesorería',
	'multi-sucursal',
	'PlacePos'
];

/** Teléfono de contacto en formato E.164 legible (+57 …). */
export function contactTelephone(): string {
	return `+${normalizeWhatsappNumber(SITE.whatsapp.number)}`;
}

export function buildLandingLd() {
	const url = SITE.domain;
	const orgId = `${url}/#organization`;
	const siteId = `${url}/#website`;
	const pageId = `${url}/#webpage`;
	const softwareId = `${url}/#software`;
	const videoId = `${url}/#video`;
	const faqId = `${url}/#faq`;
	const telephone = contactTelephone();
	const tiers = buildTiers();

	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': orgId,
				name: SITE.name,
				url,
				email: SITE.email,
				telephone,
				description: SITE.description,
				logo: { '@type': 'ImageObject', url: `${url}/logo.png`, width: 1024, height: 1024 },
				areaServed: { '@type': 'Country', name: 'Colombia' },
				contactPoint: [
					{
						'@type': 'ContactPoint',
						contactType: 'sales',
						telephone,
						url: whatsappHref(SITE.whatsapp.number),
						areaServed: 'CO',
						availableLanguage: ['Spanish']
					},
					{
						'@type': 'ContactPoint',
						contactType: 'customer support',
						email: SITE.email,
						telephone,
						areaServed: 'CO',
						availableLanguage: ['Spanish']
					}
				]
			},
			{
				// Asociación marca ↔ dominio (incluye variantes de escritura).
				'@type': 'WebSite',
				'@id': siteId,
				name: SITE.name,
				alternateName: ['Placepos', 'Place Pos', 'Place POS'],
				url,
				inLanguage: 'es-CO',
				publisher: { '@id': orgId }
			},
			{
				'@type': 'WebPage',
				'@id': pageId,
				url,
				name: LANDING_TITLE,
				description: SITE.description,
				inLanguage: 'es-CO',
				isPartOf: { '@id': siteId },
				about: { '@id': softwareId },
				primaryImageOfPage: OG_IMAGE.url,
				video: { '@id': videoId },
				dateModified: LANDING_DATE_MODIFIED
			},
			{
				'@type': 'VideoObject',
				'@id': videoId,
				name: `${SITE.name} en acción`,
				description:
					'Recorrido por el software real: el dashboard del negocio, una venta en el punto de venta, la factura electrónica aceptada por la DIAN y un pedido que llega del agente de ventas con IA.',
				thumbnailUrl: HERO_VIDEO.thumbnail_url,
				contentUrl: HERO_VIDEO.content_url,
				uploadDate: HERO_VIDEO.upload_date,
				duration: HERO_VIDEO.duration,
				inLanguage: 'es-CO',
				publisher: { '@id': orgId }
			},
			{
				'@type': 'SoftwareApplication',
				'@id': softwareId,
				name: SITE.name,
				applicationCategory: 'BusinessApplication',
				applicationSubCategory: 'ERP y punto de venta con facturación electrónica',
				// Solo lo que tiene instalador publicado; macOS aún no.
				operatingSystem: 'Windows 10, Windows 11, Web',
				downloadUrl: SITE.downloads.windows,
				description: SITE.description,
				url,
				image: OG_IMAGE.url,
				screenshot: HERO_VIDEO.thumbnail_url,
				softwareVersion: SITE.version,
				inLanguage: 'es-CO',
				countriesSupported: 'CO',
				publisher: { '@id': orgId },
				audience: {
					'@type': 'BusinessAudience',
					audienceType: INDUSTRIES.map((i) => i.title).join(', ')
				},
				// Precios REALES: solo Esencial se publica (mensual/anual). Facturador
				// y Pro se cotizan, así que no llevan precio.
				offers: {
					'@type': 'AggregateOffer',
					priceCurrency: PRICING.currency,
					lowPrice: String(PRICING.monthly_price),
					highPrice: String(PRICING.annual_price),
					offerCount: 2,
					offers: [
						{
							'@type': 'Offer',
							name: 'Esencial anual',
							price: String(PRICING.annual_price),
							priceCurrency: PRICING.currency,
							description: `Plan Esencial anual de ${SITE.name} (equivale a ${monthlyEquivalent().toLocaleString('es-CO')} ${PRICING.currency} al mes), con ${PRICING.trial_days} días de prueba`
						},
						{
							'@type': 'Offer',
							name: 'Esencial mensual',
							price: String(PRICING.monthly_price),
							priceCurrency: PRICING.currency,
							description: `Plan Esencial mensual de ${SITE.name}, con ${PRICING.trial_days} días de prueba`
						}
					]
				},
				featureList: [...new Set([
					'Facturación electrónica DIAN desde el ticket (factura, nota crédito y nota débito)',
					'Ticket impreso con QR y CUFE',
					'Agente de ventas con IA en WhatsApp y Telegram',
					...tiers.flatMap((t) => t.includes).filter((f) => !/DIAN|Agente/i.test(f)),
					'Modo restaurante: mesas, comandas y turnos',
					'Multi-sucursal con vista consolidada',
					'Asistente con IA para consultar el negocio'
				])]
			},
			{
				'@type': 'FAQPage',
				'@id': faqId,
				inLanguage: 'es-CO',
				isPartOf: { '@id': pageId },
				mainEntity: FAQ.map((f) => ({
					'@type': 'Question',
					name: f.q,
					acceptedAnswer: { '@type': 'Answer', text: f.a }
				}))
			}
		]
	};
}

/** JSON-LD listo para `<script type="application/ld+json">` (sin cerrar el tag). */
export function serializeLd(graph: unknown): string {
	return JSON.stringify(graph).replace(/</g, '\\u003c');
}
