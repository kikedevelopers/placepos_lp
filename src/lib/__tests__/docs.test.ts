import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DOC_GROUPS, DOC_MODULES } from '$lib/data/docs';

// La documentación es DATOS: estos tests evitan índices rotos, enlaces
// cruzados a módulos que no existen e íconos que no se pintan.
const icon_source = readFileSync(
	fileURLToPath(new URL('../components/Icon.svelte', import.meta.url)),
	'utf8'
);

describe('documentación', () => {
	const ids = DOC_MODULES.map((m) => m.id);

	it('los ids son únicos (son anclas de la URL)', () => {
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('cada módulo está en exactamente un grupo del índice', () => {
		const grouped = DOC_GROUPS.flatMap((g) => g.moduleIds);
		expect(new Set(grouped).size).toBe(grouped.length);
		expect([...grouped].sort()).toEqual([...ids].sort());
	});

	it('toda relación apunta a un módulo que existe', () => {
		for (const m of DOC_MODULES) {
			for (const r of m.relations ?? []) {
				expect(ids, `${m.id} → ${r.to}`).toContain(r.to);
			}
		}
	});

	it('cada módulo usa un ícono del set', () => {
		for (const m of DOC_MODULES) {
			expect(icon_source, `ícono «${m.icon}» de ${m.id}`).toMatch(new RegExp(`\\b${m.icon}:`));
		}
	});

	it('documenta las dos grandes soluciones y lo nuevo de la plataforma', () => {
		for (const id of ['facturacion', 'agente', 'place', 'sucursales', 'restaurante', 'catalogo', 'notificaciones']) {
			expect(ids).toContain(id);
		}
	});

	it('cada módulo tiene resumen y al menos dos capacidades', () => {
		for (const m of DOC_MODULES) {
			expect(m.summary.length, m.id).toBeGreaterThan(60);
			expect(m.capabilities.length, m.id).toBeGreaterThanOrEqual(2);
		}
	});
});
