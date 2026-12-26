<script lang="ts">
	import SummoningCircle from './SummoningCircle.svelte';
	import { experience } from '$lib/data';

	const education = experience.filter((entry) => entry.tag === 'Education');
	const awards = experience.filter((entry) => entry.tag !== 'Education');
</script>

{#snippet record(entry: (typeof experience)[number])}
	<li>
		<p class="font-bold text-seal lining-nums">{entry.period}</p>
		<h3 class="font-name text-[1.7rem] leading-tight font-bold">{entry.title}</h3>
		<p class="mt-0.5 text-lg">{entry.detail}</p>
	</li>
{/snippet}

<!-- the ivory robe: stepped hem above and below, one open spread between -->
<section id="experience" class="relative isolate scroll-mt-14 overflow-clip bg-robe text-ink">
	<div class="hem relative -mb-6"></div>
	<SummoningCircle
		class="absolute top-1/2 -right-60 -z-10 w-[30rem] -translate-y-1/2 text-trim/60 max-xl:hidden"
	/>
	<div class="spread mx-auto grid max-w-6xl gap-y-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-24">
		<div class="md:pr-16">
			<h2 class="font-name text-5xl leading-none font-extrabold sm:text-6xl">Experience</h2>
			<p class="mt-3 text-xl">Four turns played so far.</p>
			<ul class="mt-12">
				{#each education as entry (entry.title)}
					{@render record(entry)}
				{/each}
			</ul>
		</div>
		<div class="md:pl-16">
			<ul class="space-y-9">
				{#each awards as entry (entry.title)}
					{@render record(entry)}
				{/each}
			</ul>
		</div>
	</div>
	<div class="hem relative -mt-6 rotate-180"></div>
</section>

<style>
	.hem {
		height: 44px;
		background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='44'%3E%3Cpath d='M-9-9V18H60V32H100V24H140V32H180V18H249V-9Z' fill='%23b8a660' stroke='%23120f1a' stroke-width='5'/%3E%3Cpath d='M0 7H72V20H92V12H148V20H168V7H240' fill='none' stroke='%23120f1a' stroke-width='2.5'/%3E%3C/svg%3E")
			center top / 240px 44px repeat-x;
	}

	@media (min-width: 48rem) {
		.spread {
			background: linear-gradient(
				90deg,
				transparent 42%,
				rgb(74 56 24 / 0.2) 49.9%,
				rgb(74 56 24 / 0.32) 50%,
				rgb(74 56 24 / 0.1) 50.1%,
				transparent 56%
			);
		}
	}
</style>
