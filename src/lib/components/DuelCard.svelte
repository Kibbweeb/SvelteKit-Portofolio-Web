<script lang="ts">
	import type { Material } from '$lib/data';

	interface Props {
		title: string;
		attribute?: string;
		kind?: string;
		level?: number;
		glyph?: string;
		art?: { src: string; alt: string; position?: string };
		body?: string;
		materials?: Material[];
		atk?: string;
		def?: string;
		href?: string;
		faceDown?: boolean;
		class?: string;
	}

	let {
		title,
		attribute = 'DARK',
		kind = 'Effect',
		level = 4,
		glyph = '',
		art,
		body = '',
		materials = [],
		atk = '?',
		def = '?',
		href,
		faceDown = false,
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

<svelte:element
	this={href ? 'a' : 'div'}
	{href}
	target={href ? '_blank' : undefined}
	rel={href ? 'noopener noreferrer' : undefined}
	class="duel-card block {className}"
	style="--rx:{rx}deg; --ry:{ry}deg; --mx:{mx}%; --my:{my}%"
	onpointermove={track}
	onpointerleave={reset}
>
	<div class="face" class:face-down={faceDown}>
		<div class="foil"></div>

		<div class="flex items-center justify-between gap-2 border-b border-brass/30 px-2 pb-1.5">
			<span class="font-mono text-[11px] leading-tight font-bold tracking-[0.08em] uppercase text-ink">
				{title}
			</span>
			<span class="shrink-0 rounded-sm border border-brass/40 px-1 font-mono text-[9px] text-brass">
				{faceDown ? 'BACK' : attribute}
			</span>
		</div>

		<div class="art" class:back={faceDown} class:has-art={!!art}>
			{#if faceDown}
				<span class="font-mono text-[10px] tracking-[0.3em] text-brass/70">SET</span>
			{:else if art}
				<img
					class="art-img"
					src={art.src}
					alt={art.alt}
					loading="lazy"
					decoding="async"
					style:object-position={art.position ?? 'center'}
				/>
			{:else}
				<span class="glyph">{glyph}</span>
			{/if}
		</div>

		<div class="flex items-center gap-0.5 px-2 pt-1.5 text-brass" aria-label="Level {level}">
				{#each Array(faceDown ? 0 : level || 0) as _}
					<svg viewBox="0 0 24 24" class="size-2.5" fill="currentColor" aria-hidden="true">
						<path d="M12 2l2.9 6.3 6.6.8-4.9 4.6 1.3 6.6L12 17l-5.9 3.3 1.3-6.6L2.5 9.1l6.6-.8z" />
					</svg>
				{/each}
				<span class="ml-1 font-mono text-[9px] uppercase">[{kind}]</span>
			</div>

			<p class="px-2 pt-1.5 font-grotesk text-[12px] leading-snug text-muted">{body}</p>

			{#if materials.length}
				<div class="mt-1.5 flex items-center gap-2 border-t border-brass/20 px-2 pt-1.5">
					{#each materials as m (m.label)}
						<svg
							role="img"
							viewBox="0 0 24 24"
							aria-label={m.label}
							class="size-4"
							fill="currentColor"
							style="color: #{m.hex}"
						>
							<path d={m.path} />
						</svg>
					{/each}
				</div>
			{/if}

			<div class="mt-1.5 flex items-center justify-end gap-1.5 border-t border-brass/20 px-2 pt-1 font-mono text-[10px]">
				<span class="text-graffiti">ATK {atk}</span>
				<span class="text-brass/50">/</span>
				<span class="text-sigil">DEF {def}</span>
			</div>
	</div>
</svelte:element>

<style>
	.duel-card {
		perspective: 900px;
		color: inherit;
		text-decoration: none;
	}

	.face {
		position: relative;
		height: 100%;
		transform: rotateX(var(--rx)) rotateY(var(--ry));
		transform-style: preserve-3d;
		transition:
			transform 0.18s ease-out,
			box-shadow 0.3s ease-out;
		border: 1px solid color-mix(in srgb, var(--color-brass) 45%, transparent);
		border-radius: 6px;
		background:
			linear-gradient(160deg, #16233c 0%, #070d1a 55%),
			var(--color-void);
		padding: 8px;
		box-shadow: 0 20px 50px -24px rgba(91, 147, 255, 0.55);
	}

	:global(.duel-card:hover) .face {
		box-shadow: 0 26px 60px -20px rgba(232, 176, 75, 0.45);
	}

	:global(.duel-card:focus-visible) {
		outline: 2px solid var(--color-graffiti);
		outline-offset: 3px;
		border-radius: 8px;
	}

	.foil {
		position: absolute;
		inset: 0;
		z-index: 2;
		border-radius: 6px;
		pointer-events: none;
		background: radial-gradient(
			circle at var(--mx) var(--my),
			rgba(232, 176, 75, 0.34),
			transparent 45%
		);
		opacity: 0;
		transition: opacity 0.25s;
	}

	:global(.duel-card:hover) .foil {
		opacity: 1;
	}

	.art {
		position: relative;
		margin-top: 6px;
		aspect-ratio: 4 / 3;
		display: grid;
		place-items: center;
		overflow: hidden;
		border: 1px solid rgba(232, 176, 75, 0.38);
		background:
			repeating-conic-gradient(
				from 0deg,
				transparent 0 12deg,
				rgba(184, 244, 255, 0.12) 12deg 13deg
			),
			radial-gradient(circle at 50% 55%, rgba(91, 147, 255, 0.4), transparent 60%),
			var(--color-void);
	}

	.art::after {
		content: '';
		position: absolute;
		inset: 14%;
		border: 1px solid rgba(232, 176, 75, 0.3);
		border-radius: 50%;
	}

	.art.back {
		background:
			repeating-linear-gradient(
				45deg,
				rgba(232, 176, 75, 0.14) 0 6px,
				transparent 6px 12px
			),
			radial-gradient(circle at 50% 50%, rgba(91, 147, 255, 0.28), transparent 65%),
			var(--color-void);
	}

	.art.has-art::after {
		display: none;
	}

	.art-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* keeps a screenshot inside the palette instead of pasted on top of it */
	.art.has-art::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		pointer-events: none;
		background:
			linear-gradient(180deg, rgba(91, 147, 255, 0.16), rgba(7, 13, 26, 0.3) 75%),
			radial-gradient(circle at 50% 50%, transparent 52%, rgba(7, 13, 26, 0.4));
	}

	.glyph {
		position: relative;
		z-index: 1;
		font-family: var(--font-orbitron);
		font-size: 1.9rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--color-ink);
		text-shadow: 0 0 18px rgba(184, 244, 255, 0.6);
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
