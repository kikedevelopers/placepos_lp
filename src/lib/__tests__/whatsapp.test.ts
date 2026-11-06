import { describe, expect, it } from 'vitest';
import { SITE } from '$lib/data/site';
import { normalizeWhatsappNumber, whatsappHref } from '$lib/utils/whatsapp';

describe('normalizeWhatsappNumber', () => {
	it('antepone el 57 a un celular colombiano de 10 dígitos', () => {
		expect(normalizeWhatsappNumber('3117323107')).toBe('573117323107');
	});

	it('acepta el número ya con indicativo y limpia espacios, signos y guiones', () => {
		expect(normalizeWhatsappNumber('+57 311 732 3107')).toBe('573117323107');
		expect(normalizeWhatsappNumber('(311) 732-3107')).toBe('573117323107');
	});

	it.each(['', '12345', '6017323107', '31173231070', '58 3117323107', 'abc'])(
		'rechaza «%s» (no es un celular colombiano)',
		(raw) => {
			expect(() => normalizeWhatsappNumber(raw)).toThrow(/inválido/);
		}
	);
});

describe('whatsappHref', () => {
	it('arma el enlace wa.me sin mensaje', () => {
		expect(whatsappHref('3117323107')).toBe('https://wa.me/573117323107');
	});

	it('codifica el mensaje prellenado', () => {
		expect(whatsappHref('3117323107', 'Hola, ¿qué tal? & más')).toBe(
			'https://wa.me/573117323107?text=Hola%2C%20%C2%BFqu%C3%A9%20tal%3F%20%26%20m%C3%A1s'
		);
	});

	it('ignora un mensaje vacío o solo espacios', () => {
		expect(whatsappHref('3117323107', '   ')).toBe('https://wa.me/573117323107');
	});

	it('el contacto del sitio genera un enlace válido', () => {
		const href = whatsappHref(SITE.whatsapp.number, SITE.whatsapp.message);
		expect(href.startsWith('https://wa.me/573117323107?text=')).toBe(true);
		expect(decodeURIComponent(href.split('text=')[1])).toBe(SITE.whatsapp.message);
	});
});
