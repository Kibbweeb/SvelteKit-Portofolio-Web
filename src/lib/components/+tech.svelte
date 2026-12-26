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

{#snippet materials(title: string, blurb: string, items: typeof deck)}
	<div class="textbox p-4 sm:p-6">
		<h3 class="font-name text-3xl leading-none font-extrabold">{title}</h3>
		<p class="mt-1.5">{blurb}</p>
		<ul class="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
			{#each items as { icon, pct } (icon.slug)}
				<li class="flex items-center gap-3">
					<svg viewBox="0 0 24 24" class="size-7 shrink-0" fill="currentColor" aria-hidden="true">
						<path d={icon.path} />
					</svg>
					<div class="flex-1">
						<p class="text-lg leading-tight font-bold">{icon.title}</p>
						<div
							class="mt-1 h-2 border border-ink bg-white/50"
							role="meter"
							aria-label={icon.title}
							aria-valuenow={pct}
							aria-valuemin="0"
							aria-valuemax="100"
						>
							<div class="h-full bg-(--stock)" style="width: {pct}%"></div>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
{/snippet}

<section id="tech" class="scroll-mt-14 px-5 pt-28 sm:px-8">
	<div class="frame frame-spell mx-auto max-w-6xl p-3 sm:p-5">
		<header class="plate flex items-center justify-between gap-3 py-1.5 pr-2 pl-4 text-white">
			<h2 class="text-[clamp(1.35rem,7vw,3rem)] font-extrabold">Technologies</h2>
			<span class="seal w-9 text-lg sm:w-14 sm:text-3xl" data-attribute="SPELL" aria-hidden="true">
				魔
			</span>
		</header>
		<p class="px-3 py-2 text-right font-name text-2xl font-extrabold text-white">[Spell Card]</p>
		<div class="grid gap-4 lg:grid-cols-2">
			{@render materials(
				'Main Deck',
				'Tools I actually run, and how often I reach for them.',
				deck
			)}
			{@render materials(
				'Currently Learning',
				'Tools I am still leveling up, one duel at a time.',
				sideDeck
			)}
		</div>
	</div>
</section>
