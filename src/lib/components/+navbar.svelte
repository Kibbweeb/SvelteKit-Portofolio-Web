<script lang="ts">
	const zones = [
		{ label: 'Duelist', id: 'about' },
		{ label: 'Duel Log', id: 'experience' },
		{ label: 'Materials', id: 'tech' },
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

{#snippet links(itemClass: string)}
	{#each zones as zone (zone.id)}
		<li>
			<a
				href="#{zone.id}"
				onclick={(e) => go(e, zone.id)}
				class="block font-name text-lg font-bold text-robe decoration-trim decoration-2 underline-offset-8 hover:text-rite hover:underline {itemClass}"
			>
				{zone.label}
			</a>
		</li>
	{/each}
{/snippet}

<nav class="sticky top-0 z-50 border-b-2 border-trim bg-night" aria-label="Sections">
	<div class="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
		<a href="/" class="py-2.5 font-name text-2xl font-extrabold hover:text-rite">Kibbweeb</a>

		<ul class="hidden items-center lg:flex">
			{@render links('px-4 py-3')}
		</ul>

		<button
			type="button"
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			class="-mr-2 cursor-pointer p-2 hover:text-rite lg:hidden"
			aria-label="Toggle menu"
			aria-expanded={mobileMenuOpen}
		>
			<svg class="size-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path
					stroke-width="2.5"
					d={mobileMenuOpen ? 'M6 18 18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
				/>
			</svg>
		</button>
	</div>

	{#if mobileMenuOpen}
		<ul class="border-t border-trim/40 px-5 py-2 sm:px-8 lg:hidden">
			{@render links('py-3')}
		</ul>
	{/if}
</nav>
