<script lang="ts">
	import {
		siReact,
		siGo,
		siSvelte,
		siTailwindcss,
		siHtml5,
		siCss,
		siJavascript,
		siCplusplus,
		siPostgresql,
		siGit,
		siNodedotjs,
		siTypescript,
		siDocker,
		siRedis,
		siVite,
		siPython,
		siFastapi,
		siSupabase,
		siMongodb,
		siApachespark,
		siApachehadoop
	} from 'simple-icons';

	const deck = [
		{ icon: siReact, pct: 45 },
		{ icon: siGo, pct: 82 },
		{ icon: siSvelte, pct: 70 },
		{ icon: siTailwindcss, pct: 80 },
		{ icon: siHtml5, pct: 85 },
		{ icon: siCss, pct: 50 },
		{ icon: siJavascript, pct: 72 },
		{ icon: siCplusplus, pct: 86 },
		{ icon: siPostgresql, pct: 87 },
		{ icon: siGit, pct: 80 }
	];

	const sideDeck = [
		{ icon: siNodedotjs, pct: 15 },
		{ icon: siTypescript, pct: 35 },
		{ icon: siDocker, pct: 60 },
		{ icon: siRedis, pct: 5 },
		{ icon: siVite, pct: 60 },
		{ icon: siPython, pct: 55 },
		{ icon: siFastapi, pct: 45 },
		{ icon: siSupabase, pct: 40 },
		{ icon: siMongodb, pct: 40 },
		{ icon: siApachespark, pct: 30 },
		{ icon: siApachehadoop, pct: 25 }
	];
</script>

{#snippet deckSection(title: string, chip: string, blurb: string, cols: string, items: typeof deck)}
	<section class="mx-auto mt-20 max-w-4xl px-5">
		<header class="text-center">
			<div class="flex flex-wrap items-center justify-center gap-3">
				<h2 class="font-orbitron text-2xl font-bold text-ink">{title}</h2>
				<span class="zone-chip">{chip}</span>
			</div>
			<p class="mx-auto mt-2 max-w-md font-grotesk text-muted">{blurb}</p>
		</header>

		<div class="mt-8 grid gap-x-6 gap-y-10 justify-items-center {cols}">
			{#each items as { icon, pct } (icon.slug)}
				<div class="group flex w-24 flex-col items-center gap-3" style="color: #{icon.hex}" title={icon.title}>
					<div class="flex size-16 cursor-pointer items-center justify-center transition-transform hover:scale-110">
						<svg role="img" viewBox="0 0 24 24" aria-label={icon.title} fill="currentColor" class="size-16">
							<path d={icon.path} />
						</svg>
					</div>
					<div class="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
						<div class="h-full rounded-full bg-current" style="width: {pct}%"></div>
					</div>
				</div>
			{/each}
		</div>
	</section>
{/snippet}

{@render deckSection(
	'Technologies',
	'Deck List',
	'Tools I actually run, and how often I reach for them.',
	'grid-cols-2 md:grid-cols-5',
	deck
)}

{@render deckSection(
	'Currently Learning',
	'Side Deck',
	'Tools I am still leveling up, one duel at a time.',
	'grid-cols-2 md:grid-cols-4',
	sideDeck
)}
