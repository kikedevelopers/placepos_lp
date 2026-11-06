<script lang="ts">
	/**
	 * Cifra que cambia dígito a dígito (cada dígito es una tira 0-9 que se
	 * desliza). Las cantidades son interfaz: el cambio se VE, no salta.
	 * Accesible: el lector de pantalla lee el texto completo, no las tiras.
	 */
	let { value, class: className = '' }: { value: string; class?: string } = $props();

	const chars = $derived(Array.from(value));
	const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
</script>

<span class="tabular relative inline-flex overflow-hidden {className}">
	<span class="sr-only">{value}</span>
	{#each chars as ch, i (i + ':' + (/\d/.test(ch) ? 'd' : ch))}
		{#if /\d/.test(ch)}
			<span class="relative inline-block h-[1em] overflow-hidden leading-none" aria-hidden="true">
				<span
					class="flex flex-col transition-transform duration-700 ease-[var(--ease-out)] motion-reduce:transition-none"
					style="transform: translateY(-{Number(ch)}em); transition-delay: {i * 28}ms"
				>
					{#each DIGITS as digit (digit)}
						<span class="block h-[1em] leading-none">{digit}</span>
					{/each}
				</span>
			</span>
		{:else}
			<span class="inline-block leading-none" aria-hidden="true">{ch}</span>
		{/if}
	{/each}
</span>
