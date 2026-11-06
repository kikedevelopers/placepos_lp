import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FAQ, SITE } from '$lib/data/site';
import { PRICING } from '$lib/data/pricing';
import {
	HERO_VIDEO,
	LANDING_DATE_MODIFIED,
	LANDING_KEYWORDS,
	OG_IMAGE,
	buildLandingLd,
	contactTelephone,
	serializeLd
} from '$lib/seo/landing';

const STATIC = fileURLToPath(new URL('../../../static/', import.meta.url));
const read_static = (file: string) => readFileSync(`${STATIC}${file}`, 'utf8');
const local_path = (url: string) => `${STATIC}${url.replace(`${SITE.domain}/`, '')}`;

type Node = Record<string, unknown> & { '@type': string; '@id': string };
const graph = buildLandingLd()['@graph'] as Node[];
const node = (type: string) => {
	const found = graph.find((n) => n['@type'] === type);
	if (!found) throw new Error(`Falta el nodo ${type}`);
	return found;
};

describe('JSON-LD de la landing', () => {
	it('es un grafo conectado por @id', () => {
		const ids = new Set(graph.map((n) => n['@id']));
		expect(ids.size).toBe(graph.length);
		const refs = JSON.stringify(graph).match(/"@id":"[^"]+"/g) ?? [];
		for (const ref of refs) expect(ids.has(JSON.parse(`{${ref}}`)['@id'])).toBe(true);
		expect(node('WebPage').about).toEqual({ '@id': node('SoftwareApplication')['@id'] });
		expect(node('WebPage').video).toEqual({ '@id': node('VideoObject')['@id'] });
	});

	it('solo declara las plataformas con instalador publicado (no macOS)', () => {
		const app = node('SoftwareApplication');
		expect(app.operatingSystem).toMatch(/Windows/);
		expect(app.operatingSystem).not.toMatch(/mac/i);
		expect(app.downloadUrl).toBe(SITE.downloads.windows);
		expect(JSON.stringify(graph)).not.toMatch(/macOS disponible|\.dmg/i);
	});

	it('publica solo los precios reales de Esencial (Facturador y Pro se cotizan)', () => {
		const offers = node('SoftwareApplication').offers as { lowPrice: string; highPrice: string; offers: { price: string; name: string }[] };
		expect(offers.lowPrice).toBe(String(PRICING.monthly_price));
		expect(offers.highPrice).toBe(String(PRICING.annual_price));
		expect(offers.offers.map((o) => o.price).sort()).toEqual([String(PRICING.annual_price), String(PRICING.monthly_price)].sort());
		expect(offers.offers.every((o) => o.name.startsWith('Esencial'))).toBe(true);
		expect(offers.offers.some((o) => o.price === '0')).toBe(false);
	});

	it('destaca la facturación DIAN y el agente en la lista de funciones', () => {
		const features = (node('SoftwareApplication').featureList as string[]).join(' | ');
		expect(features).toMatch(/Facturación electrónica DIAN/);
		expect(features).toMatch(/Agente de ventas con IA en WhatsApp y Telegram/);
		expect(features).toMatch(/restaurante/i);
		const list = node('SoftwareApplication').featureList as string[];
		expect(new Set(list).size).toBe(list.length);
	});

	it('no inventa reseñas ni calificaciones', () => {
		const text = JSON.stringify(graph);
		expect(text).not.toMatch(/aggregateRating|"Review"/);
	});

	it('el contacto de ventas es el WhatsApp del sitio', () => {
		expect(contactTelephone()).toBe('+573117323107');
		const org = node('Organization');
		const points = org.contactPoint as { contactType: string; url?: string; telephone: string }[];
		const sales = points.find((p) => p.contactType === 'sales');
		expect(sales?.url).toBe('https://wa.me/573117323107');
		expect(sales?.telephone).toBe('+573117323107');
	});

	it('el FAQ estructurado es el mismo que se ve en la página', () => {
		const faq = node('FAQPage').mainEntity as { name: string; acceptedAnswer: { text: string } }[];
		expect(faq.map((q) => q.name)).toEqual(FAQ.map((f) => f.q));
		expect(faq.map((q) => q.acceptedAnswer.text)).toEqual(FAQ.map((f) => f.a));
	});

	it('el video y las imágenes declaradas existen en static/', () => {
		expect(existsSync(local_path(HERO_VIDEO.content_url))).toBe(true);
		expect(existsSync(local_path(HERO_VIDEO.thumbnail_url))).toBe(true);
		expect(existsSync(local_path(OG_IMAGE.url))).toBe(true);
		expect(node('VideoObject').duration).toMatch(/^PT\d+S$/);
	});

	it('serializa sin poder cerrar el <script> que lo contiene', () => {
		const out = serializeLd({ a: '</script><b>' });
		expect(out).not.toContain('<');
		expect(JSON.parse(out)).toEqual({ a: '</script><b>' });
	});

	it('las palabras clave cubren FE, agente y tipos de negocio sin repetirse', () => {
		const kw = LANDING_KEYWORDS.join(' ').toLowerCase();
		for (const term of ['dian', 'agente', 'whatsapp', 'restaurantes', 'distribuidoras', 'minimercados']) {
			expect(kw).toContain(term);
		}
		expect(new Set(LANDING_KEYWORDS).size).toBe(LANDING_KEYWORDS.length);
	});
});

describe('llms.txt (GEO)', () => {
	const llms = read_static('llms.txt');

	it('presenta la facturación DIAN, el agente y los tres planes', () => {
		expect(llms).toMatch(/## Facturación electrónica DIAN/);
		expect(llms).toMatch(/## Agente de ventas con IA/);
		for (const tier of ['Esencial', 'Facturador', 'Pro']) expect(llms).toContain(`- ${tier}`);
	});

	it('cita los precios reales', () => {
		const cop = (n: number) => n.toLocaleString('es-CO');
		expect(llms).toContain(`${cop(PRICING.monthly_price)} COP al mes`);
		expect(llms).toContain(`${cop(PRICING.annual_price)} COP al año`);
		expect(llms).toContain(`${PRICING.trial_days} días`);
	});

	it('no ofrece macOS como disponible', () => {
		expect(llms).toMatch(/macOS todavía NO está disponible/);
		expect(llms).not.toMatch(/Descargar para macOS|\.dmg/);
	});

	it('incluye el contacto por WhatsApp y la descarga de Windows', () => {
		expect(llms).toContain('https://wa.me/573117323107');
		expect(llms).toContain(SITE.downloads.windows);
	});
});

describe('sitemap', () => {
	it('la landing y la documentación llevan la fecha de la última revisión', () => {
		const sitemap = read_static('sitemap.xml');
		for (const loc of [`${SITE.domain}/`, `${SITE.domain}/docs`]) {
			const block = sitemap.slice(sitemap.indexOf(`<loc>${loc}</loc>`));
			expect(block).toMatch(new RegExp(`^<loc>${loc}</loc>\\s*<lastmod>${LANDING_DATE_MODIFIED}</lastmod>`));
		}
	});
});
