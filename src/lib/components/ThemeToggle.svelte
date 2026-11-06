<script lang="ts">
	import { theme } from '$lib/stores/theme.svelte';

	let { class: className = '' }: { class?: string } = $props();

	const dark = $derived(theme.current === 'dark');
</script>

<!-- Interruptor sol/luna. El ícono rota y cruza (transform + opacidad); el
     estado lo anuncia `aria-pressed`, no solo el dibujo. -->
<button
	type="button"
	class="text-fg-muted hover:text-fg border-hair/[0.1] bg-surface/70 relative inline-flex h-9 w-9 items-center justify-center rounded-full border transition-[color,background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.94] {className}"
	aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
	aria-pressed={dark}
	onclick={() => theme.toggle()}
>
	<svg
		class="absolute h-[18px] w-[18px] transition-[transform,opacity] duration-300 ease-[var(--ease-out)] {dark
			? 'scale-75 -rotate-90 opacity-0'
			: 'scale-100 rotate-0 opacity-100'}"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		aria-hidden="true"
	>
		<circle cx="12" cy="12" r="4" />
		<path
			d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
		/>
	</svg>
	<svg
		class="absolute h-[17px] w-[17px] transition-[transform,opacity] duration-300 ease-[var(--ease-out)] {dark
			? 'scale-100 rotate-0 opacity-100'
			: 'scale-75 rotate-90 opacity-0'}"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="1.8"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
	</svg>
</button>
