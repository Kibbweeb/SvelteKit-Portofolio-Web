<script lang="ts">
	import { Github, Mail } from 'lucide-svelte';
	import DuelCard from './DuelCard.svelte';
	import { profile } from '$lib/data';

	let showMore = $state(false);
</script>

<section id="about" class="mx-auto mt-16 w-5/6 max-w-6xl scroll-mt-24">
	<div class="grid items-center gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
		<DuelCard
			class="mx-auto w-[280px] sm:w-[300px]"
			title={profile.name}
			attribute="LIGHT"
			kind="Duelist / Effect"
			level={4}
			art={profile.photo}
			glyph="ASI"
			body={profile.role}
			atk="2500"
			def="2100"
		/>

		<div class="text-center lg:text-left">
			<h1 class="font-orbitron text-4xl font-bold tracking-tight text-ink sm:text-5xl">
				{profile.name}
			</h1>

			<p class="mt-4 inline-block bg-graffiti/10 px-3 py-2 font-mono text-sm text-ink">
				{profile.tagline}
			</p>

			<div class="mx-auto mt-6 max-w-lg space-y-3 font-grotesk text-sm leading-relaxed text-muted lg:mx-0">
				<p>{profile.bio[0]}</p>
				{#if showMore}
					{#each profile.bio.slice(1) as paragraph}
						<p>{paragraph}</p>
					{/each}
				{/if}
			</div>

			<button
				type="button"
				onclick={() => (showMore = !showMore)}
				class="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-brass transition-colors hover:text-sigil"
				aria-expanded={showMore}
			>
				{showMore ? '— Collapse' : '+ Read More'}
			</button>

			<div class="mt-6 flex items-center justify-center gap-3 lg:justify-start">
				{#each profile.links as link (link.href)}
					<a
						href={link.href}
						target={link.href.startsWith('mailto:') ? undefined : '_blank'}
						rel="noopener noreferrer"
						aria-label={link.label}
						class="grid size-10 place-items-center rounded-md border border-brass/30 text-ink transition-colors hover:border-sigil hover:text-sigil"
					>
						{#if link.label === 'GitHub'}
							<Github size={18} />
						{:else}
							<Mail size={18} />
						{/if}
					</a>
				{/each}
			</div>
		</div>
	</div>
</section>
