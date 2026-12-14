<script lang="ts">
	import DuelCard from './DuelCard.svelte';
	import { projects } from '$lib/data';
</script>

<section id="projects" class="mx-auto mt-24 w-5/6 max-w-5xl scroll-mt-24">
	<header class="text-center">
		<div class="flex flex-wrap items-center justify-center gap-3">
			<h2 class="font-orbitron text-2xl font-bold text-ink">Projects</h2>
			<span class="zone-chip">Extra Deck</span>
		</div>
		<p class="mt-2 font-grotesk text-sm text-muted">Cards I actually summoned.</p>
	</header>

	<div class="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
		{#each projects as project (project.name)}
			<DuelCard
				class="mx-auto h-full max-w-sm"
				title={project.name}
				attribute={project.attribute}
				kind={project.kind}
				level={project.level}
				glyph={project.glyph}
				art={project.art}
				body={project.body}
				materials={project.materials}
				atk={project.atk}
				def={project.def}
				href={project.href}
				faceDown={project.faceDown}
			/>
		{/each}
	</div>
</section>
