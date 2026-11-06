/**
 * Tema del sitio. Claro por defecto (decisión de producto): el oscuro solo
 * aplica si el visitante lo eligió y quedó guardado. Lógica pura: la lectura de
 * `localStorage` y el DOM viven en `stores/theme.svelte.ts`.
 */
export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'pp-theme';

/** Color de la barra del navegador (meta theme-color) por tema = color del papel. */
export const THEME_COLOR: Record<Theme, string> = {
	light: '#f4f5fa',
	dark: '#070816'
};

/** Lo guardado → tema efectivo. Cualquier valor desconocido o ausente es claro. */
export const resolve_theme = (stored: string | null | undefined): Theme =>
	stored === 'dark' ? 'dark' : 'light';

export const next_theme = (current: Theme): Theme => (current === 'dark' ? 'light' : 'dark');
