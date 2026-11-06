<script lang="ts">
	import { parallax } from '$lib/actions/parallax';
	import Particles from './Particles.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { FE_POINTS, FE_STEPS } from '$lib/data/site';

	// Documento de la demo: factura, nota crédito o nota débito (datos de ejemplo).
	const DOCS = {
		factura: {
			label: 'Factura',
			title: 'Factura electrónica de venta',
			number: 'FE-1043',
			code: 'CUFE',
			hash: '7f3a9c41e0d2b85a6c19f4e7d3a20b9c58e1',
			total: '$31.500',
			note: 'Desde el ticket VTA-8134'
		},
		credito: {
			label: 'Nota crédito',
			title: 'Nota crédito electrónica',
			number: 'NC-27',
			code: 'CUDE',
			hash: 'b14e0c97d2a3f6158e9c40d7ab21e3c96f05',
			total: '−$6.000',
			note: 'Devolución de 1 canela · ajusta FE-1043'
		},
		debito: {
			label: 'Nota débito',
			title: 'Nota débito electrónica',
			number: 'ND-8',
			code: 'CUDE',
			hash: '2c9b7e15f0a4d8631bc2e97f40d5a18e3b6c',
			total: '+$8.500',
			note: 'Se agregó 1 vainilla · ajusta FE-1043'
		}
	} as const;
	type DocKey = keyof typeof DOCS;

	let doc_key = $state<DocKey>('factura');
	const doc = $derived(DOCS[doc_key]);

	// El recorrido avanza solo una vez, cuando la sección entra en pantalla.
	let step = $state(0);
	let timeline: HTMLElement | undefined = $state();

	$effect(() => {
		if (!timeline) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			step = FE_STEPS.length;
			return;
		}
		let timer = 0;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				const advance = () => {
					step += 1;
					if (step < FE_STEPS.length) timer = window.setTimeout(advance, 650);
				};
				timer = window.setTimeout(advance, 350);
			},
			{ threshold: 0.4 }
		);
		observer.observe(timeline);
		return () => {
			observer.disconnect();
			clearTimeout(timer);
		};
	});
</script>

<section id="facturacion" class="relative scroll-mt-20 py-6 sm:py-10">
	<div class="mx-auto max-w-7xl px-3 sm:px-6">
		<div
			class="bg-note note-glow text-note-fg relative overflow-hidden rounded-[32px] px-6 py-16 sm:px-12 lg:px-16 lg:py-20"
		>
			<Particles tone="light" density={0.7} />
			<span
				class="serial text-note-muted absolute top-7 right-8 hidden text-[10.5px] sm:block"
				aria-hidden="true">DENOMINACIÓN 01 · FE</span
			>

			<div
				class="relative grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16"
			>
				<div>
					<h2
						class="reveal denomination text-4xl font-extrabold sm:text-[3.4rem]"
						use:reveal={{ delay: 60 }}
					>
						Factura ante la DIAN desde el mismo ticket.
					</h2>
					<p
						class="reveal text-note-muted mt-6 max-w-xl text-[17px] leading-relaxed"
						use:reveal={{ delay: 120 }}
					>
						Cobras en el punto de venta y la factura electrónica sale de ahí mismo, revisada antes
						de enviar y validada por la DIAN. Las notas crédito y débito se arman solas cuando
						editas o anulas una venta. Sin otro programa, sin volver a digitar.
					</p>
					<a
						href="#precios"
						class="reveal bg-note-fg text-note mt-8 inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
						use:reveal={{ delay: 180 }}
					>
						Ver plan Facturador
						<Icon name="arrow" size={16} stroke={2} />
					</a>
				</div>

				<!-- Demo: el recorrido de la factura y el documento resultante -->
				<div use:parallax={{ speed: -0.14 }}>
					<div class="reveal" use:reveal={{ delay: 120 }}>
						<div
							class="rounded-[22px] border border-white/[0.12] bg-white/[0.05] p-5 backdrop-blur-sm sm:p-6"
						>
							<ol
								bind:this={timeline}
								class="relative grid grid-cols-4 gap-2"
								aria-label="Recorrido de la factura"
							>
								{#each FE_STEPS as item, i (item.label)}
									<li class="relative">
										<span
											class="block h-1 rounded-full transition-colors duration-500 ease-[var(--ease-out)] {step >
											i
												? 'bg-dian'
												: 'bg-white/15'}"
										></span>
										<span
											class="mt-2.5 flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold transition-[background-color,border-color,transform] duration-300 ease-[var(--ease-out)] {step >
											i
												? 'bg-dian border-dian scale-100 text-white'
												: 'scale-90 border-white/25 text-white/60'}"
										>
											{#if step > i}<Icon name="check" size={13} stroke={3} />{:else}{i + 1}{/if}
										</span>
										<p class="mt-2 text-[12px] leading-tight font-semibold">{item.label}</p>
										<p class="text-note-muted mt-0.5 hidden text-[10.5px] leading-snug sm:block">
											{item.detail}
										</p>
									</li>
								{/each}
							</ol>

							<div
								class="mt-6 flex gap-1 rounded-full bg-black/20 p-1"
								role="tablist"
								aria-label="Tipo de documento"
							>
								{#each Object.entries(DOCS) as [key, item] (key)}
									<button
										type="button"
										role="tab"
										aria-selected={doc_key === key}
										class="flex-1 rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-[background-color,color] duration-200 ease-[var(--ease-out)] {doc_key ===
										key
											? 'bg-note-fg text-note'
											: 'text-note-muted hover:text-note-fg'}"
										onclick={() => (doc_key = key as DocKey)}
									>
										{item.label}
									</button>
								{/each}
							</div>

							<!-- El documento: papel blanco con sello -->
							<div
								class="relative mt-5 overflow-hidden rounded-2xl bg-[#fdfdfb] p-5 text-[#16182d]"
							>
								{#key doc_key}
									<div class="[animation:doc-in_0.45s_var(--ease-out)_both]">
										<div class="flex items-start justify-between gap-3">
											<div>
												<p class="text-[11px] font-bold tracking-wide uppercase">{doc.title}</p>
												<p class="serial mt-1 text-sm font-medium">No. {doc.number}</p>
												<p class="mt-1 text-[11.5px] text-[#5b5e78]">{doc.note}</p>
											</div>
											<p class="denomination tabular text-2xl font-bold">{doc.total}</p>
										</div>
										<div class="mt-4 border-t border-dashed border-[#c9cbd8] pt-3 pr-16">
											<p class="text-[9.5px] font-semibold tracking-wider text-[#5b5e78] uppercase">
												{doc.code}
											</p>
											<p class="serial mt-0.5 text-[11px] break-all">{doc.hash}…</p>
										</div>
									</div>
								{/key}
								<div
									class="absolute right-4 bottom-4 flex h-14 w-14 -rotate-12 items-center justify-center rounded-full border-2 border-[#0a8a64] text-[#0a8a64] transition-[opacity,transform] duration-300 ease-[var(--ease-out)] {step >=
									FE_STEPS.length
										? 'scale-100 opacity-90'
										: 'scale-125 opacity-0'}"
									aria-hidden="true"
								>
									<span
										class="text-center text-[7px] leading-tight font-extrabold tracking-[0.12em]"
										>ACEPTADA<br />DIAN</span
									>
								</div>
							</div>
							<p class="text-note-muted mt-3 text-[11px]">Demostración con datos de ejemplo.</p>
						</div>
					</div>
				</div>
			</div>

			<ul
				class="relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3"
			>
				{#each FE_POINTS as point, i (point.title)}
					<li class="reveal bg-note p-6" use:reveal={{ delay: (i % 3) * 80 }}>
						<span
							class="text-note-fg flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.06]"
						>
							<Icon name={point.icon} size={18} />
						</span>
						<h3 class="mt-4 text-[15.5px] font-bold">{point.title}</h3>
						<p class="text-note-muted mt-2 text-sm leading-relaxed">{point.desc}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>
