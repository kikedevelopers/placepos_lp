<script lang="ts">
	import { parallax } from '$lib/actions/parallax';
	import Icon from '$lib/components/Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { AGENT_CHAT, AGENT_POINTS } from '$lib/data/site';

	type Channel = 'whatsapp' | 'telegram';
	const CHANNELS: Record<Channel, { label: string; tint: string }> = {
		whatsapp: { label: 'WhatsApp', tint: 'bg-[#0b7f5e]' },
		telegram: { label: 'Telegram', tint: 'bg-[#2a8bd0]' }
	};

	let channel = $state<Channel>('whatsapp');
	let shown = $state(0);
	let visible = $state(false);
	let reduced = $state(false);
	let section: HTMLElement | undefined = $state();

	const order_ready = $derived(shown >= AGENT_CHAT.length);

	$effect(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) shown = AGENT_CHAT.length;
		const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
			threshold: 0.3
		});
		if (section) observer.observe(section);
		return () => observer.disconnect();
	});

	// Reproduce la conversación mensaje a mensaje; al terminar espera y vuelve a
	// empezar. Cambiar de canal reinicia la charla.
	$effect(() => {
		void channel;
		if (reduced || !visible) return;
		const timer = window.setTimeout(
			() => {
				shown = shown >= AGENT_CHAT.length ? 0 : shown + 1;
			},
			shown >= AGENT_CHAT.length ? 4200 : shown === 0 ? 500 : 1150
		);
		return () => clearTimeout(timer);
	});

	function pick(next: Channel): void {
		channel = next;
		shown = reduced ? AGENT_CHAT.length : 0;
	}
</script>

<section
	id="agente"
	bind:this={section}
	class="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
>
	<div class="relative mx-auto max-w-7xl px-4 sm:px-6">
		<div class="max-w-3xl">
			<h2
				class="reveal denomination text-fg text-4xl font-extrabold sm:text-[3.4rem]"
				use:reveal={{ delay: 60 }}
			>
				Un vendedor que atiende tus chats a toda hora.
			</h2>
			<p
				class="reveal text-fg-muted mt-6 max-w-2xl text-[17px] leading-relaxed"
				use:reveal={{ delay: 120 }}
			>
				Tus clientes escriben por WhatsApp o Telegram y el agente les responde con tu inventario y
				tus precios reales, arma el pedido completo y te lo pasa en vivo para que lo cobres. Tú
				decides; él no se cansa.
			</p>
		</div>

		<div
			class="mt-14 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10"
		>
			<!-- Teléfono del cliente -->
			<div use:parallax={{ speed: 0.16 }}>
				<div class="reveal mx-auto w-full max-w-[380px]" use:reveal={{ delay: 80 }}>
					<div
						class="border-hair/[0.1] bg-surface mb-4 flex gap-1 rounded-full border p-1"
						role="tablist"
						aria-label="Canal"
					>
						{#each Object.entries(CHANNELS) as [key, item] (key)}
							<button
								type="button"
								role="tab"
								aria-selected={channel === key}
								class="flex-1 rounded-full px-3 py-1.5 text-[13px] font-semibold transition-[background-color,color] duration-200 ease-[var(--ease-out)] {channel ===
								key
									? 'bg-fg text-ink'
									: 'text-fg-muted hover:text-fg'}"
								onclick={() => pick(key as Channel)}
							>
								{item.label}
							</button>
						{/each}
					</div>

					<div
						class="border-hair/[0.12] bg-surface rounded-[38px] border p-2.5 shadow-[var(--shadow-float)]"
					>
						<div class="bg-ink-soft overflow-hidden rounded-[30px]">
							<div
								class="{CHANNELS[channel]
									.tint} flex items-center gap-3 px-4 pt-5 pb-3 text-white transition-colors duration-300"
							>
								<span
									class="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-sm font-bold"
									>P</span
								>
								<div>
									<p class="text-sm font-semibold">Despensa Aurora</p>
									<p class="text-[11px] text-white/80">Agente de ventas · en línea</p>
								</div>
							</div>
							<div class="flex h-[400px] flex-col justify-end gap-2 px-3 pb-4" aria-live="polite">
								{#each AGENT_CHAT.slice(0, shown) as message, i (channel + i)}
									<p
										class="max-w-[85%] [animation:bubble-in_0.42s_var(--ease-out)_both] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow-sm {message.from ===
										'client'
											? 'bg-surface text-fg self-end rounded-br-md'
											: 'bg-brand/[0.12] text-fg self-start rounded-bl-md'}"
									>
										{message.text}
									</p>
								{/each}
							</div>
						</div>
					</div>
					<p class="text-fg-faint mt-3 text-center text-[11.5px]">Conversación de ejemplo.</p>
				</div>
			</div>

			<!-- Lo que ve el dueño + qué hace el agente -->
			<div class="flex flex-col gap-6">
				<div
					class="reveal border-hair/[0.1] bg-surface rounded-[24px] border p-5 shadow-[var(--shadow-sheet)] sm:p-6"
					use:reveal={{ delay: 140 }}
				>
					<div class="flex items-center justify-between">
						<div>
							<p class="text-fg text-[15px] font-bold">Informes → Agente</p>
							<p class="text-fg-faint text-xs">Pedidos en tiempo real</p>
						</div>
						<span
							class="border-hair/[0.1] relative inline-flex h-9 w-9 items-center justify-center rounded-full border"
						>
							<Icon name="bell" size={17} class="text-fg" />
							<span
								class="bg-brand absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white transition-[opacity,transform] duration-300 ease-[var(--ease-out)] {order_ready
									? 'scale-100 opacity-100'
									: 'scale-50 opacity-0'}">1</span
							>
						</span>
					</div>

					<div class="relative mt-5 space-y-2.5">
						<!-- Mientras el agente atiende: el panel espera, no queda vacío. -->
						<div
							class="border-hair/[0.14] absolute inset-x-0 top-0 flex items-center gap-3 rounded-2xl border border-dashed px-4 py-5 transition-opacity duration-300 {order_ready
								? 'pointer-events-none opacity-0'
								: 'opacity-100'}"
							aria-hidden={order_ready}
						>
							<span class="relative flex h-2.5 w-2.5">
								<span
									class="bg-brand/60 absolute inline-flex h-full w-full animate-ping rounded-full"
								></span>
								<span class="bg-brand relative inline-flex h-2.5 w-2.5 rounded-full"></span>
							</span>
							<p class="text-fg-muted text-[13.5px]">El agente está atendiendo un chat…</p>
						</div>
						<div
							class="border-brand/30 bg-brand/[0.05] rounded-2xl border p-4 transition-[opacity,transform] duration-500 ease-[var(--ease-out)] {order_ready
								? 'translate-y-0 opacity-100'
								: 'translate-y-2 opacity-0'}"
						>
							<div class="flex items-start justify-between gap-3">
								<div>
									<p class="text-fg text-sm font-semibold">
										Nuevo pedido · {CHANNELS[channel].label}
									</p>
									<p class="text-fg-muted mt-0.5 text-[12.5px]">
										3 × Esencia de vainilla · 1 × Canela en polvo
									</p>
									<p class="text-fg-faint mt-0.5 text-[12px]">Envío · pago contra entrega</p>
								</div>
								<p class="denomination tabular text-fg text-xl font-bold">$31.500</p>
							</div>
							<div class="mt-4 flex gap-2">
								<span
									class="bg-brand inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-semibold text-white"
								>
									Llevar al POS <Icon name="arrow" size={14} stroke={2} />
								</span>
								<span
									class="text-fg-muted border-hair/[0.12] inline-flex h-8 items-center rounded-full border px-3.5 text-[12.5px] font-medium"
								>
									Descartar
								</span>
							</div>
						</div>
						<div
							class="border-hair/[0.07] flex items-center justify-between rounded-2xl border px-4 py-3 opacity-60"
						>
							<p class="text-fg text-[13px]">Pedido anterior · tomado</p>
							<p class="tabular text-fg-muted text-[13px]">$48.000</p>
						</div>
					</div>
				</div>

				<ul class="grid gap-x-8 gap-y-6 sm:grid-cols-2">
					{#each AGENT_POINTS as point, i (point.title)}
						<li class="reveal flex gap-3.5" use:reveal={{ delay: (i % 2) * 70 }}>
							<span
								class="text-brand bg-brand/[0.08] mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
							>
								<Icon name={point.icon} size={18} />
							</span>
							<div>
								<h3 class="text-fg text-[15px] font-bold">{point.title}</h3>
								<p class="text-fg-muted mt-1 text-sm leading-relaxed">{point.desc}</p>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</section>
