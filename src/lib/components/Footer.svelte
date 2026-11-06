<script lang="ts">
	import { base } from '$app/paths';
	import Logo from './Logo.svelte';
	import { SITE } from '$lib/data/site';

	// En otras páginas (catálogo, docs) las anclas viven en la landing.
	const home = `${base}/`;
	const groups = [
		{
			title: 'Soluciones',
			links: [
				{ label: 'Facturación electrónica', href: `${home}#facturacion` },
				{ label: 'Agente de ventas', href: `${home}#agente` },
				{ label: 'Plataforma', href: `${home}#plataforma` },
				{ label: 'Precios', href: `${home}#precios` }
			]
		},
		{
			title: 'Recursos',
			links: [
				{ label: 'Documentación', href: `${base}/docs` },
				{ label: 'Preguntas frecuentes', href: `${home}#faq` },
				{ label: 'Descargar PlacePos', href: `${home}#cta` },
				{ label: 'Mi cuenta', href: `${base}/ingresar` }
			]
		},
		{
			title: 'Contacto',
			links: [{ label: SITE.email, href: `mailto:${SITE.email}` }]
		}
	];
	const year = 2026;
</script>

<footer class="border-hair/[0.08] relative border-t pt-16 pb-10">
	<div class="mx-auto max-w-7xl px-4 sm:px-6">
		<div class="grid grid-cols-2 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
			<div class="col-span-2 md:col-span-1">
				<Logo />
				<p class="text-fg-muted mt-4 max-w-xs text-sm leading-relaxed">
					El ERP con facturación electrónica DIAN y agente de ventas con IA. Hecho en Colombia para
					negocios que quieren que todo cuadre.
				</p>
			</div>
			{#each groups as group (group.title)}
				<div>
					<h3 class="text-fg text-sm font-semibold">{group.title}</h3>
					<ul class="mt-4 flex flex-col gap-2.5">
						{#each group.links as link (link.label)}
							<li>
								<a
									href={link.href}
									class="text-fg-muted hover:text-fg text-sm transition-colors duration-150"
									>{link.label}</a
								>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div
			class="border-hair/[0.07] mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row"
		>
			<p class="text-fg-faint text-xs">© {year} {SITE.name}. Todos los derechos reservados.</p>
			<div class="text-fg-faint flex flex-wrap items-center justify-center gap-5 text-xs">
				<a href="{base}/privacidad" class="hover:text-fg transition-colors">Privacidad</a>
				<a href="{base}/terminos" class="hover:text-fg transition-colors">Términos</a>
				<a href="{base}/eliminacion-datos" class="hover:text-fg transition-colors"
					>Eliminación de datos</a
				>
			</div>
		</div>
	</div>
</footer>
