<script lang="ts">
	/**
	 * Pantalla de carga de la landing: la marca (logo + «PlacePos») sobre un
	 * velo desenfocado de la propia página. Entra con un estampado del logo y un
	 * revelado del wordmark; sale levantándose mientras el velo pierde el
	 * desenfoque, así la landing «enfoca» detrás.
	 *
	 * Se pinta desde el HTML prerenderizado (aparece antes de que cargue el JS) y
	 * se retira sola: mínimo para leer la marca, tope para redes lentas
	 * (ver utils/splash). Decorativa para lectores de pantalla.
	 */
	import { base } from '$app/paths';
	import { splashTiming, waitForSplash } from '$lib/utils/splash';

	let phase = $state<'in' | 'out' | 'gone'>('in');
	let exit_ms = $state(750);

	$effect(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const timing = splashTiming(reduced);
		exit_ms = timing.exit_ms;
		const root = document.documentElement;
		root.style.overflow = 'hidden';

		const page_loaded =
			document.readyState === 'complete'
				? Promise.resolve()
				: new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));
		const ready = Promise.all([page_loaded, document.fonts?.ready ?? Promise.resolve()]);

		let cancelled = false;
		let exit_timer: ReturnType<typeof setTimeout> | undefined;
		waitForSplash(ready, timing).then(() => {
			if (cancelled) return;
			phase = 'out';
			root.style.overflow = '';
			exit_timer = setTimeout(() => (phase = 'gone'), timing.exit_ms);
		});

		return () => {
			cancelled = true;
			clearTimeout(exit_timer);
			root.style.overflow = '';
		};
	});
</script>

{#if phase !== 'gone'}
	<div
		class="splash"
		class:is-out={phase === 'out'}
		style="--exit-ms:{exit_ms}ms"
		aria-hidden="true"
		data-testid="splash"
	>
		<div class="splash-veil"></div>
		<div class="splash-glow splash-glow-a"></div>
		<div class="splash-glow splash-glow-b"></div>

		<div class="splash-stage">
			<div class="splash-lockup">
				<span class="splash-mark">
					<img src="{base}/logo-mark.png" alt="" width="88" height="88" decoding="async" fetchpriority="high" />
					<span class="splash-shine"></span>
				</span>
				<span class="splash-word">Place<span>Pos</span></span>
			</div>
			<p class="splash-line">Vende. Factura. Cobra. Todo cuadra.</p>
			<span class="splash-bar"><span></span></span>
		</div>
	</div>
{/if}

<style>
	/* Estilos autónomos: el splash se pinta antes de que cargue la hoja global. */
	.splash {
		--ink: #0c0f30;
		--muted: #4a5078;
		--brand: #5435e8;
		--brand-2: #3a63e6;
		--paper: rgba(244, 245, 250, 0.72);
		--ease: cubic-bezier(0.23, 1, 0.32, 1);
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-items: center;
		pointer-events: auto;
		font-family: 'Archivo', 'Inter', system-ui, sans-serif;
	}
	:global(html.dark) .splash {
		--ink: #f4f5fb;
		--muted: #a9afcc;
		--brand: #8c74ff;
		--brand-2: #6f8cff;
		--paper: rgba(7, 8, 22, 0.74);
	}
	.splash.is-out {
		pointer-events: none;
	}

	/* Velo: la landing se ve detrás, desenfocada; al salir, enfoca. */
	.splash-veil {
		position: absolute;
		inset: 0;
		background: var(--paper);
		backdrop-filter: blur(28px) saturate(1.3);
		-webkit-backdrop-filter: blur(28px) saturate(1.3);
		transition:
			opacity var(--exit-ms) var(--ease),
			backdrop-filter var(--exit-ms) var(--ease),
			-webkit-backdrop-filter var(--exit-ms) var(--ease);
	}
	.is-out .splash-veil {
		opacity: 0;
		backdrop-filter: blur(0px) saturate(1);
		-webkit-backdrop-filter: blur(0px) saturate(1);
	}

	/* Luz de marca que respira detrás del logo. */
	.splash-glow {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 560px;
		height: 560px;
		border-radius: 50%;
		filter: blur(70px);
		opacity: 0;
		animation: splash-glow-in 1.2s var(--ease) 0.1s forwards;
		transition: opacity calc(var(--exit-ms) * 0.7) var(--ease);
	}
	.splash-glow-a {
		background: radial-gradient(circle, color-mix(in oklab, var(--brand) 45%, transparent), transparent 70%);
		translate: -62% -55%;
	}
	.splash-glow-b {
		background: radial-gradient(circle, color-mix(in oklab, var(--brand-2) 35%, transparent), transparent 70%);
		translate: -38% -45%;
		animation-delay: 0.25s;
	}
	.is-out .splash-glow {
		opacity: 0 !important;
	}

	.splash-stage {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 0 16px;
		transition:
			opacity calc(var(--exit-ms) * 0.8) var(--ease),
			transform var(--exit-ms) var(--ease),
			filter var(--exit-ms) var(--ease);
	}
	.is-out .splash-stage {
		opacity: 0;
		transform: translateY(-18px) scale(0.96);
		filter: blur(10px);
	}

	.splash-lockup {
		display: flex;
		align-items: center;
		gap: clamp(14px, 2.4vw, 22px);
	}
	.splash-mark {
		position: relative;
		display: inline-flex;
		width: clamp(64px, 11vw, 88px);
		height: clamp(64px, 11vw, 88px);
		border-radius: 24%;
		overflow: hidden;
		box-shadow: 0 22px 48px -20px color-mix(in oklab, var(--brand) 70%, transparent);
		opacity: 0;
		animation: splash-stamp 0.7s var(--ease) 0.15s forwards;
	}
	.splash-mark img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	/* Destello que cruza el logo una vez, ya estampado. */
	.splash-shine {
		position: absolute;
		inset: 0;
		background: linear-gradient(115deg, transparent 35%, rgba(255, 255, 255, 0.65) 50%, transparent 65%);
		translate: -120% 0;
		animation: splash-shine 0.9s var(--ease) 0.75s forwards;
	}

	.splash-word {
		/* Aire a la derecha: el revelado nunca muerde la última letra. */
		padding: 0.04em 0.14em 0.08em 0;
		margin-right: -0.14em;
		font-size: clamp(2.6rem, 8vw, 4.4rem);
		font-weight: 800;
		font-stretch: 112%;
		letter-spacing: -0.035em;
		line-height: 1;
		color: var(--ink);
		clip-path: inset(-20% 100% -20% -10%);
		animation: splash-reveal 0.7s var(--ease) 0.45s forwards;
	}
	.splash-word span {
		color: var(--brand);
	}

	.splash-line {
		margin: 18px 0 0;
		font-family: 'Inter', system-ui, sans-serif;
		font-size: clamp(0.95rem, 2.4vw, 1.1rem);
		font-weight: 500;
		color: var(--muted);
		opacity: 0;
		filter: blur(6px);
		animation: splash-fade 0.6s var(--ease) 0.9s forwards;
	}

	.splash-bar {
		position: relative;
		display: block;
		width: 120px;
		height: 2px;
		margin-top: 26px;
		border-radius: 2px;
		overflow: hidden;
		background: color-mix(in oklab, var(--ink) 10%, transparent);
		opacity: 0;
		animation: splash-fade 0.4s var(--ease) 1s forwards;
	}
	.splash-bar span {
		position: absolute;
		inset: 0;
		background: linear-gradient(90deg, var(--brand), var(--brand-2));
		transform-origin: left;
		transform: scaleX(0);
		animation: splash-progress 1.4s cubic-bezier(0.65, 0, 0.35, 1) 1s forwards;
	}

	@keyframes splash-stamp {
		from {
			opacity: 0;
			transform: scale(1.35);
			filter: blur(10px);
		}
		to {
			opacity: 1;
			transform: scale(1);
			filter: blur(0);
		}
	}
	@keyframes splash-shine {
		to {
			translate: 120% 0;
		}
	}
	@keyframes splash-reveal {
		to {
			clip-path: inset(-20% -15% -20% -10%);
		}
	}
	@keyframes splash-fade {
		to {
			opacity: 1;
			filter: blur(0);
		}
	}
	@keyframes splash-glow-in {
		to {
			opacity: 1;
		}
	}
	@keyframes splash-progress {
		to {
			transform: scaleX(1);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.splash-mark,
		.splash-word,
		.splash-line,
		.splash-bar,
		.splash-glow,
		.splash-shine,
		.splash-bar span {
			animation: none;
			opacity: 1;
			filter: none;
			transform: none;
			clip-path: none;
		}
		.splash-shine {
			display: none;
		}
		.splash-veil,
		.splash-stage {
			transition: opacity var(--exit-ms) linear;
		}
		.is-out .splash-stage {
			transform: none;
			filter: none;
		}
	}
</style>
