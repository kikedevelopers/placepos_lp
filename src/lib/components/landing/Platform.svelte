<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { FLOW, PLATFORM_MODULES } from '$lib/data/site';
</script>

<section id="plataforma" class="relative scroll-mt-20 py-24 sm:py-32">
	<div class="mx-auto max-w-7xl px-4 sm:px-6">
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
			<div class="max-w-3xl">
				<h2
					class="reveal denomination text-fg text-4xl font-extrabold sm:text-[3.4rem]"
					use:reveal={{ delay: 60 }}
				>
					Un peso entra, recorre tu negocio y cuadra al centavo.
				</h2>
			</div>
			<p
				class="reveal text-fg-muted max-w-sm text-[15.5px] leading-relaxed"
				use:reveal={{ delay: 120 }}
			>
				Ningún módulo vive solo: cada movimiento deja lo que el siguiente necesita. Por eso los
				números del final cuadran solos.
			</p>
		</div>

		<!-- El recorrido: cinco estaciones unidas por una línea que se "imprime" -->
		<div class="relative mt-16">
			<svg
				class="draw reveal text-brand/40 pointer-events-none absolute top-[27px] left-0 hidden h-3 w-full lg:block"
				viewBox="0 0 1000 12"
				preserveAspectRatio="none"
				fill="none"
				aria-hidden="true"
				use:reveal={{ threshold: 0.3 }}
			>
				<path
					d="M20 6 H980"
					pathLength="1"
					stroke="currentColor"
					stroke-width="1.4"
					stroke-dasharray="1"
					vector-effect="non-scaling-stroke"
				/>
			</svg>
			<ol class="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
				{#each FLOW as station, i (station.title)}
					<li class="reveal" use:reveal={{ delay: i * 120 }}>
						<span
							class="bg-surface text-brand border-hair/[0.1] relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-[var(--shadow-sheet)]"
						>
							<Icon name={station.icon} size={22} />
						</span>
						<p class="serial text-fg-faint mt-5 text-[11px]">0{i + 1}</p>
						<h3 class="text-fg mt-1 text-lg font-bold">{station.title}</h3>
						<p class="text-fg-muted mt-1.5 text-sm leading-relaxed">{station.desc}</p>
					</li>
				{/each}
			</ol>
		</div>

		<!-- Extracto: el resto de la plataforma, línea por línea -->
		<div
			class="border-hair/[0.09] bg-surface mt-24 rounded-[28px] border shadow-[var(--shadow-sheet)]"
		>
			<div
				class="border-hair/[0.08] flex flex-wrap items-baseline justify-between gap-3 border-b px-6 py-5 sm:px-8"
			>
				<h3 class="text-fg text-xl font-bold">Todo lo que incluye</h3>
				<p class="serial text-fg-faint text-[11px]">
					{PLATFORM_MODULES.length} MÓDULOS · UNA SOLA CUENTA
				</p>
			</div>
			<ul class="grid md:grid-cols-2">
				{#each PLATFORM_MODULES as module, i (module.title)}
					<li
						class="reveal group border-hair/[0.07] hover:bg-hair/[0.025] flex gap-4 px-6 py-5 transition-colors duration-200 sm:px-8 {i <
						PLATFORM_MODULES.length - (PLATFORM_MODULES.length % 2 === 0 ? 2 : 1)
							? 'border-b'
							: 'border-b last:border-b-0 md:border-b-0'} {i % 2 === 0 ? 'md:border-r' : ''}"
						use:reveal={{ delay: (i % 2) * 60 }}
					>
						<span class="serial text-fg-faint w-6 shrink-0 pt-0.5 text-[11px]"
							>{String(i + 1).padStart(2, '0')}</span
						>
						<span class="text-brand mt-0.5 shrink-0"><Icon name={module.icon} size={20} /></span>
						<div class="min-w-0">
							<h4 class="text-fg text-[15px] font-semibold">{module.title}</h4>
							<p class="text-fg-muted mt-1 text-sm leading-relaxed">{module.desc}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
