<script lang="ts">
	import Icon from './Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { FAQ, SITE } from '$lib/data/site';

	let open = $state<number | null>(0);
</script>

<section id="faq" class="relative scroll-mt-20 py-16 sm:py-20">
	<div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,380px)_1fr]">
		<div>
			<h2 class="reveal denomination text-fg text-4xl font-extrabold sm:text-5xl" use:reveal>
				Preguntas frecuentes.
			</h2>
			<p class="reveal text-fg-muted mt-5 text-[16px] leading-relaxed" use:reveal={{ delay: 80 }}>
				¿Algo más? Escríbenos a
				<a
					href="mailto:{SITE.email}"
					class="text-brand font-semibold underline-offset-4 hover:underline">{SITE.email}</a
				>
				y te respondemos.
			</p>
		</div>

		<ul class="divide-hair/[0.09] border-hair/[0.09] divide-y border-y">
			{#each FAQ as item, i (item.q)}
				<li>
					<h3>
						<button
							type="button"
							class="text-fg flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] font-semibold"
							aria-expanded={open === i}
							aria-controls="faq-{i}"
							onclick={() => (open = open === i ? null : i)}
						>
							{item.q}
							<span
								class="text-fg-muted border-hair/[0.12] flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-transform duration-300 ease-[var(--ease-out)] {open ===
								i
									? 'rotate-45'
									: ''}"
								aria-hidden="true"
							>
								<svg
									viewBox="0 0 24 24"
									class="h-3.5 w-3.5"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg
								>
							</span>
						</button>
					</h3>
					<div
						id="faq-{i}"
						class="grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] {open ===
						i
							? 'grid-rows-[1fr]'
							: 'grid-rows-[0fr]'}"
					>
						<div class="overflow-hidden">
							<p class="text-fg-muted max-w-2xl pb-6 text-[15px] leading-relaxed">{item.a}</p>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>
