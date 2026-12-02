<script lang="ts">
	/**
	 * Botón flotante para escribir directo por WhatsApp. Aparece con una entrada
	 * suave tras la pantalla de carga y muestra su etiqueta al pasar el cursor
	 * (en pantallas grandes); en móvil queda solo el círculo, que no tapa nada.
	 *
	 * Por defecto abre el WhatsApp de PlacePos; el catálogo público le pasa el
	 * enlace del negocio (`href`) y su propia etiqueta.
	 */
	import { SITE } from '$lib/data/site';
	import { whatsappHref } from '$lib/utils/whatsapp';
	import WhatsappIcon from './WhatsappIcon.svelte';

	// En la landing espera a que salga la pantalla de carga.
	let {
		enter_delay_ms = 300,
		href = whatsappHref(SITE.whatsapp.number, SITE.whatsapp.message),
		label = '¿Hablamos?',
		aria_label = 'Escríbenos por WhatsApp'
	}: { enter_delay_ms?: number; href?: string; label?: string; aria_label?: string } = $props();
</script>

<a
	{href}
	target="_blank"
	rel="noopener noreferrer"
	class="wa group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-0 rounded-full bg-[#25D366] pr-0 pl-0 text-white shadow-[0_18px_40px_-14px_rgba(18,140,74,0.75)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:shadow-[0_22px_48px_-14px_rgba(18,140,74,0.9)] active:scale-[0.95] sm:right-6 sm:bottom-6"
	aria-label={aria_label}
	data-testid="whatsapp-button"
	style="--wa-delay:{enter_delay_ms}ms"
>
	<span class="relative inline-flex h-14 w-14 shrink-0 items-center justify-center">
		<span class="wa-pulse absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true"></span>
		<WhatsappIcon size={28} class="relative" />
	</span>
	<span
		class="hidden max-w-0 overflow-hidden text-[14.5px] font-semibold whitespace-nowrap opacity-0 transition-[max-width,opacity,padding] duration-300 ease-[var(--ease-out)] group-hover:max-w-[180px] group-hover:pr-5 group-hover:opacity-100 group-focus-visible:max-w-[180px] group-focus-visible:pr-5 group-focus-visible:opacity-100 sm:inline"
	>
		{label}
	</span>
</a>

<style>
	.wa {
		animation: wa-in 0.6s cubic-bezier(0.23, 1, 0.32, 1) var(--wa-delay) both;
	}
	.wa-pulse {
		animation: wa-pulse 2.8s cubic-bezier(0.23, 1, 0.32, 1) calc(var(--wa-delay) + 800ms) 3;
		opacity: 0;
	}
	@keyframes wa-in {
		from {
			opacity: 0;
			transform: translateY(16px) scale(0.85);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	@keyframes wa-pulse {
		0% {
			opacity: 0.5;
			transform: scale(1);
		}
		100% {
			opacity: 0;
			transform: scale(1.6);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.wa,
		.wa-pulse {
			animation: none;
		}
	}
</style>
