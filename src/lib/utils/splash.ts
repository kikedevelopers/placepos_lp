/**
 * Tiempos y espera de la pantalla de carga (splash) de la landing.
 *
 * La pantalla se queda lo justo para que la marca se lea completa (`min_ms`) y
 * hasta que la página esté lista (fuentes + `load`), pero nunca más de
 * `max_ms`: una red lenta no puede secuestrar la visita. Con «reducir
 * movimiento» todo es más corto y sin desenfoques animados.
 */
export interface SplashTiming {
	min_ms: number;
	max_ms: number;
	exit_ms: number;
}

export const SPLASH_TIMING: SplashTiming = { min_ms: 1500, max_ms: 3200, exit_ms: 750 };
export const SPLASH_TIMING_REDUCED: SplashTiming = { min_ms: 450, max_ms: 1500, exit_ms: 200 };

export function splashTiming(reduced_motion: boolean): SplashTiming {
	return reduced_motion ? SPLASH_TIMING_REDUCED : SPLASH_TIMING;
}

/**
 * Resuelve cuando pasó `min_ms` Y `ready` terminó (bien o mal), o cuando se
 * cumple `max_ms`, lo que ocurra primero. Nunca rechaza.
 */
export function waitForSplash(ready: Promise<unknown>, timing: Pick<SplashTiming, 'min_ms' | 'max_ms'>): Promise<void> {
	const min_ms = Math.max(0, timing.min_ms);
	const max_ms = Math.max(min_ms, timing.max_ms);
	const min_elapsed = new Promise<void>((resolve) => setTimeout(resolve, min_ms));
	const settled = ready.then(
		() => undefined,
		() => undefined
	);
	const both = Promise.all([min_elapsed, settled]).then(() => undefined);
	const cap = new Promise<void>((resolve) => setTimeout(resolve, max_ms));
	return Promise.race([both, cap]);
}
