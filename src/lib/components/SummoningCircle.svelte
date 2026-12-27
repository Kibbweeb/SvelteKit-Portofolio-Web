<script lang="ts">
	// part: draw only the outer ring or only the figure inside it, so each can turn on its own
	let { class: className = '', part }: { class?: string; part?: 'rim' | 'core' } = $props();

	const uid = $props.id();
	const incantation =
		'from a postgres row, through a go handler, across an api contract, into react, out to a pixel. ';

	const sigils = [
		'M-36 24C-44-14-14-44 6-30s8 42-16 40-12-40 18-44 40 22 26 52',
		'M-30-34c30-10 56 2 48 24S-24 4-26 24s34 22 54 4M-6-4 14 34',
		'M-34 32c0-40 8-64 22-64s8 44 14 44 2-44 16-44 18 26 16 62'
	];
	const placed = [270, 30, 150].flatMap((middle, side) =>
		[-27, 0, 27].map((offset, i) => ({ angle: middle + offset, d: sigils[(side + i) % 3] }))
	);
</script>

<svg
	viewBox="-505 -505 1010 1010"
	class={className}
	fill="none"
	stroke="currentColor"
	stroke-linecap="round"
	aria-hidden="true"
>
	{#if part !== 'core'}
		<path id={uid} d="M0-430A430 430 0 1 1-.1-430" stroke="none" />
		<circle class="ink" r="478" stroke-width="9" pathLength="1" />
		<circle class="ink" r="464" stroke-width="2.5" pathLength="1" />
		<circle class="ink" r="414" stroke-width="7" pathLength="1" />
		<path d="M0-502v48M0 502v-48M-502 0h48M502 0h-48" stroke-width="15" stroke-linecap="butt" />

		<text class="incantation" fill="currentColor" stroke="none">
			<textPath href="#{uid}" textLength="2660">{incantation.repeat(2)}</textPath>
		</text>
	{/if}

	{#if part !== 'rim'}
		<circle class="ink" r="204" stroke-width="3" pathLength="1" />
		<path
			class="ink"
			d="M0 408-353-204H353Z"
			stroke-width="13"
			pathLength="1"
			stroke-linejoin="miter"
		/>

		<g stroke-width="10">
			{#each placed as { angle, d } (angle)}
				<path {d} transform="rotate({angle}) translate(312) rotate(90)" />
			{/each}
		</g>
	{/if}
</svg>

<style>
	.incantation {
		font-family: var(--font-name);
		font-size: 34px;
		font-weight: 700;
	}

	.ink {
		stroke-dasharray: 1;
		animation: inscribe 1.5s cubic-bezier(0.16, 1, 0.3, 1) backwards;
	}

	@keyframes inscribe {
		from {
			stroke-dashoffset: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.ink {
			animation: none;
		}
	}
</style>
