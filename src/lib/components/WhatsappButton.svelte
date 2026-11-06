<script lang="ts">
	/**
	 * Botón flotante para escribir directo por WhatsApp. Aparece con una entrada
	 * suave tras la pantalla de carga y muestra su etiqueta al pasar el cursor
	 * (en pantallas grandes); en móvil queda solo el círculo, que no tapa nada.
	 */
	import { SITE } from '$lib/data/site';
	import { whatsappHref } from '$lib/utils/whatsapp';

	// En la landing espera a que salga la pantalla de carga.
	let { enter_delay_ms = 300 }: { enter_delay_ms?: number } = $props();

	const href = whatsappHref(SITE.whatsapp.number, SITE.whatsapp.message);
</script>

<a
	{href}
	target="_blank"
	rel="noopener noreferrer"
	class="wa group fixed right-4 bottom-4 z-40 flex h-14 items-center gap-0 rounded-full bg-[#25D366] pr-0 pl-0 text-white shadow-[0_18px_40px_-14px_rgba(18,140,74,0.75)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] hover:shadow-[0_22px_48px_-14px_rgba(18,140,74,0.9)] active:scale-[0.95] sm:right-6 sm:bottom-6"
	aria-label="Escríbenos por WhatsApp"
	data-testid="whatsapp-button"
	style="--wa-delay:{enter_delay_ms}ms"
>
	<span class="relative inline-flex h-14 w-14 shrink-0 items-center justify-center">
		<span class="wa-pulse absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true"></span>
		<svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true" class="relative">
			<path
				d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-1.98 0-3.92-.53-5.61-1.54l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.77 10.77 0 0 1 5.2 16c0-5.97 4.86-10.83 10.84-10.83 5.97 0 10.8 4.86 10.8 10.83 0 5.98-4.83 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.41-.03-.57-.08-.17-.73-1.76-1-2.41-.27-.63-.54-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.77.27-1.42.19-1.56-.08-.13-.3-.21-.62-.38Z"
			/>
		</svg>
	</span>
	<span
		class="hidden max-w-0 overflow-hidden text-[14.5px] font-semibold whitespace-nowrap opacity-0 transition-[max-width,opacity,padding] duration-300 ease-[var(--ease-out)] group-hover:max-w-[180px] group-hover:pr-5 group-hover:opacity-100 group-focus-visible:max-w-[180px] group-focus-visible:pr-5 group-focus-visible:opacity-100 sm:inline"
	>
		¿Hablamos?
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
