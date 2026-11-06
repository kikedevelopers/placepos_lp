<script lang="ts">
	/**
	 * Polvo de luz: partículas finísimas que suben despacio y titilan, para dar
	 * profundidad "premium" sin distraer. Canvas 2D, densidad por área (con
	 * tope), pausa fuera de pantalla y con la pestaña oculta. Con
	 * prefers-reduced-motion se pinta una sola vez, quieto. Decorativo.
	 */
	let {
		tone = 'brand',
		density = 1,
		class: className = ''
	}: { tone?: 'brand' | 'light'; density?: number; class?: string } = $props();

	let canvas: HTMLCanvasElement | undefined = $state();

	interface Dot {
		x: number;
		y: number;
		r: number;
		vy: number;
		vx: number;
		phase: number;
		speed: number;
		base: number;
	}

	$effect(() => {
		if (!canvas) return;
		const el = canvas;
		const ctx = el.getContext('2d');
		if (!ctx) return;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let dots: Dot[] = [];
		let w = 0;
		let h = 0;
		let raf = 0;
		let visible = false;
		let last = performance.now();
		let color = '84, 53, 232';

		// Semilla fija: el mismo cielo en cada visita (nada de saltos al redimensionar).
		let seed = 1337;
		const rnd = () => {
			seed = (seed * 16807) % 2147483647;
			return seed / 2147483647;
		};

		const read_color = () => {
			if (tone === 'light') {
				color = '255, 255, 255';
				return;
			}
			const dark = document.documentElement.classList.contains('dark');
			color = dark ? '179, 166, 255' : '84, 53, 232';
		};

		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const rect = el.getBoundingClientRect();
			w = rect.width;
			h = rect.height;
			el.width = Math.round(w * dpr);
			el.height = Math.round(h * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			seed = 1337;
			const count = Math.min(90, Math.round(((w * h) / 16000) * density));
			dots = Array.from({ length: count }, () => ({
				x: rnd() * w,
				y: rnd() * h,
				r: 0.8 + rnd() * 1.8,
				vy: -(4 + rnd() * 10),
				vx: (rnd() - 0.5) * 3,
				phase: rnd() * Math.PI * 2,
				speed: 0.6 + rnd() * 1.4,
				base: 0.3 + rnd() * 0.5
			}));
		};

		const draw = (t: number, dt: number) => {
			ctx.clearRect(0, 0, w, h);
			for (const d of dots) {
				if (!reduced) {
					d.y += d.vy * dt;
					d.x += d.vx * dt;
					if (d.y < -4) d.y = h + 4;
					if (d.x < -4) d.x = w + 4;
					if (d.x > w + 4) d.x = -4;
				}
				const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 0.001 * d.speed + d.phase);
				ctx.shadowBlur = d.r * 5;
				ctx.shadowColor = `rgba(${color}, 0.6)`;
				ctx.beginPath();
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${color}, ${(d.base * twinkle).toFixed(3)})`;
				ctx.fill();
			}
		};

		const tick = (now: number) => {
			const dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			if (visible && !document.hidden) draw(now, dt);
			raf = requestAnimationFrame(tick);
		};

		read_color();
		resize();
		draw(0, 0);

		const ro = new ResizeObserver(() => {
			resize();
			draw(performance.now(), 0);
		});
		ro.observe(el);
		// El color sigue al tema.
		const mo = new MutationObserver(() => {
			read_color();
			if (reduced) draw(0, 0);
		});
		mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

		const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
			threshold: 0
		});
		io.observe(el);
		if (!reduced) raf = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			mo.disconnect();
			io.disconnect();
		};
	});
</script>

<canvas
	bind:this={canvas}
	class="pointer-events-none absolute inset-0 h-full w-full {className}"
	aria-hidden="true"
></canvas>
