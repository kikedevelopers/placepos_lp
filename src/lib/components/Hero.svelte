<script lang="ts">
	import { parallax } from '$lib/actions/parallax';
	import Particles from './landing/Particles.svelte';
	import { base } from '$app/paths';
	import Icon from './Icon.svelte';
	import { reveal } from '$lib/actions/reveal';
	import { SITE } from '$lib/data/site';
	import { formatCop, monthlyEquivalent } from '$lib/utils/pricing';

	const from_price = formatCop(monthlyEquivalent());

	// El video del software (HyperFrames, sin sonido) corre solo cuando se ve y
	// nunca con «reducir movimiento»: ahí queda el póster, que es un cuadro real.
	let video: HTMLVideoElement | undefined = $state();

	$effect(() => {
		if (!video) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const el = video;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) el.play().catch(() => {});
				else el.pause();
			},
			{ threshold: 0.2 }
		);
		observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<section
	id="top"
	class="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-14 lg:pt-32 lg:pb-16"
>
	<!-- Fondo: halo de luz de marca detrás de la pieza, sin ornamentos. -->
	<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
		<div class="bg-grid absolute inset-0 opacity-60"></div>
		<div class="absolute top-1/4 right-[-10%]" use:parallax={{ speed: 0.32 }}>
			<div class="aura h-[640px] w-[980px]"></div>
		</div>
		<Particles density={1.6} />
	</div>

	<!-- Texto a la izquierda, el software en acción a la derecha: los dos
	     completos en el primer pantallazo. En móvil se apilan. -->
	<div
		class="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12 xl:px-10"
	>
		<div class="min-w-0" use:parallax={{ speed: 0.1 }}>
			<h1
				class="reveal denomination text-fg text-[2.6rem] font-extrabold sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]"
				use:reveal
			>
				Vende, <span class="text-gradient">factura</span> y cobra.
				<span class="block">Todo cuadra.</span>
			</h1>
			<p class="reveal text-fg-muted mt-6 max-w-xl text-[17px] leading-relaxed" use:reveal={{ delay: 100 }}>
				El ERP de tu negocio con <strong class="text-fg font-semibold">facturación electrónica DIAN</strong>
				desde el mismo ticket y un <strong class="text-fg font-semibold">agente de ventas con IA</strong> que
				atiende tus chats de WhatsApp y Telegram. Inventario, caja e informes se mueven solos.
			</p>
			<div class="reveal mt-8 flex flex-wrap items-center gap-3" use:reveal={{ delay: 180 }}>
				<a
					href="{base}/registro"
					class="sheen bg-brand group inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-glow)] transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
				>
					{SITE.ctaPrimary}
					<Icon
						name="arrow"
						size={17}
						stroke={2}
						class="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
					/>
				</a>
				<a
					href="#facturacion"
					class="text-fg border-hair/[0.14] hover:bg-hair/[0.04] inline-flex h-12 items-center gap-2 rounded-full border px-5 text-[15px] font-semibold transition-[background-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
				>
					Ver cómo factura
				</a>
			</div>
			<p class="reveal microtext text-fg-faint mt-7 leading-[1.9] !whitespace-normal" use:reveal={{ delay: 240 }}>
				Sin tarjeta · Windows y web · Planes desde {from_price} al mes
			</p>
		</div>

		<!-- La pieza: el software real en acción, completo. -->
		<figure class="reveal relative min-w-0" use:reveal={{ delay: 160 }}>
			<div
				class="bg-surface/80 border-hair/[0.1] rounded-[24px] border p-2 shadow-[var(--shadow-float)] backdrop-blur-sm"
			>
				<div class="border-hair/[0.07] relative overflow-hidden rounded-[18px] border bg-[#eef1f8]">
					<video
						bind:this={video}
						class="block aspect-video w-full"
						src="{base}/media/placepos-hero.mp4"
						poster="{base}/media/placepos-hero-poster.webp"
						muted
						loop
						playsinline
						preload="auto"
						aria-label="PlacePOS en acción: el dashboard, el punto de venta cobrando, la factura electrónica aceptada por la DIAN y un pedido del agente de ventas"
					></video>
				</div>
			</div>
			<figcaption class="serial text-fg-faint mt-3 text-center text-[10.5px]">
				PLACEPOS EN ACCIÓN · DATOS DE EJEMPLO
			</figcaption>
		</figure>
	</div>
</section>
