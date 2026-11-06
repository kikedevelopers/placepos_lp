<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { INDUSTRIES } from '$lib/data/site';

	const ICONS: Record<string, string> = {
		tiendas: 'cart',
		distribuidoras: 'truck',
		restaurantes: 'utensils'
	};

	let active = $state<string>(INDUSTRIES[0].id);
	const current = $derived(INDUSTRIES.find((item) => item.id === active) ?? INDUSTRIES[0]);

	function on_key(event: KeyboardEvent, index: number): void {
		// Flechas entre pestañas (patrón WAI-ARIA de tabs).
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		const delta = event.key === 'ArrowRight' ? 1 : -1;
		const next = INDUSTRIES[(index + delta + INDUSTRIES.length) % INDUSTRIES.length];
		active = next.id;
		document.getElementById(`tab-${next.id}`)?.focus();
	}
</script>

<section id="negocios" class="relative scroll-mt-20 py-20 sm:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6">
		<div class="mx-auto max-w-2xl text-center">
			<h2 class="reveal denomination text-fg text-3xl font-extrabold sm:text-5xl" use:reveal>
				Hecho para cómo vendes tú.
			</h2>
			<p class="reveal text-fg-muted mt-4 text-[16px]" use:reveal={{ delay: 80 }}>
				El mismo sistema, ajustado al ritmo de tu mostrador.
			</p>
		</div>

		<div
			class="reveal border-hair/[0.1] bg-surface mx-auto mt-10 flex max-w-xl gap-1 rounded-full border p-1"
			role="tablist"
			aria-label="Tipo de negocio"
			use:reveal={{ delay: 120 }}
		>
			{#each INDUSTRIES as item, i (item.id)}
				<button
					id="tab-{item.id}"
					type="button"
					role="tab"
					aria-selected={active === item.id}
					aria-controls="panel-negocio"
					tabindex={active === item.id ? 0 : -1}
					class="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full px-2 py-2 text-[12.5px] font-semibold transition-[background-color,color] duration-200 ease-[var(--ease-out)] sm:gap-2 sm:px-3 sm:text-[13px] {active ===
					item.id
						? 'bg-fg text-ink'
						: 'text-fg-muted hover:text-fg'}"
					onclick={() => (active = item.id)}
					onkeydown={(e) => on_key(e, i)}
				>
					<Icon name={ICONS[item.id]} size={16} />
					<span class="hidden sm:inline">{item.title}</span>
					<span class="sm:hidden">{item.title.split(' ')[0]}</span>
				</button>
			{/each}
		</div>

		<!-- Panel del tipo de negocio -->
		<div
			id="panel-negocio"
			role="tabpanel"
			aria-labelledby="tab-{current.id}"
			class="reveal border-hair/[0.1] bg-surface relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-[26px] border shadow-[var(--shadow-sheet)]"
			use:reveal={{ delay: 160 }}
		>
			{#key current.id}
				<div
					class="grid [animation:doc-in_0.45s_var(--ease-out)_both] gap-8 p-7 sm:p-10 md:grid-cols-[1.2fr_1fr]"
				>
					<div>
						<h3 class="denomination text-fg text-2xl font-bold sm:text-3xl">{current.title}</h3>
						<p class="text-fg-muted mt-4 text-[15.5px] leading-relaxed">{current.desc}</p>
					</div>
					<ul class="space-y-3 self-center">
						{#each current.points as point (point)}
							<li
								class="border-hair/[0.12] flex items-center gap-3 border-b border-dashed pb-3 last:border-b-0"
							>
								<span
									class="text-dian bg-dian/10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
								>
									<Icon name="check" size={13} stroke={2.6} />
								</span>
								<span class="text-fg text-[14.5px] font-medium">{point}</span>
							</li>
						{/each}
					</ul>
				</div>
			{/key}
		</div>
	</div>
</section>
