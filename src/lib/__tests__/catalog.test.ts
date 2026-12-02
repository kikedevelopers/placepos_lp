import { describe, it, expect } from 'vitest';

import {
	catalogWhatsappHref,
	catalogWhatsappMessage,
	categoryAnchorId,
	groupProductsByCategory,
	productWhatsappHref,
	productWhatsappMessage,
	UNCATEGORIZED_LABEL,
	type CatalogBusiness,
	type CatalogProduct
} from '$lib/api/catalog';

// ---------------------------------------------------------------------------
// Agrupación del catálogo por categoría.
//
// La página pública agrupa los productos en el cliente cuando el negocio lo
// pide. El orden (categorías alfabéticas, "Otros" al final) y las anclas
// (estables y únicas) son lo que hace que el sidebar de navegación lleve al
// grupo correcto, así que se fijan con tests.
// ---------------------------------------------------------------------------

const makeProduct = (id: number, name: string, category: string | null): CatalogProduct => ({
	id,
	name,
	description: null,
	category,
	image_url: null,
	prices: [{ name: 'Precio', price: 1000 }],
	out_of_stock: false
});

describe('categoryAnchorId', () => {
	it('quita acentos, pasa a minúsculas y deja solo [a-z0-9-]', () => {
		expect(categoryAnchorId('Café')).toBe('cat-cafe');
		expect(categoryAnchorId('Bebidas Frías')).toBe('cat-bebidas-frias');
		expect(categoryAnchorId('Panadería & Repostería')).toBe('cat-panaderia-reposteria');
	});

	it('recorta guiones sobrantes de los extremos', () => {
		expect(categoryAnchorId('  Té  ')).toBe('cat-te');
		expect(categoryAnchorId('***')).toBe('cat-otros');
	});
});

describe('groupProductsByCategory', () => {
	it('agrupa por categoría y preserva el orden de entrada dentro del grupo', () => {
		const products = [
			makeProduct(1, 'Americano', 'Café'),
			makeProduct(2, 'Latte', 'Café'),
			makeProduct(3, 'Croissant', 'Panadería')
		];
		const groups = groupProductsByCategory(products);

		const cafe = groups.find((g) => g.category === 'Café');
		expect(cafe?.products.map((p) => p.id)).toEqual([1, 2]);
		expect(groups.find((g) => g.category === 'Panadería')?.products).toHaveLength(1);
	});

	it('ordena las categorías alfabéticamente (español)', () => {
		const products = [
			makeProduct(1, 'Z', 'Zumos'),
			makeProduct(2, 'A', 'Aromáticas'),
			makeProduct(3, 'C', 'Café')
		];
		const groups = groupProductsByCategory(products);
		expect(groups.map((g) => g.category)).toEqual(['Aromáticas', 'Café', 'Zumos']);
	});

	it('manda los productos sin categoría al grupo "Otros", siempre al final', () => {
		const products = [
			makeProduct(1, 'Suelto', null),
			makeProduct(2, 'Vacío', '   '),
			makeProduct(3, 'Americano', 'Café')
		];
		const groups = groupProductsByCategory(products);

		expect(groups.at(-1)?.category).toBe(UNCATEGORIZED_LABEL);
		expect(groups.at(-1)?.products.map((p) => p.id)).toEqual([1, 2]);
		expect(groups[0].category).toBe('Café');
	});

	it('genera anclas únicas aunque dos categorías normalicen igual', () => {
		const products = [makeProduct(1, 'a', 'Café'), makeProduct(2, 'b', 'cafe')];
		const groups = groupProductsByCategory(products);
		const anchors = groups.map((g) => g.anchor);
		expect(new Set(anchors).size).toBe(anchors.length);
	});

	it('un catálogo vacío no produce grupos', () => {
		expect(groupProductsByCategory([])).toEqual([]);
	});
});

// ---------------------------------------------------------------------------
// Botón flotante de WhatsApp: solo se pinta si el negocio lo activó.
// ---------------------------------------------------------------------------

const makeBusiness = (over: Partial<CatalogBusiness> = {}): CatalogBusiness => ({
	name: 'Esencia & Grano',
	slug: 'esenciaygrano',
	group_by_category: false,
	cover_image_url: null,
	whatsapp_number: '573001234567',
	...over
});

describe('catalogWhatsappMessage', () => {
	it('menciona el nombre del negocio', () => {
		expect(catalogWhatsappMessage('  Esencia & Grano ')).toBe(
			'Hola, vi el catálogo de Esencia & Grano y quiero hacer un pedido.'
		);
	});
});

describe('catalogWhatsappHref', () => {
	it('arma el enlace wa.me del negocio con el mensaje codificado', () => {
		const message_param = encodeURIComponent(catalogWhatsappMessage('Esencia & Grano'));
		expect(catalogWhatsappHref(makeBusiness())).toBe(
			`https://wa.me/573001234567?text=${message_param}`
		);
	});

	it('el & del nombre no rompe la query del enlace', () => {
		const href = catalogWhatsappHref(makeBusiness()) ?? '';
		expect(new URL(href).searchParams.get('text')).toContain('Esencia & Grano');
	});

	it('null cuando el negocio no activó el botón (sin número)', () => {
		expect(catalogWhatsappHref(makeBusiness({ whatsapp_number: null }))).toBeNull();
	});

	it('null cuando el API es anterior y no envía el campo (version-skew)', () => {
		const { whatsapp_number: _omit, ...legacy } = makeBusiness();
		expect(catalogWhatsappHref(legacy as CatalogBusiness)).toBeNull();
	});

	it.each(['', '1234567', '1234567890123456', 'abc'])('null con un número inválido «%s»', (raw) => {
		expect(catalogWhatsappHref(makeBusiness({ whatsapp_number: raw }))).toBeNull();
	});
});

// ---------------------------------------------------------------------------
// Preguntar por un producto específico por WhatsApp.
// ---------------------------------------------------------------------------

describe('productWhatsappMessage', () => {
	it('nombra el negocio, el producto en negrita y su precio más bajo', () => {
		const product = {
			...makeProduct(1, ' Café 500g ', 'Café'),
			prices: [
				{ name: 'Detal', price: 12000 },
				{ name: 'Mayor', price: 10000 }
			]
		};
		expect(productWhatsappMessage('Esencia & Grano', product)).toBe(
			'Hola, vi en el catálogo de Esencia & Grano este producto: *Café 500g* ($10.000). ¿Está disponible?'
		);
	});

	it('sin precios omite el paréntesis del precio', () => {
		const product = { ...makeProduct(2, 'Sin precio', null), prices: [] };
		expect(productWhatsappMessage('Esencia & Grano', product)).toBe(
			'Hola, vi en el catálogo de Esencia & Grano este producto: *Sin precio*. ¿Está disponible?'
		);
	});

	it('fuera de stock pregunta cuándo vuelve', () => {
		const product = { ...makeProduct(3, 'Canela', 'Aromáticas'), out_of_stock: true };
		expect(productWhatsappMessage('Esencia & Grano', product)).toContain(
			'¿Cuándo vuelve a estar disponible?'
		);
	});
});

describe('productWhatsappHref', () => {
	const product = makeProduct(4, 'Ají molido x gramo', 'Aromáticas');

	it('abre el chat del negocio con el mensaje del producto', () => {
		const href = productWhatsappHref(makeBusiness(), product) ?? '';
		const url = new URL(href);
		expect(url.origin + url.pathname).toBe('https://wa.me/573001234567');
		expect(url.searchParams.get('text')).toBe(productWhatsappMessage('Esencia & Grano', product));
	});

	it('null si el negocio no activó WhatsApp', () => {
		expect(productWhatsappHref(makeBusiness({ whatsapp_number: null }), product)).toBeNull();
	});

	it('null con un API anterior que no envía el número', () => {
		const { whatsapp_number: _omit, ...legacy } = makeBusiness();
		expect(productWhatsappHref(legacy as CatalogBusiness, product)).toBeNull();
	});

	it('null con un número inválido', () => {
		expect(productWhatsappHref(makeBusiness({ whatsapp_number: '123' }), product)).toBeNull();
	});
});
