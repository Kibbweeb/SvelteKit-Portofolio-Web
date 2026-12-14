<script lang="ts">
	import { experience } from '$lib/data';
</script>

<section id="experience" class="mx-auto mt-24 w-5/6 max-w-4xl scroll-mt-24">
	<header class="text-center">
		<div class="flex flex-wrap items-center justify-center gap-3">
			<h2 class="font-orbitron text-2xl font-bold text-ink">Experience</h2>
			<span class="zone-chip">Duel Log</span>
		</div>
		<p class="mt-2 font-grotesk text-sm text-muted">Four turns played so far.</p>
	</header>

	<ol class="relative mx-auto mt-10 max-w-xl border-l border-sigil/25 pl-6">
		{#each experience as entry (entry.log)}
			<li class="relative pb-8 last:pb-0">
				<span
					class="absolute top-2 -left-[29px] size-2.5 rotate-45 border border-sigil bg-void"
					aria-hidden="true"
				></span>

				<div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
					<span class="font-mono text-[10px] text-brass">LOG {entry.log}</span>
					<span
						class="rounded-sm border border-brass/30 px-1.5 font-mono text-[9px] tracking-widest text-brass/80 uppercase"
					>
						{entry.tag}
					</span>
					<span class="font-mono text-[10px] text-muted">{entry.period}</span>
				</div>

				<h3 class="mt-1 font-orbitron text-lg text-ink">{entry.title}</h3>
				<p class="mt-1 font-grotesk text-sm text-muted">{entry.detail}</p>
			</li>
		{/each}
	</ol>
</section>
