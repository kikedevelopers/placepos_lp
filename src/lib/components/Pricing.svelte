<script lang="ts">
	import { tilt } from '$lib/actions/tilt';
	import Particles from './landing/Particles.svelte';
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';
	import RollingNumber from './landing/RollingNumber.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { SITE } from '$lib/data/site';
	import { PRICING, type PlanId } from '$lib/data/pricing';
	import { buildPlans, buildTiers, quoteHref, savingsPercent } from '$lib/utils/pricing';

	const plans = buildPlans();
	const tiers = buildTiers();

	let period = $state<PlanId>('annual');
	const plan = $derived(plans.find((p) => p.id === period) ?? plans[0]);
</script>

<section id="precios" class="relative scroll-mt-20 pt-24 pb-12 sm:pt-28 sm:pb-16">
	<div class="mx-auto max-w-7xl px-4 sm:px-6">
		<div class="mx-auto max-w-2xl text-center">
			<h2 class="reveal denomination text-fg text-4xl font-extrabold sm:text-[3.2rem]" use:reveal>
				Un plan para cada etapa de tu negocio.
			</h2>
			<p class="reveal text-fg-muted mt-5 text-[16.5px]" use:reveal={{ delay: 80 }}>
				Empieza con {PRICING.trial_days} días de prueba sin tarjeta. La facturación electrónica y el agente
				los activa nuestro equipo contigo.
			</p>
		</div>

		<div
			class="reveal border-hair/[0.1] bg-surface mx-auto mt-10 flex w-fit items-center gap-1 rounded-full border p-1"
			role="radiogroup"
			aria-label="Forma de pago del plan Esencial"
			use:reveal={{ delay: 120 }}
		>
			{#each plans as option (option.id)}
				<button
					type="button"
					role="radio"
					aria-checked={period === option.id}
					class="flex items-center gap-2 rounded-full px-4 py-2 text-[13.5px] font-semibold transition-[background-color,color] duration-200 ease-[var(--ease-out)] {period ===
					option.id
						? 'bg-fg text-ink'
						: 'text-fg-muted hover:text-fg'}"
					onclick={() => (period = option.id)}
				>
					{option.name}
					{#if option.id === 'annual'}
						<span class="bg-dian/15 text-dian rounded-full px-1.5 py-0.5 text-[10.5px] font-bold"
							>−{savingsPercent()}%</span
						>
					{/if}
				</button>
			{/each}
		</div>

		<div class="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
			{#each tiers as tier, i (tier.id)}
				<article
					class="reveal tilt-spot relative flex flex-col overflow-hidden rounded-[28px] border p-7 sm:p-8 {tier.highlighted
						? 'bg-note note-glow text-note-fg border-transparent shadow-[var(--shadow-float)]'
						: 'bg-surface border-hair/[0.1] shadow-[var(--shadow-sheet)]'}"
					use:reveal={{ delay: i * 110 }}
					use:tilt={{ max: 3, scale: 1.01 }}
				>
					{#if tier.highlighted}<Particles tone="light" density={1.2} />{/if}
					<div class="relative flex items-center justify-between gap-3">
						<h3 class="denomination text-2xl font-bold">{tier.name}</h3>
						{#if tier.badge}
							<span class="bg-note-fg text-note rounded-full px-2.5 py-1 text-[11px] font-bold"
								>{tier.badge}</span
							>
						{/if}
					</div>
					<p class="relative mt-2 text-sm {tier.highlighted ? 'text-note-muted' : 'text-fg-muted'}">
						{tier.kicker}
					</p>

					<div class="relative mt-7 min-h-[92px]">
						{#if tier.priced}
							<div class="flex items-end gap-2">
								<RollingNumber
									value={plan.price}
									class="denomination text-fg text-5xl font-extrabold"
								/>
								<span class="text-fg-muted pb-1.5 text-sm">{plan.period}</span>
							</div>
							<p class="text-fg-faint mt-2 text-[13px]">
								{#if plan.strikethrough}<s class="mr-1.5">{plan.strikethrough}</s
									>{/if}{plan.billing_note}
							</p>
						{:else}
							<p class="denomination text-4xl font-extrabold">Cotizar</p>
							<p class="mt-2 text-[13px] {tier.highlighted ? 'text-note-muted' : 'text-fg-faint'}">
								Según tu negocio y tus sucursales.
							</p>
						{/if}
					</div>

					<ul class="relative mt-7 flex-1 space-y-3 text-[14.5px]">
						{#if tier.inherits}
							<li class="flex items-center gap-2.5 font-semibold">
								<Icon
									name="layers"
									size={16}
									class={tier.highlighted ? 'text-note-fg' : 'text-brand'}
								/>
								{tier.inherits}
							</li>
						{/if}
						{#each tier.includes as item (item)}
							<li class="flex gap-2.5">
								<Icon
									name="check"
									size={16}
									stroke={2.4}
									class="mt-0.5 shrink-0 {tier.highlighted ? 'text-dian' : 'text-dian'}"
								/>
								<span class={tier.highlighted ? 'text-note-fg' : 'text-fg'}>{item}</span>
							</li>
						{/each}
					</ul>

					{#if tier.priced}
						<a
							href="{base}/registro"
							class="sheen bg-fg text-ink relative mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
						>
							{tier.cta}
							<Icon name="arrow" size={16} stroke={2} />
						</a>
					{:else}
						<a
							href={quoteHref(SITE.email, tier.id)}
							class="relative mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97] {tier.highlighted
								? 'bg-note-fg text-note'
								: 'text-fg border-hair/[0.16] hover:bg-hair/[0.04] border'}"
						>
							{tier.cta}
							<Icon name="mail" size={16} />
						</a>
					{/if}
				</article>
			{/each}
		</div>

		<p class="text-fg-faint mx-auto mt-8 max-w-2xl text-center text-[13px]">
			Precios en pesos colombianos por negocio. Cada sucursal adicional se cotiza aparte. Usuarios y
			productos sin límite en todos los planes.
		</p>
	</div>
</section>
