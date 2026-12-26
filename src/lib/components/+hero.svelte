<script lang="ts">
	import { Github, Mail } from 'lucide-svelte';
	import DuelCard from './DuelCard.svelte';
	import SummoningCircle from './SummoningCircle.svelte';
	import { profile } from '$lib/data';

	let showMore = $state(false);
</script>

<section id="about" class="relative isolate scroll-mt-16 overflow-clip">
	<div class="night absolute inset-0 -z-20">
		<div class="flame smoke size-full"></div>
	</div>

	<div
		class="mx-auto grid min-h-[calc(100svh-3.75rem)] max-w-7xl grid-cols-1 items-center gap-x-10 gap-y-16 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_1fr]"
	>
		<div>
			<h1
				class="font-name text-[clamp(2.9rem,7.2vw,5.9rem)] leading-[0.88] font-extrabold tracking-[-0.02em]"
			>
				{#each profile.name.split(' ') as word (word)}
					<span class="block">{word}</span>
				{/each}
			</h1>

			<p class="mt-7 max-w-[26rem] text-2xl leading-snug text-balance text-rite">
				{profile.tagline}
			</p>

			<div class="mt-5 max-w-[26rem] space-y-3 text-lg leading-relaxed text-mist">
				<p>{profile.bio[0]}</p>
				{#if showMore}
					{#each profile.bio.slice(1) as paragraph (paragraph)}
						<p>{paragraph}</p>
					{/each}
				{/if}
			</div>

			<div class="mt-7 flex flex-wrap items-center gap-3">
				{#each profile.links as link (link.href)}
					<a
						href={link.href}
						target={link.href.startsWith('mailto:') ? undefined : '_blank'}
						rel="noopener noreferrer"
						class="plate flex min-h-12 items-center gap-2.5 bg-robe px-4 text-xl text-ink transition-colors hover:bg-rite"
					>
						{#if link.label === 'GitHub'}
							<Github size={20} aria-hidden="true" />
						{:else}
							<Mail size={20} aria-hidden="true" />
						{/if}
						{link.label}
					</a>
				{/each}
				<button
					type="button"
					onclick={() => (showMore = !showMore)}
					class="min-h-12 cursor-pointer px-1 font-name text-xl font-bold text-robe underline decoration-trim decoration-2 underline-offset-6 hover:text-rite"
					aria-expanded={showMore}
				>
					{showMore ? 'Collapse' : 'Read more'}
				</button>
			</div>
		</div>

		<div class="relative mx-auto w-full max-w-[23rem]">
			<div class="circle turn-on-scroll absolute -z-10">
				<SummoningCircle class="size-full" />
			</div>
			<div class="summon">
				<DuelCard
					title="{profile.handle} the Invoker"
					frame="effect"
					attribute="LIGHT"
					kind="{profile.role}/Effect"
					level={4}
					art={profile.photo}
					body={profile.effect}
					atk="2500"
					def="2100"
				/>
			</div>
		</div>
	</div>
</section>

<style>
	/* the flame burns around the card and stays dim behind the text */
	.night {
		--card-at: 50% 78%;
		background: radial-gradient(
			58rem 46rem at var(--card-at),
			#1f3fe0,
			#131c86 48%,
			transparent 92%
		);
	}

	.flame {
		background: radial-gradient(
			46rem 40rem at var(--card-at),
			#7fe0ff,
			var(--color-flame) 55%,
			#2338b8 100%
		);
	}

	@media (min-width: 64rem) {
		.night {
			--card-at: 74% 50%;
		}
	}

	.circle {
		--size: 46rem;
		top: calc(50% - var(--size) / 2);
		left: calc(50% - var(--size) / 2);
		width: var(--size);
		height: var(--size);
		color: var(--color-rite);
	}

	@media (min-width: 64rem) {
		.circle {
			--size: clamp(34rem, 58vw, 56rem);
		}
	}

	.summon {
		animation: summon 0.9s 0.35s cubic-bezier(0.16, 1, 0.3, 1) backwards;
	}

	@keyframes summon {
		from {
			opacity: 0;
			filter: brightness(4) blur(14px);
			transform: translateY(3rem) scale(0.86);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.summon {
			animation: none;
		}
	}
</style>
