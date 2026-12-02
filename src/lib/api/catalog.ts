import { SITE } from '$lib/data/site';
import { apiRequest } from './client';
import { formatCop } from '$lib/utils/pricing';

// ---------------------------------------------------------------------------
// Catálogo público de un negocio (pos_api `GET /catalog/:slug`).
//
// Es anónimo: no lleva token. Si el negocio no existe o no publicó su catálogo,
// el API responde 404 y `apiRequest` lanza un `ApiError` con `status === 404`
// que la página traduce a su estado "no encontrado".
// ---------------------------------------------------------------------------

export interface CatalogPrice {
	name: string;
	price: number;
}

export interface CatalogProduct {
	id: number;
	name: string;
	description: string | null;
	category: string | null;
	/** Ruta RELATIVA al API (`/product-images/serve?...`) o null. */
	image_url: string | null;
	prices: CatalogPrice[];
	/** El negocio marcó el producto como fuera de stock: visible pero no disponible. */
	out_of_stock: boolean;
}

export interface CatalogBusiness {
	name: string;
	slug: string;
	/** Preferencia del negocio: mostrar el catálogo agrupado por categoría. */
	group_by_category: boolean;
	/** Ruta RELATIVA al API de la portada del hero, o null si no hay. */
	cover_image_url: string | null;
	/**
	 * Número del botón flotante de WhatsApp (solo dígitos, con indicativo) o
	 * null si el negocio no lo activó. Opcional: un API anterior no lo envía.
	 */
	whatsapp_number?: string | null;
}

export interface Catalog {
	business: CatalogBusiness;
	products: CatalogProduct[];
	count: number;
}

/** Pide el catálogo de un negocio por su slug. */
export const getCatalog = (slug: string): Promise<Catalog> =>
	apiRequest<Catalog>(`/catalog/${encodeURIComponent(slug)}`);

// ---------------------------------------------------------------------------
// Agrupación por categoría (presentación en el cliente).
//
// El backend entrega los productos planos (ordenados por nombre); cuando el
// negocio pide agrupar por categoría, la página los organiza aquí. Es lógica
// pura y testeable: nada de DOM.
// ---------------------------------------------------------------------------

/** Rótulo del grupo de los productos sin categoría. Siempre va al final. */
export const UNCATEGORIZED_LABEL = 'Otros';

/** Un grupo de productos de una misma categoría, con su ancla de navegación. */
export interface CatalogCategoryGroup {
	category: string;
	/** `id` del `<section>` al que salta el sidebar. Único dentro del catálogo. */
	anchor: string;
	products: CatalogProduct[];
}

/**
 * Convierte el nombre de una categoría en un `id` de ancla estable: sin
 * acentos, minúsculas y solo `[a-z0-9-]`. Se antepone `cat-` para no chocar con
 * otros ids de la página.
 */
export const categoryAnchorId = (category: string): string => {
	const base = category
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
	return `cat-${base || 'otros'}`;
};

/**
 * Agrupa los productos por categoría preservando el orden de entrada dentro de
 * cada grupo. Las categorías se ordenan alfabéticamente (español); el grupo
 * "Otros" (productos sin categoría) siempre queda al final. Las anclas se
 * desduplican por si dos nombres distintos normalizan igual.
 */
export const groupProductsByCategory = (products: CatalogProduct[]): CatalogCategoryGroup[] => {
	const buckets = new Map<string, CatalogProduct[]>();
	for (const product of products) {
		const key = product.category?.trim() || UNCATEGORIZED_LABEL;
		const existing = buckets.get(key);
		if (existing) existing.push(product);
		else buckets.set(key, [product]);
	}

	const groups = [...buckets.entries()].map(([category, items]) => ({
		category,
		anchor: categoryAnchorId(category),
		products: items
	}));

	groups.sort((a, b) => {
		if (a.category === UNCATEGORIZED_LABEL) return 1;
		if (b.category === UNCATEGORIZED_LABEL) return -1;
		return a.category.localeCompare(b.category, 'es', { sensitivity: 'base' });
	});

	// Anclas únicas: si colisionan, se sufijan con un contador.
	const seen = new Set<string>();
	for (const group of groups) {
		let anchor = group.anchor;
		let n = 2;
		while (seen.has(anchor)) anchor = `${group.anchor}-${n++}`;
		seen.add(anchor);
		group.anchor = anchor;
	}

	return groups;
};

/**
 * URL absoluta de una imagen del catálogo. El API devuelve la ruta relativa de
 * su proxy firmado; aquí se antepone la base del API para que `<img>` la cargue
 * (el endpoint `/product-images/serve` es público).
 */
export const catalogImageSrc = (path: string | null): string | null =>
	path ? `${SITE.apiUrl}${path}` : null;

// ---------------------------------------------------------------------------
// Botón flotante de WhatsApp del negocio.
// ---------------------------------------------------------------------------

/** El API ya entrega el número normalizado; aquí solo se acepta E.164 sin "+". */
const WHATSAPP_NUMBER_PATTERN = /^[0-9]{8,15}$/;

/** Mensaje con el que se abre el chat (el cliente puede editarlo antes de enviar). */
export const catalogWhatsappMessage = (business_name: string): string =>
	`Hola, vi el catálogo de ${business_name.trim()} y quiero hacer un pedido.`;

/** Número de WhatsApp utilizable del negocio, o `null` si no activó el botón. */
const businessWhatsappNumber = (business: CatalogBusiness): string | null => {
	const number = (business.whatsapp_number ?? '').replace(/\D/g, '');
	return WHATSAPP_NUMBER_PATTERN.test(number) ? number : null;
};

const waLink = (number: string, message: string): string =>
	`https://wa.me/${number}?text=${encodeURIComponent(message)}`;

/**
 * Enlace `wa.me` del botón flotante del catálogo, o `null` si el negocio no
 * habilitó el botón (número ausente) o el número no es válido → no se pinta.
 */
export const catalogWhatsappHref = (business: CatalogBusiness): string | null => {
	const number = businessWhatsappNumber(business);
	return number ? waLink(number, catalogWhatsappMessage(business.name)) : null;
};

/**
 * Mensaje para preguntar por UN producto. Lleva el nombre en negrita de
 * WhatsApp (`*...*`) y el precio más bajo, para que el negocio identifique el
 * ítem sin adivinar. Si está fuera de stock, pregunta cuándo vuelve.
 */
export const productWhatsappMessage = (business_name: string, product: CatalogProduct): string => {
	const lowest = [...product.prices].sort((a, b) => a.price - b.price)[0];
	const price_text = lowest ? ` (${formatCop(lowest.price)})` : '';
	const question = product.out_of_stock
		? '¿Cuándo vuelve a estar disponible?'
		: '¿Está disponible?';
	return `Hola, vi en el catálogo de ${business_name.trim()} este producto: *${product.name.trim()}*${price_text}. ${question}`;
};

/**
 * Enlace `wa.me` para preguntar por un producto específico, o `null` si el
 * negocio no activó el botón de WhatsApp (entonces la tarjeta no lo muestra).
 */
export const productWhatsappHref = (
	business: CatalogBusiness,
	product: CatalogProduct
): string | null => {
	const number = businessWhatsappNumber(business);
	return number ? waLink(number, productWhatsappMessage(business.name, product)) : null;
};
