import { THEME_COLOR, THEME_STORAGE_KEY, next_theme, resolve_theme, type Theme } from '$lib/utils/theme';

/**
 * Estado del tema. El valor inicial lo decide el script previo al pintado de
 * `app.html` (pone `.dark` en <html>); aquí solo se lee ese estado y se cambia.
 */
class ThemeStore {
	current = $state<Theme>('light');

	/** Sincroniza con lo que ya pintó el script de app.html. */
	load(): void {
		if (typeof document === 'undefined') return;
		this.current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
	}

	set(theme: Theme): void {
		if (typeof document === 'undefined') return;
		const root = document.documentElement;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		// Cruce suave solo de color durante el cambio (ver `.theme-switching`).
		if (!reduced) {
			root.classList.add('theme-switching');
			window.setTimeout(() => root.classList.remove('theme-switching'), 320);
		}
		root.classList.toggle('dark', theme === 'dark');
		document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {
			/* almacenamiento bloqueado: el tema vale solo para esta visita */
		}
		this.current = resolve_theme(theme);
	}

	toggle(): void {
		this.set(next_theme(this.current));
	}
}

export const theme = new ThemeStore();
