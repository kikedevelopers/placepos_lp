import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTiers, quoteHref } from '$lib/utils/pricing';
import { FAQ, NAV_LINKS, SITE } from '$lib/data/site';
import { THEME_COLOR, next_theme, resolve_theme } from '$lib/utils/theme';

// ---------------------------------------------------------------------------
// Los tres niveles (decisión del 6-nov-2026): Esencial se compra en línea;
// Facturador y Pro se cotizan porque los activa soporte.
// ---------------------------------------------------------------------------
describe('niveles de precios', () => {
	const tiers = buildTiers();

	it('son tres, en orden de menor a mayor', () => {
		expect(tiers.map((t) => t.id)).toEqual(['esencial', 'facturador', 'pro']);
	});

	it('solo Esencial publica precio; los demás se cotizan', () => {
		expect(tiers.filter((t) => t.priced).map((t) => t.id)).toEqual(['esencial']);
	});

	it('cada nivel hereda el anterior, y el primero no hereda nada', () => {
		expect(tiers[0].inherits).toBeNull();
		expect(tiers[1].inherits).toBe('Todo lo de Esencial');
		expect(tiers[2].inherits).toBe('Todo lo de Facturador');
	});

	it('la facturación electrónica está en Facturador y el agente en Pro', () => {
		expect(tiers[1].includes.join(' ').toLowerCase()).toContain('dian');
		expect(tiers[2].includes.join(' ').toLowerCase()).toContain('agente');
		// Esencial no promete lo que no incluye.
		const esencial = tiers[0].includes.join(' ').toLowerCase();
		expect(esencial).not.toContain('factura electrónica');
		expect(esencial).not.toContain('agente');
	});

	it('hay exactamente un nivel destacado, con sello', () => {
		const highlighted = tiers.filter((t) => t.highlighted);
		expect(highlighted).toHaveLength(1);
		expect(highlighted[0].badge).toBeTruthy();
	});

	it('el CTA de Esencial es la prueba del botón principal', () => {
		expect(tiers[0].cta).toBe(SITE.ctaPrimary);
	});

	it('la cotización abre un correo al equipo con el nivel en el asunto', () => {
		const href = quoteHref(SITE.email, 'pro');
		expect(href.startsWith(`mailto:${SITE.email}?subject=`)).toBe(true);
		expect(decodeURIComponent(href)).toContain('Cotización plan Pro');
		expect(decodeURIComponent(quoteHref(SITE.email, 'facturador'))).toContain('plan Facturador');
	});
});

describe('el FAQ explica las dos grandes soluciones y qué plan las trae', () => {
	const text = FAQ.map((f) => `${f.q} ${f.a}`).join(' ');

	it('responde cómo funciona la facturación electrónica y en qué planes está', () => {
		expect(text).toContain('facturación electrónica');
		expect(text).toMatch(/Facturador y Pro/);
	});

	it('responde qué hace el agente, por qué canales y en qué plan', () => {
		expect(text).toMatch(/WhatsApp y Telegram/);
		expect(text).toMatch(/plan Pro/);
	});

	it('ya no promete que el precio base "incluye todo"', () => {
		expect(text.toLowerCase()).not.toContain('incluye todo:');
	});
});

describe('tema', () => {
	it('claro por defecto: solo "dark" guardado activa el oscuro', () => {
		expect(resolve_theme(null)).toBe('light');
		expect(resolve_theme(undefined)).toBe('light');
		expect(resolve_theme('cualquier-cosa')).toBe('light');
		expect(resolve_theme('light')).toBe('light');
		expect(resolve_theme('dark')).toBe('dark');
	});

	it('el conmutador alterna', () => {
		expect(next_theme('light')).toBe('dark');
		expect(next_theme('dark')).toBe('light');
	});

	it('el color de la barra del navegador es el del papel de cada tema', () => {
		const app_html = readFileSync(fileURLToPath(new URL('../../app.html', import.meta.url)), 'utf8');
		expect(app_html).toContain(`content="${THEME_COLOR.light}"`);
		expect(app_html).toContain(THEME_COLOR.dark);
		// El <html> no nace en oscuro: lo decide el script previo al pintado.
		expect(app_html).not.toMatch(/<html[^>]*class="dark"/);
	});
});

describe('la navegación principal apunta a secciones que existen', () => {
	const SRC = fileURLToPath(new URL('../../', import.meta.url));
	const ids = new Set<string>();
	const walk = (dir: string) => {
		for (const entry of readdirSync(dir)) {
			const full = join(dir, entry);
			if (statSync(full).isDirectory()) walk(full);
			else if (entry.endsWith('.svelte')) {
				for (const m of readFileSync(full, 'utf8').matchAll(/\bid="([\w-]+)"/g)) ids.add(m[1]);
			}
		}
	};
	walk(SRC);

	it.each(NAV_LINKS.map((l) => [l.label, l.href]))('«%s» → %s', (_label, href) => {
		expect(ids.has(href.replace('#', ''))).toBe(true);
	});
});
