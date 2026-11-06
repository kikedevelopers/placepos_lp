<script lang="ts">
	import { base } from '$app/paths';
	import Nav from '$lib/components/Nav.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import SolutionInvoicing from '$lib/components/landing/SolutionInvoicing.svelte';
	import SolutionAgent from '$lib/components/landing/SolutionAgent.svelte';
	import Platform from '$lib/components/landing/Platform.svelte';
	import Industries from '$lib/components/landing/Industries.svelte';
	import Proof from '$lib/components/landing/Proof.svelte';
	import Pricing from '$lib/components/Pricing.svelte';
	import Faq from '$lib/components/Faq.svelte';
	import Downloads from '$lib/components/Downloads.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import Splash from '$lib/components/landing/Splash.svelte';
	import WhatsappButton from '$lib/components/WhatsappButton.svelte';
	import { SITE } from '$lib/data/site';
	import {
		HERO_VIDEO,
		LANDING_KEYWORDS,
		LANDING_TITLE,
		OG_IMAGE,
		buildLandingLd,
		serializeLd
	} from '$lib/seo/landing';

	const title = LANDING_TITLE;
	const url = SITE.domain;
	// SEO + GEO (JSON-LD, tarjeta social, video): todo en `$lib/seo/landing`.
	const ld_json = serializeLd(buildLandingLd());
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={SITE.description} />
	<meta name="keywords" content={LANDING_KEYWORDS.join(', ')} />
	<meta name="author" content={SITE.name} />
	<!-- `max-image-preview:large` habilita miniaturas grandes en Google y mejora
	     cómo se representa el sitio en AI Overviews / Discover; `max-snippet:-1`
	     deja usar el texto completo como respuesta citable. -->
	<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
	<link rel="canonical" href={url} />
	<link rel="alternate" type="text/plain" href="{url}/llms.txt" title="Resumen para asistentes de IA" />
	<meta name="geo.region" content="CO" />
	<meta name="geo.placename" content="Colombia" />
	<!-- El póster del hero es la imagen más grande del primer pantallazo (LCP). -->
	<link rel="preload" as="image" href="{base}/media/placepos-hero-poster.webp" fetchpriority="high" />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={SITE.description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={OG_IMAGE.url} />
	<meta property="og:image:secure_url" content={OG_IMAGE.url} />
	<meta property="og:image:type" content={OG_IMAGE.type} />
	<meta property="og:image:width" content={String(OG_IMAGE.width)} />
	<meta property="og:image:height" content={String(OG_IMAGE.height)} />
	<meta property="og:image:alt" content={OG_IMAGE.alt} />
	<meta property="og:video" content={HERO_VIDEO.content_url} />
	<meta property="og:video:type" content="video/mp4" />
	<meta property="og:locale" content="es_CO" />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={SITE.description} />
	<meta name="twitter:image" content={OG_IMAGE.url} />
	<meta name="twitter:image:alt" content={OG_IMAGE.alt} />

	{@html `<script type="application/ld+json">${ld_json}</` + `script>`}
</svelte:head>

<Splash />
<Nav />

<main>
	<Hero />
	<!-- Las dos "denominaciones mayores" van primero: son las razones nuevas para
	     elegir PlacePos. Luego la base (el ERP), para quién es y la prueba. -->
	<SolutionInvoicing />
	<SolutionAgent />
	<Platform />
	<Industries />
	<Proof />
	<!-- Precios antes del FAQ: la objeción que sigue al precio se responde abajo. -->
	<Pricing />
	<Faq />
	<Downloads />
</main>

<Footer />
<WhatsappButton enter_delay_ms={2200} />
