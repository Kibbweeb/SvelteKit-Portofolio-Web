<script lang="ts">
	const zones = [
		{ label: 'Duelist', id: 'about' },
		{ label: 'Duel Log', id: 'experience' },
		{ label: 'Extra Deck', id: 'projects' },
		{ label: 'Invoke', id: 'contacts' }
	];

	let mobileMenuOpen = $state(false);

	function go(event: MouseEvent, id: string) {
		event.preventDefault();
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
		mobileMenuOpen = false;
	}
</script>

<nav
	class="sticky top-0 z-50 w-full border-b border-brass/20 bg-void/85 backdrop-blur-md"
	aria-label="Sections"
>
	<div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-4 py-3">
		<a href="/" class="font-orbitron text-lg font-bold tracking-wide text-ink">
			KIBBWEEB<span class="text-graffiti">.</span>
		</a>

		<ul class="hidden items-center gap-2 lg:flex">
			{#each zones as zone (zone.id)}
				<li>
					<a
						href="#{zone.id}"
						onclick={(e) => go(e, zone.id)}
						class="block rounded-sm border border-transparent px-3 py-1.5 font-mono text-[11px] tracking-[0.15em] text-muted uppercase transition-colors hover:border-brass/40 hover:text-ink"
					>
						{zone.label}
					</a>
				</li>
			{/each}
		</ul>

		<button
			type="button"
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			class="p-2 text-ink transition-colors hover:text-sigil lg:hidden"
			aria-label="Toggle menu"
			aria-expanded={mobileMenuOpen}
		>
			<svg class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				{#if mobileMenuOpen}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 18 6M6 6l12 12" />
				{:else}
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
				{/if}
			</svg>
		</button>
	</div>

	{#if mobileMenuOpen}
		<ul class="border-t border-brass/20 px-4 py-3 lg:hidden">
			{#each zones as zone (zone.id)}
				<li>
					<a
						href="#{zone.id}"
						onclick={(e) => go(e, zone.id)}
						class="block py-2 font-mono text-[11px] tracking-[0.15em] text-muted uppercase hover:text-ink"
					>
						{zone.label}
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</nav>
