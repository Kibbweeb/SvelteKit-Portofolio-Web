<script lang="ts">
	import DuelCard from './DuelCard.svelte';
	import SummoningCircle from './SummoningCircle.svelte';
	import { projects, seals, setCard } from '$lib/data';

	const slots = [...projects, setCard];

	let active = $state(0);
	let peek = $state<number | null>(null);
	const shown = $derived(slots[peek ?? active]);

	// the slot crossing the middle of the screen is the one the circle summons
	function summons(node: HTMLElement, index: number) {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				active = index;
				peek = null;
			},
			{ rootMargin: '-50% 0px' }
		);
		observer.observe(node);
		return { destroy: () => observer.disconnect() };
	}
</script>

<section class="relative isolate pt-20 pb-28">
	<div class="dusk absolute inset-0 -z-10">
		<div class="haze smoke size-full"></div>
	</div>

	<div
		id="projects"
		class="mx-auto grid max-w-7xl scroll-mt-24 grid-cols-1 gap-x-12 px-5 sm:px-8 lg:scroll-mt-14 lg:grid-cols-2"
	>
		<div class="lg:sticky lg:top-14 lg:flex lg:h-[calc(100svh-3.5rem)] lg:flex-col lg:self-start">
			<h2 class="font-name text-5xl leading-none font-extrabold sm:text-6xl lg:pt-10">Projects</h2>
			<p class="mt-3 max-w-md text-xl text-mist">
				Cards I actually summoned. One Attribute each: pick a seal to call its card.
			</p>

			<div class="wheel my-14 lg:my-auto" data-attribute={shown.attribute}>
				<div class="turning" style="--turn:{active * -60}deg">
					<SummoningCircle class="size-full" />
					<ul>
						{#each slots as slot, i (slot.name)}
							<li style="--at:{i * 60}deg">
								<a
									href="#summon-{i}"
									class="seal"
									class:lit={i === active}
									class:unsummoned={slot === setCard}
									data-attribute={slot.attribute}
									aria-label="{slot.attribute}: {slot.name}"
									onpointerenter={() => (peek = i)}
									onpointerleave={() => (peek = null)}
									onfocus={() => (peek = i)}
									onblur={() => (peek = null)}
								>
									{seals[slot.attribute]}
								</a>
							</li>
						{/each}
					</ul>
				</div>
				<p class="called" aria-hidden="true">
					<span class="block text-base text-mist">{shown.attribute}</span>
					<span class="block font-name leading-none font-bold">
						{shown.name}
					</span>
				</p>
			</div>
		</div>

		<ol class="space-y-20 lg:pt-10">
			{#each projects as project, i (project.name)}
				<li id="summon-{i}" class="slot" use:summons={i}>
					<DuelCard
						class="mx-auto max-w-[27rem]"
						title={project.name}
						frame="fusion"
						attribute={project.attribute}
						kind={project.kind}
						level={project.level}
						art={project.art}
						body={project.body}
						materials={project.materials}
						atk={project.atk}
						def={project.def}
						href={project.href}
					/>
				</li>
			{/each}
			<li id="summon-{projects.length}" class="slot" use:summons={projects.length}>
				<!-- a set monster lies sideways -->
				<div class="set-card frame mx-auto grid max-w-[34rem] place-items-center overflow-hidden">
					<SummoningCircle class="col-start-1 row-start-1 h-[88%] text-trim" />
				</div>
				<h3 class="mt-5 text-center font-name text-[1.6rem] font-bold">{setCard.name}</h3>
				<p class="text-center text-mist">{setCard.body}</p>
			</li>
		</ol>
	</div>
</section>

<style>
	.dusk {
		background: linear-gradient(transparent, #1d1168 12rem, #2c0f5e 50%, #1d1168 85%, transparent);
	}

	.haze {
		background: linear-gradient(transparent, #4a35d8 14rem, #7a2fb8 50%, #4a35d8 80%, transparent);
	}

	.slot {
		scroll-margin-top: 5.5rem;
	}

	.wheel {
		position: relative;
		--size: min(100vw - 5.5rem, 31rem, 64svh);
		width: var(--size);
		aspect-ratio: 1;
		margin-inline: auto;
		color: color-mix(in srgb, var(--attribute) 62%, white);
		transition: color 0.6s;
	}

	.turning {
		position: absolute;
		inset: 0;
		transform: rotate(var(--turn));
		transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.turning li {
		position: absolute;
		inset: calc(50% - 1.75rem);
		transform: rotate(var(--at)) translateX(calc(var(--size) * 0.44))
			rotate(calc(-1 * (var(--at) + var(--turn))));
		transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.turning .seal {
		width: 3.5rem;
		border: 3px solid var(--color-night);
		font-size: 1.6rem;
		transition: scale 0.3s;
	}

	.turning .seal:hover,
	.turning .seal.lit {
		scale: 1.28;
		border-color: #fff;
	}

	.turning .unsummoned:not(.lit) {
		background: var(--color-night);
		border-color: var(--attribute);
		color: var(--attribute);
	}

	.called {
		position: absolute;
		inset: 30%;
		display: grid;
		place-content: center;
		font-size: max(1rem, calc(var(--size) * 0.05));
		text-align: center;
		color: var(--color-robe);
	}

	.set-card {
		--stock: #231544;
		aspect-ratio: 86 / 59;
	}

	@media (prefers-reduced-motion: reduce) {
		.turning,
		.turning li {
			transition: none;
		}
	}
</style>
