<script lang="ts">
	import { tilt } from '$lib/actions/tilt';
	import Icon from '$lib/components/Icon.svelte';
	import RollingNumber from './RollingNumber.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { STATS, TESTIMONIALS } from '$lib/data/site';

	// Las cifras arrancan en cero y ruedan a su valor al entrar en pantalla.
	let counted = $state(false);
	let band: HTMLElement | undefined = $state();

	$effect(() => {
		if (!band) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			counted = true;
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					counted = true;
					observer.disconnect();
				}
			},
			{ threshold: 0.4 }
		);
		observer.observe(band);
		return () => observer.disconnect();
	});

	const zero = (value: number) => '0'.repeat(String(value).length);
</script>

<section id="testimonios" class="relative scroll-mt-20 py-16 sm:py-20">
	<div class="mx-auto max-w-7xl px-4 sm:px-6">
		<div
			bind:this={band}
			class="border-hair/[0.09] bg-hair/[0.08] grid grid-cols-2 gap-px overflow-hidden rounded-[26px] border lg:grid-cols-4"
		>
			{#each STATS as stat (stat.label)}
				<div class="bg-surface px-6 py-8 sm:px-8 sm:py-10">
					<p class="denomination text-fg flex items-baseline text-5xl font-extrabold sm:text-6xl">
						{stat.prefix ?? ''}<RollingNumber
							value={counted ? String(stat.value) : zero(stat.value)}
						/><span class="text-brand ml-0.5">{stat.suffix ?? ''}</span>
					</p>
					<p class="text-fg-muted mt-3 text-sm">{stat.label}</p>
				</div>
			{/each}
		</div>

		<div class="mt-20 grid gap-6 md:grid-cols-3">
			{#each TESTIMONIALS as item, i (item.name)}
				<figure
					class="reveal tilt-spot border-hair/[0.09] bg-surface relative flex flex-col rounded-[24px] border p-7 shadow-[var(--shadow-sheet)]"
					use:reveal={{ delay: i * 100 }}
					use:tilt={{ max: 4, scale: 1.015 }}
				>
					<Icon name="quote" size={24} class="text-brand/40" />
					<blockquote class="text-fg mt-4 flex-1 text-[15.5px] leading-relaxed">
						{item.quote}
					</blockquote>
					<!-- Endoso: firma sobre la línea, como al respaldo de un cheque -->
					<figcaption class="mt-7">
						<div class="border-hair/[0.18] border-t pt-3">
							<p class="text-fg text-sm font-semibold">{item.name}</p>
							<p class="text-fg-faint text-xs">{item.role}</p>
						</div>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
