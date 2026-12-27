<script lang="ts">
	import SummoningCircle from './SummoningCircle.svelte';
	import { noise } from '$lib/utils';

	const at = (r: number, degrees: number) => {
		const a = (degrees * Math.PI) / 180;
		return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
	};

	// an ember stretched along the vortex: two arcs that meet at both ends
	function ember(i: number) {
		const r = 500 + noise(i) * 190;
		const start = noise(i + 100) * 360;
		const sweep = 16 + noise(i + 200) * 44;
		const half = r * Math.sin((sweep * Math.PI) / 360);
		const bulge = r - Math.sqrt(r * r - half * half);
		const inner = bulge - Math.min(2 + noise(i + 300) * 8, bulge / 2);
		const r2 = (half * half + inner * inner) / (2 * inner);
		return `M${at(r, start)}A${r} ${r} 0 0 1 ${at(r, start + sweep)}A${r2} ${r2} 0 0 0 ${at(r, start)}Z`;
	}

	const vortex = [0, 1].map((layer) =>
		Array.from({ length: 20 }, (_, i) => ({ d: ember(layer * 20 + i), hot: i % 4 === 0 }))
	);

	const spikes = Array.from({ length: 80 }, (_, i) => {
		const a = i * 4.5 + noise(i) * 3;
		return `M${at(468, a - 0.7)}L${at(490 + noise(i + 50) * 90, a)}L${at(468, a + 0.7)}Z`;
	}).join('');
</script>

<!-- after Aleister's casting in The Chronicles: white-hot lines, blue flame on the rim, embers in orbit -->
<div class="glow"></div>
<div class="fire smoke"></div>
<div class="fire smoke back"></div>

{#each vortex as embers, layer (layer)}
	<svg viewBox="-700 -700 1400 1400" class="vortex" class:back={layer === 1} aria-hidden="true">
		{#each embers as { d, hot } (d)}
			<path {d} fill={hot ? '#eafcff' : 'var(--color-flame)'} />
		{/each}
	</svg>
{/each}

<div class="core"><SummoningCircle part="core" class="size-full" /></div>
<div class="rim"><SummoningCircle part="rim" class="size-full" /></div>
<div class="comet"></div>

<svg viewBox="-700 -700 1400 1400" class="shock" aria-hidden="true">
	<circle r="470" fill="none" stroke="#eafcff" stroke-width="7" />
	<path d={spikes} fill="var(--color-rite)" />
</svg>

<style>
	div,
	svg {
		position: absolute;
		inset: 0;
		border-radius: 50%;
		will-change: transform;
	}

	/* the 1400-unit drawings reach past the 1010-unit circle they surround */
	.vortex,
	.shock {
		inset: -19.3%;
		width: 138.6%;
		height: 138.6%;
	}

	.rim {
		color: #dcf8ff;
		animation: spin 70s linear infinite;
	}

	.core {
		color: var(--color-rite);
		opacity: 0.6;
		animation: spin 110s linear infinite reverse;
	}

	.glow {
		inset: -14%;
		background: radial-gradient(
			closest-side,
			transparent 56%,
			rgb(47 107 255 / 0.55) 68%,
			rgb(168 240 255 / 0.6) 74%,
			rgb(47 107 255 / 0.5) 80%,
			transparent
		);
		animation: breathe 3.5s ease-in-out infinite alternate;
	}

	/* smoke tinted only near the rim; two sheets turning against each other read as flame */
	.fire {
		inset: -17%;
		background: radial-gradient(
			closest-side,
			transparent 62%,
			var(--color-rite) 74%,
			var(--color-flame) 84%,
			transparent
		);
		mask-size: 520px;
		animation: spin 26s linear infinite;
	}

	.fire.back {
		mask-size: 380px;
		animation: spin 19s linear infinite reverse;
	}

	.vortex {
		opacity: 0.85;
		animation: spin 24s linear infinite;
	}

	.vortex.back {
		opacity: 0.6;
		animation-duration: 38s;
	}

	/* a streak of light chasing round the rim */
	.comet {
		inset: 2%;
		background: conic-gradient(transparent 62%, var(--color-rite) 96%, #fff 99.5%, transparent);
		mask: radial-gradient(closest-side, transparent 96.5%, #000 97.2%, #000 99%, transparent);
		animation: spin 5s linear infinite;
	}

	.shock {
		opacity: 0;
		animation: burst 8s 1.8s cubic-bezier(0.12, 0.7, 0.3, 1) infinite;
	}

	/* phones get one sheet of flame and one of embers */
	@media (max-width: 40rem) {
		.back {
			display: none;
		}
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes breathe {
		from {
			opacity: 0.55;
		}
	}

	@keyframes burst {
		0% {
			opacity: 0;
			transform: scale(0.82);
		}
		3% {
			opacity: 0.95;
		}
		22%,
		100% {
			opacity: 0;
			transform: scale(1.3) rotate(14deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		div,
		svg {
			animation: none !important;
		}
		.comet {
			display: none;
		}
	}
</style>
