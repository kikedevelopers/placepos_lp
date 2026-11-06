<script lang="ts">
	import Particles from './landing/Particles.svelte';
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { SITE } from '$lib/data/site';
	import { PRICING } from '$lib/data/pricing';
</script>

<!-- Cierre: el billete final. `#cta` es el destino de los correos de
     activación y recuperación: no renombrar. -->
<section id="cta" class="relative scroll-mt-20 pt-6 pb-24 sm:pb-32">
	<div class="mx-auto max-w-7xl px-3 sm:px-6">
		<div
			class="bg-note note-glow text-note-fg reveal relative overflow-hidden rounded-[32px] px-6 py-16 sm:px-14 sm:py-20"
			use:reveal
		>
			<Particles tone="light" density={1} />
			<div class="relative mx-auto max-w-3xl text-center">
				<h2 class="denomination text-4xl font-extrabold sm:text-6xl">
					Tu negocio, cuadrado desde hoy.
				</h2>
				<p class="text-note-muted mx-auto mt-5 max-w-xl text-[16.5px] leading-relaxed">
					Crea tu cuenta, descarga PlacePos y empieza a vender en minutos. Si no es para ti, no
					pagas nada.
				</p>
				<div class="mt-9 flex flex-wrap items-center justify-center gap-3">
					<a
						href="{base}/registro"
						class="sheen bg-note-fg text-note inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
					>
						{SITE.ctaPrimary}
						<Icon name="arrow" size={16} stroke={2} />
					</a>
				</div>
				<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
					<a
						href={SITE.downloads.windows}
						class="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-white/[0.08] active:scale-[0.97]"
					>
						<Icon name="windows" size={16} /> Descargar para Windows
					</a>
					{#each SITE.upcomingPlatforms as platform (platform)}
						<span
							class="inline-flex h-11 cursor-default items-center gap-2 rounded-full border border-dashed border-white/15 px-5 text-sm font-semibold text-white/55"
						>
							<Icon name="apple" size={16} /> {platform} · próximamente
						</span>
					{/each}
				</div>
				<p class="serial text-note-muted mt-8 text-[10.5px]">
					VÁLIDO POR {PRICING.trial_days} DÍAS · SIN TARJETA
				</p>
			</div>
		</div>
	</div>
</section>
