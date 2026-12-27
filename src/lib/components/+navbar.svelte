<script lang="ts">
	// at: where the link sits on the rim, turn: where the seal's triangle points
	const home = { label: 'About', id: 'about', turn: 0 };
	const rim = [
		{ label: 'Experience', id: 'experience', at: -6, turn: 78 },
		{ label: 'Technologies', id: 'tech', at: -2.5, turn: 40 },
		{ label: 'Projects', id: 'projects', at: 2.5, turn: -40 },
		{ label: 'Contact', id: 'contacts', at: 6, turn: -78 }
	];
	const sections = [home, ...rim];

	let current = $state(home.id);
	let menu: HTMLDialogElement;
	const turn = $derived(sections.find((section) => section.id === current)?.turn ?? 0);

	// the section crossing the middle of the screen is the one the seal points at
	$effect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) current = entry.target.id;
			},
			{ rootMargin: '-50% 0px' }
		);
		for (const { id } of sections) {
			const section = document.getElementById(id);
			if (section) observer.observe(section);
		}
		return () => observer.disconnect();
	});

	function go(event: MouseEvent, id: string) {
		event.preventDefault();
		menu.close();
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

{#snippet seal(mark: string)}
	<svg
		viewBox="-56 -56 112 112"
		class="size-full"
		fill="none"
		stroke="currentColor"
		aria-hidden="true"
	>
		<circle r="53" stroke-width="3.5" />
		<circle r="47" stroke-width="1.2" />
		<circle r="40" stroke-width="2.5" />
		<g class="needle" style="transform: rotate({turn}deg)">
			<path d="M0 39-33.8-19.5H33.8Z" stroke-width="3.5" />
			<circle cy="30" r="5" fill="#fff" stroke="none" />
		</g>
		<path d={mark} stroke-width="3" stroke-linecap="round" />
	</svg>
{/snippet}

{#snippet link(section: { id: string; label: string })}
	<a
		href="#{section.id}"
		onclick={(e) => go(e, section.id)}
		aria-current={current === section.id ? 'location' : undefined}
	>
		{section.label}
	</a>
{/snippet}

<nav class="bar" class:away={current === home.id} aria-label="Sections">
	<div class="disc"></div>
	<a
		href="#{home.id}"
		onclick={(e) => go(e, home.id)}
		class="medal max-lg:hidden"
		aria-label="Back to top"
	>
		{@render seal('M-12 0A12 12 0 1 1 12 0 12 12 0 1 1-12 0')}
	</a>
	<button
		type="button"
		onclick={() => menu.showModal()}
		class="medal lg:hidden"
		aria-label="Open menu"
		aria-haspopup="dialog"
	>
		{@render seal('M-9-7H9M-9 0H9M-9 7H9')}
	</button>
	<ul class="max-lg:hidden">
		{#each rim as section (section.id)}
			<li class="on-rim" style="--at:{section.at}deg">{@render link(section)}</li>
		{/each}
	</ul>
	<div class="on-rim tick max-lg:hidden" style="--at:-4.2deg"></div>
	<div class="on-rim tick max-lg:hidden" style="--at:4.2deg"></div>
</nav>

<dialog bind:this={menu} aria-label="Sections">
	<div class="ring"></div>
	<button type="button" onclick={() => menu.close()} class="medal" aria-label="Close menu">
		{@render seal('M-8-8 8 8M8-8-8 8')}
	</button>
	<ul>
		{#each sections as section (section.id)}
			<li>{@render link(section)}</li>
		{/each}
	</ul>
</dialog>

<style>
	/* the bar is the bottom edge of one huge summoning circle hanging over the page */
	.bar {
		--r: 160vw;
		--drop: 3.6rem;
		--medal: 4rem;
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		height: 9rem;
		overflow: clip;
		pointer-events: none;
		transition:
			transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
			visibility 0.6s;
	}

	/* the home screen has its own menu, so the circle only drops in below it */
	.away {
		visibility: hidden;
		transform: translateY(-100%);
	}

	.disc {
		position: absolute;
		top: calc(var(--drop) - 2 * var(--r));
		left: calc(50% - var(--r));
		width: calc(2 * var(--r));
		height: calc(2 * var(--r));
		border: 4px solid var(--color-rite);
		border-radius: 50%;
		background: var(--color-night);
		box-shadow: 0 0 2rem var(--color-flame);
		pointer-events: auto;
	}

	.disc::before,
	.disc::after,
	.ring::before {
		content: '';
		position: absolute;
		inset: 5px;
		border: 1.5px solid;
		border-color: var(--color-rite);
		border-radius: 50%;
	}

	.disc::after {
		inset: 3.1rem;
		border-width: 3px;
	}

	/* a zero-width anchor swung around the centre of the disc */
	.on-rim {
		position: absolute;
		top: calc(var(--drop) - 2.8rem);
		left: 50%;
		transform: rotate(calc(-1 * var(--at)));
		transform-origin: 0 calc(2.8rem - var(--r));
	}

	.tick {
		width: 4px;
		height: 2.65rem;
		background: var(--color-rite);
	}

	a:not(.medal) {
		display: block;
		padding-inline: 0.9rem;
		font-family: var(--font-name);
		font-weight: 700;
		white-space: nowrap;
		color: var(--color-mist);
		transition:
			color 0.3s,
			text-shadow 0.3s;
	}

	a:not(.medal):hover {
		color: var(--color-rite);
	}

	a[aria-current]:not(.medal) {
		color: #fff;
		text-shadow:
			0 0 12px var(--color-rite),
			0 0 26px var(--color-flame);
	}

	.on-rim a {
		position: absolute;
		translate: -50% 0;
		font-size: 1.3rem;
		line-height: 2.2rem;
		pointer-events: auto;
	}

	.medal {
		position: absolute;
		top: 0.4rem;
		left: calc(50% - var(--medal) / 2);
		width: var(--medal);
		height: var(--medal);
		border-radius: 50%;
		background: radial-gradient(circle, var(--color-flame), #131c86 60%, var(--color-night));
		box-shadow: 0 0 1.8rem var(--color-flame);
		color: var(--color-rite);
		cursor: pointer;
		pointer-events: auto;
		transition: color 0.3s;
	}

	.medal:hover {
		color: #fff;
	}

	.needle {
		transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@media (min-width: 64rem) {
		.bar {
			--r: 4200px;
			--drop: 4.6rem;
			--medal: 5rem;
		}
	}

	dialog {
		--medal: 4rem;
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		overflow: hidden auto;
		padding-top: 7rem;
		background: rgb(10 13 48 / 0.95);
		color: inherit;
	}

	dialog[open] {
		display: grid;
		align-content: center;
	}

	dialog ul {
		position: relative;
		text-align: center;
	}

	dialog a:not(.medal) {
		font-size: 2.2rem;
		line-height: 4rem;
	}

	.ring {
		--size: 36rem;
		position: fixed;
		top: calc(50% + 3.5rem - var(--size) / 2);
		left: calc(50% - var(--size) / 2);
		width: var(--size);
		height: var(--size);
		border: 4px solid var(--color-rite);
		border-radius: 50%;
		box-shadow: 0 0 2rem var(--color-flame);
		animation: open 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@keyframes open {
		from {
			opacity: 0;
			transform: scale(0.3);
		}
	}

	:global(html:has(dialog[open])) {
		overflow: hidden;
	}

	@media (prefers-reduced-motion: reduce) {
		.bar,
		.needle {
			transition: none;
		}
		.ring {
			animation: none;
		}
	}
</style>
