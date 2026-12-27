<script lang="ts">
	import SummoningCircle from './SummoningCircle.svelte';
	import { seals, type Attribute } from '$lib/data';

	interface Props {
		title: string;
		frame: 'effect' | 'fusion';
		attribute: Attribute;
		kind: string;
		level: number;
		art: { src: string; alt: string };
		body: string;
		materials?: string[];
		atk: string;
		def: string;
		href?: string;
		class?: string;
	}

	let {
		title,
		frame,
		attribute,
		kind,
		level,
		art,
		body,
		materials = [],
		atk,
		def,
		href,
		class: className = ''
	}: Props = $props();

	let rx = $state(0);
	let ry = $state(0);
	let mx = $state(50);
	let my = $state(50);

	function track(e: PointerEvent) {
		const el = e.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		ry = (px - 0.5) * 14;
		rx = (0.5 - py) * 14;
		mx = px * 100;
		my = py * 100;
	}

	function reset() {
		rx = 0;
		ry = 0;
		mx = 50;
		my = 50;
	}
</script>

<!-- long names are squeezed to fit the plate, the way the printed cards do it -->
{#snippet name()}
	<span class="inline-block origin-left" style:transform="scaleX({Math.min(1, 18 / title.length)})">
		{title}
	</span>
{/snippet}

<article
	class="duel-card {className}"
	data-attribute={attribute}
	style="--rx:{rx}deg; --ry:{ry}deg; --mx:{mx}%; --my:{my}%"
	onpointermove={track}
	onpointerleave={reset}
>
	<div class="face frame frame-{frame}">
		<header class="plate flex items-center gap-2 py-1 pr-1 pl-2.5">
			<h3 class="min-w-0 flex-1 text-[clamp(1rem,6.2cqw,1.6rem)] whitespace-nowrap">
				{#if href}
					<a {href} target="_blank" rel="noopener noreferrer" class="cover">{@render name()}</a>
				{:else}
					{@render name()}
				{/if}
			</h3>
			<span class="seal w-10 text-xl" role="img" aria-label="{attribute} attribute">
				{seals[attribute]}
			</span>
		</header>

		<div class="my-1.5 flex justify-end gap-1 px-2" role="img" aria-label="Level {level}">
			{#each { length: level }, i (i)}
				<svg viewBox="0 0 24 24" class="size-5" aria-hidden="true">
					<circle cx="12" cy="12" r="11.5" fill="#c8301a" />
					<circle cx="10" cy="9" r="7" fill="#f08a3c" opacity=".55" />
					<path
						d="m12 4 2.4 5.2 5.6.7-4.1 3.9 1 5.6-4.9-2.7-4.9 2.7 1-5.6L4 9.9l5.6-.7z"
						fill="#ffe14a"
					/>
				</svg>
			{/each}
		</div>

		<div class="art" class:summoned={frame === 'fusion'}>
			<div class="smoke absolute inset-0 bg-white/70"></div>
			<SummoningCircle class="rite" />
			<img
				src={art.src}
				alt={art.alt}
				loading={frame === 'fusion' ? 'lazy' : 'eager'}
				decoding="async"
			/>
		</div>

		<div class="textbox mt-2.5 px-2.5 pt-1 pb-0.5 text-base leading-snug">
			<p class="font-name font-extrabold">[{kind}]</p>
			{#if materials.length}
				<p>"Kibbweeb the Invoker" + {materials.join(' + ')}</p>
			{/if}
			<p>{body}</p>
			<p class="mt-1.5 flex justify-end gap-4 border-t-2 border-ink text-lg font-bold lining-nums">
				<span>ATK/{atk}</span>
				<span>DEF/{def}</span>
			</p>
		</div>

		{#if href}
			<p class="px-1 pt-1 text-[0.95rem] leading-tight">{href.replace('https://', '')}</p>
		{/if}

		<div class="foil"></div>
	</div>
</article>

<style>
	.duel-card {
		container-type: inline-size;
		perspective: 900px;
	}

	.face {
		padding: 12px;
		transform: rotateX(var(--rx)) rotateY(var(--ry));
		transition: transform 0.18s ease-out;
	}

	.cover::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 3;
	}

	.cover:focus-visible {
		outline: none;
	}

	.face:has(.cover:focus-visible) {
		outline: 3px solid var(--color-rite);
		outline-offset: 4px;
	}

	.foil {
		position: absolute;
		inset: 0;
		z-index: 2;
		pointer-events: none;
		background: radial-gradient(
			circle at var(--mx) var(--my),
			rgb(255 255 255 / 0.32),
			transparent 45%
		);
		opacity: 0;
		transition: opacity 0.25s;
	}

	.duel-card:hover .foil {
		opacity: 1;
	}

	.art {
		position: relative;
		margin-inline: 14px;
		aspect-ratio: 1;
		overflow: hidden;
		border: 6px solid;
		border-color: #8d97b8 #59627f #4a5270 #7b86a8;
		background: radial-gradient(
			circle at 50% 45%,
			var(--color-rite),
			var(--color-flame) 38%,
			#131c86 72%,
			var(--color-night)
		);
	}

	/* the invoker stands in front of the circle, lit by the flame behind */
	.art img {
		position: absolute;
		top: 5%;
		left: 11%;
		width: 78%;
		filter: drop-shadow(0 0 7px var(--color-rite));
	}

	/* flame light rising from the bottom of the art */
	.art:not(.summoned)::after {
		content: '';
		position: absolute;
		inset: 62% 0 0;
		background: linear-gradient(transparent, var(--color-flame));
		mix-blend-mode: screen;
		opacity: 0.45;
	}

	/* the project screenshot plays the monster: it climbs out of the circle at an angle */
	.art.summoned {
		aspect-ratio: 5 / 4;
		perspective: 700px;
		background: radial-gradient(
			circle at 50% 55%,
			color-mix(in srgb, var(--attribute) 65%, white),
			var(--attribute) 30%,
			var(--attribute-deep) 85%
		);
	}

	.art :global(.rite) {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 112%;
		color: #fff;
		transform: translate(-50%, -50%) rotate(-14deg);
	}

	.art.summoned img {
		inset: 20% auto auto 13%;
		width: 135%;
		height: auto;
		aspect-ratio: 1917 / 902;
		object-fit: cover;
		object-position: 0 0;
		border-radius: 3px;
		transform: rotateX(12deg) rotateY(-24deg) rotateZ(3deg);
		transform-origin: 30% 50%;
		filter: brightness(1.25);
		box-shadow: -18px 22px 30px -6px rgb(0 0 0 / 0.6);
	}

	@media (hover: none), (prefers-reduced-motion: reduce) {
		.face {
			transform: none;
		}
		.foil {
			display: none;
		}
	}
</style>
