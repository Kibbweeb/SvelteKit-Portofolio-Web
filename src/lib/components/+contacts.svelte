<script lang="ts">
	import { siGmail, siGithub, siInstagram } from 'simple-icons';
	import { contacts } from '$lib/data';

	const icons = {
		mail: { hex: siGmail.hex, path: siGmail.path },
		// GitHub's brand mark is near-black; on the dark plate it needs to be light
		github: { hex: 'e6edf7', path: siGithub.path },
		instagram: { hex: siInstagram.hex, path: siInstagram.path }
	};
</script>

<section id="contacts" class="relative mx-auto mt-24 w-5/6 max-w-4xl scroll-mt-24 pb-10">
	<div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
		<div
			class="sigil-ring absolute top-1/2 left-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 opacity-30"
		></div>
	</div>

	<header class="text-center">
		<div class="flex flex-wrap items-center justify-center gap-3">
			<h2 class="font-orbitron text-2xl font-bold text-ink">Contact</h2>
			<span class="zone-chip">Invocation</span>
		</div>
		<p class="mt-2 font-grotesk text-sm text-muted">Open a channel.</p>
	</header>

	<ul class="mt-10 grid gap-4 sm:grid-cols-3">
		{#each contacts as contact (contact.label)}
			<li>
				<a
					href={contact.href}
					target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
					rel="noopener noreferrer"
					class="group flex h-full flex-col items-center gap-3 rounded-md border border-brass/25 bg-obsidian p-5 text-center transition-colors hover:border-sigil/70"
				>
					<span
						class="grid size-10 place-items-center rounded-md border border-brass/30 transition-transform group-hover:-translate-y-0.5"
						style="color: #{icons[contact.icon].hex}"
					>
						<svg
							role="img"
							viewBox="0 0 24 24"
							aria-label={contact.label}
							class="size-5"
							fill="currentColor"
						>
							<path d={icons[contact.icon].path} />
						</svg>
					</span>

					<span class="font-orbitron text-sm text-ink">{contact.label}</span>
					<span class="font-mono text-[10px] break-all text-muted">{contact.value}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>
