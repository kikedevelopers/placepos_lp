<script lang="ts">
	import { base } from '$app/paths';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Logo from './Logo.svelte';
	import Icon from './Icon.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { session } from '$lib/stores/session.svelte';
	import { NAV_LINKS, SITE } from '$lib/data/site';

	let scrolled = $state(false);
	let open = $state(false);

	// Quien ya entró va a su cuenta; hasta leer la sesión se muestra la versión
	// de invitado (la correcta para casi todas las visitas, sin parpadeo).
	const account_link = $derived(
		session.ready && session.isAuthenticated
			? { href: `${base}/panel`, label: 'Mi cuenta' }
			: { href: `${base}/ingresar`, label: 'Ingresar' }
	);

	const links = [...NAV_LINKS, { href: `${base}/docs`, label: 'Documentación' }];

	$effect(() => {
		const on_scroll = () => (scrolled = window.scrollY > 24);
		on_scroll();
		window.addEventListener('scroll', on_scroll, { passive: true });
		return () => window.removeEventListener('scroll', on_scroll);
	});
</script>

<header class="fixed inset-x-0 top-0 z-50">
	<!-- Tira de seguridad: microtexto con datos reales del producto. Se repliega
	     al hacer scroll para dejarle el espacio al contenido. -->
	<div
		class="bg-note text-note-muted overflow-hidden transition-[height,opacity] duration-500 ease-[var(--ease-out)] {scrolled
			? 'h-0 opacity-0'
			: 'h-7 opacity-100'}"
		aria-hidden="true"
	>
		<div class="marquee-track animate-marquee flex h-7 w-max items-center gap-10 whitespace-nowrap">
			{#each [0, 1] as copy (copy)}
				<div class="flex items-center gap-10 pr-10">
					<span class="microtext">Facturación electrónica validada por la DIAN</span>
					<span class="microtext text-note-fg/60">✦</span>
					<span class="microtext">Agente de ventas en WhatsApp y Telegram</span>
					<span class="microtext text-note-fg/60">✦</span>
					<span class="microtext">Inventario · Caja · Informes en tiempo real</span>
					<span class="microtext text-note-fg/60">✦</span>
					<span class="microtext">{SITE.ctaPrimary} · sin tarjeta</span>
					<span class="microtext text-note-fg/60">✦</span>
					<span class="microtext">Windows · Web</span>
					<span class="microtext text-note-fg/60">✦</span>
				</div>
			{/each}
		</div>
	</div>

	<div
		class="border-b transition-[background-color,border-color,box-shadow] duration-500 ease-[var(--ease-out)] {scrolled
			? 'glass border-hair/[0.08] shadow-[var(--shadow-sheet)]'
			: 'border-transparent bg-transparent'}"
	>
		<nav
			class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6"
			aria-label="Principal"
		>
			<Logo />

			<ul class="hidden items-center gap-1 lg:flex">
				{#each links as link (link.href)}
					<li>
						<a
							href={link.href}
							class="text-fg-muted hover:text-fg rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-150"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>

			<div class="flex items-center gap-2">
				<ThemeToggle />
				<a
					href={account_link.href}
					class="text-fg-muted hover:text-fg hidden rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-150 sm:inline-flex"
				>
					{account_link.label}
				</a>
				<a
					href="{base}/registro"
					class="sheen bg-fg text-ink hidden h-9 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-semibold transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97] sm:inline-flex"
				>
					Prueba gratis
					<Icon name="arrow" size={15} stroke={2} />
				</a>
				<button
					type="button"
					class="text-fg border-hair/[0.1] inline-flex h-9 w-9 items-center justify-center rounded-full border lg:hidden"
					aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
					aria-expanded={open}
					aria-controls="menu-movil"
					onclick={() => (open = !open)}
				>
					<Icon name={open ? 'x' : 'menu'} size={18} />
				</button>
			</div>
		</nav>

		{#if open}
			<div
				id="menu-movil"
				class="border-hair/[0.07] border-t lg:hidden"
				transition:slide={{ duration: 260, easing: cubicOut }}
			>
				<ul class="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
					{#each links as link (link.href)}
						<li>
							<a
								href={link.href}
								class="text-fg hover:bg-hair/[0.04] block rounded-lg px-3 py-2.5 text-[15px] font-medium"
								onclick={() => (open = false)}
							>
								{link.label}
							</a>
						</li>
					{/each}
					<li class="mt-2 flex gap-2">
						<a
							href={account_link.href}
							class="text-fg border-hair/[0.12] flex-1 rounded-full border px-4 py-2.5 text-center text-sm font-semibold"
						>
							{account_link.label}
						</a>
						<a
							href="{base}/registro"
							class="bg-fg text-ink flex-1 rounded-full px-4 py-2.5 text-center text-sm font-semibold"
						>
							Prueba gratis
						</a>
					</li>
				</ul>
			</div>
		{/if}
	</div>
</header>
