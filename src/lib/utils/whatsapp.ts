/**
 * Enlaces de contacto directo por WhatsApp (wa.me).
 *
 * El número se guarda como lo escribiría una persona en Colombia; aquí se
 * normaliza al formato internacional que pide wa.me (solo dígitos, con 57).
 */
const COLOMBIA_PREFIX = '57';

export function normalizeWhatsappNumber(raw: string): string {
	const digits = raw.replace(/\D/g, '');
	// Celular colombiano de 10 dígitos (empieza por 3): se le antepone el 57.
	if (/^3\d{9}$/.test(digits)) return `${COLOMBIA_PREFIX}${digits}`;
	if (/^573\d{9}$/.test(digits)) return digits;
	throw new Error(`Número de WhatsApp inválido: «${raw}»`);
}

export function whatsappHref(raw_number: string, message?: string): string {
	const number = normalizeWhatsappNumber(raw_number);
	const text = message?.trim();
	return text ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : `https://wa.me/${number}`;
}
