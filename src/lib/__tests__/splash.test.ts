import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SPLASH_TIMING, SPLASH_TIMING_REDUCED, splashTiming, waitForSplash } from '$lib/utils/splash';

const timing = { min_ms: 1000, max_ms: 3000 };

function track(promise: Promise<void>) {
	const state = { done: false };
	promise.then(() => {
		state.done = true;
	});
	return state;
}

describe('splashTiming', () => {
	it('usa los tiempos completos sin «reducir movimiento»', () => {
		expect(splashTiming(false)).toBe(SPLASH_TIMING);
	});

	it('acorta todo con «reducir movimiento»', () => {
		const reduced = splashTiming(true);
		expect(reduced).toBe(SPLASH_TIMING_REDUCED);
		expect(reduced.min_ms).toBeLessThan(SPLASH_TIMING.min_ms);
		expect(reduced.exit_ms).toBeLessThan(SPLASH_TIMING.exit_ms);
	});

	it('el tope siempre es mayor que el mínimo', () => {
		for (const t of [SPLASH_TIMING, SPLASH_TIMING_REDUCED]) {
			expect(t.max_ms).toBeGreaterThan(t.min_ms);
		}
	});
});

describe('waitForSplash', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});
	afterEach(() => {
		vi.useRealTimers();
	});

	it('espera el mínimo aunque la página ya esté lista', async () => {
		const state = track(waitForSplash(Promise.resolve(), timing));
		await vi.advanceTimersByTimeAsync(999);
		expect(state.done).toBe(false);
		await vi.advanceTimersByTimeAsync(1);
		expect(state.done).toBe(true);
	});

	it('espera a que la página esté lista si tarda más que el mínimo', async () => {
		let finish!: () => void;
		const ready = new Promise<void>((resolve) => (finish = resolve));
		const state = track(waitForSplash(ready, timing));
		await vi.advanceTimersByTimeAsync(1500);
		expect(state.done).toBe(false);
		finish();
		await vi.advanceTimersByTimeAsync(0);
		expect(state.done).toBe(true);
	});

	it('no pasa del tope si la página nunca termina de cargar', async () => {
		const state = track(waitForSplash(new Promise(() => {}), timing));
		await vi.advanceTimersByTimeAsync(2999);
		expect(state.done).toBe(false);
		await vi.advanceTimersByTimeAsync(1);
		expect(state.done).toBe(true);
	});

	it('un fallo al cargar (p. ej. fuentes) no deja la pantalla pegada', async () => {
		const promise = waitForSplash(Promise.reject(new Error('fuentes')), timing);
		const state = track(promise);
		await vi.advanceTimersByTimeAsync(1000);
		expect(state.done).toBe(true);
		await expect(promise).resolves.toBeUndefined();
	});

	it('normaliza tiempos inválidos: negativos a 0 y tope nunca menor al mínimo', async () => {
		const state = track(waitForSplash(Promise.resolve(), { min_ms: -50, max_ms: -10 }));
		await vi.advanceTimersByTimeAsync(0);
		expect(state.done).toBe(true);

		const late = track(waitForSplash(new Promise(() => {}), { min_ms: 800, max_ms: 100 }));
		await vi.advanceTimersByTimeAsync(799);
		expect(late.done).toBe(false);
		await vi.advanceTimersByTimeAsync(1);
		expect(late.done).toBe(true);
	});
});
