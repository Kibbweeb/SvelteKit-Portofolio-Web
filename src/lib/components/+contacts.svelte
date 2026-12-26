<script lang="ts">
	import { siGmail, siGithub, siInstagram } from 'simple-icons';
	import { contacts } from '$lib/data';

	const icons = { mail: siGmail, github: siGithub, instagram: siInstagram };

	const arrows = [
		{ x: 0, y: 0, turn: -45 },
		{ x: 50, y: 0, turn: 0 },
		{ x: 100, y: 0, turn: 45 },
		{ x: 0, y: 50, turn: -90 },
		{ x: 100, y: 50, turn: 90 },
		{ x: 0, y: 100, turn: -135, lit: true },
		{ x: 50, y: 100, turn: 180, lit: true },
		{ x: 100, y: 100, turn: 135, lit: true }
	];
</script>

<section id="contacts" class="scroll-mt-20 px-5 pt-10 pb-28 sm:px-8">
	<div class="link-card frame frame-link mx-auto max-w-5xl p-4 sm:p-8">
		<div class="window relative">
			<div class="storm absolute inset-0 overflow-hidden">
				<svg viewBox="0 0 900 330" preserveAspectRatio="none" aria-hidden="true">
					<g fill="none" stroke="#ff3a22" stroke-width="3" stroke-linejoin="bevel">
						<path
							d="M96-5 122 48 104 74 151 122 137 168 176 206 158 262 189 335M151 122 208 141 226 188M158 262 118 290"
						/>
						<path d="M285-5 262 36 291 66 270 96" stroke-width="2" />
						<path d="M640-5 662 40 636 82 684 118 668 160 703 190" stroke-width="2" />
						<path
							d="M806-5 778 52 802 90 754 146 779 190 741 238 764 286 738 335M754 146 700 158M779 190 838 214 850 262"
						/>
					</g>
				</svg>
			</div>
			{#each arrows as { x, y, turn, lit } (turn)}
				<svg
					class="arrow"
					viewBox="0 0 60 34"
					style="left:{x}%; top:{y}%; rotate:{turn}deg"
					aria-hidden="true"
				>
					<path
						d="M30 3 57 31H3Z"
						fill={lit ? '#e8321c' : '#0b1233'}
						stroke={lit ? '#fff' : '#8d97b8'}
						stroke-width="4"
					/>
				</svg>
			{/each}
			<div class="relative px-2 py-16 text-center text-robe sm:py-24">
				<h2 class="font-name text-4xl leading-none font-extrabold min-[380px]:text-5xl sm:text-8xl">
					Contact
				</h2>
				<p class="mt-3 text-2xl">Open a channel.</p>
			</div>
		</div>

		<div class="textbox mt-9 px-2 pt-2 pb-1 sm:px-3">
			<ul class="grid sm:grid-cols-3">
				{#each contacts as contact (contact.label)}
					<li>
						<a
							href={contact.href}
							target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
							rel="noopener noreferrer"
							class="flex h-full items-center gap-3 px-1 py-3 transition-colors hover:bg-ink hover:text-robe sm:flex-col sm:gap-1 sm:py-5 sm:text-center"
						>
							<svg
								viewBox="0 0 24 24"
								class="size-7 shrink-0"
								fill="currentColor"
								aria-hidden="true"
							>
								<path d={icons[contact.icon].path} />
							</svg>
							<span class="min-w-0">
								<span class="block font-name text-2xl leading-tight font-bold">{contact.label}</span
								>
								<span class="block text-base wrap-anywhere">{contact.value}</span>
							</span>
						</a>
					</li>
				{/each}
			</ul>
			<p class="border-t-2 border-ink text-right text-xl font-extrabold lining-nums">
				LINK-{contacts.length}
			</p>
		</div>
	</div>
</section>

<style>
	.link-card {
		background:
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='84' height='146'%3E%3Cpath d='M42 1 83 25V73L42 97 1 73V25ZM42 97V146M1 73-41 97M83 73 125 97' fill='none' stroke='%2379c4f5' stroke-opacity='.4' stroke-width='2'/%3E%3C/svg%3E"),
			var(--stock);
	}

	.window {
		margin: 14px;
		border: 6px solid;
		border-color: #8d97b8 #59627f #4a5270 #7b86a8;
	}

	.storm {
		background: radial-gradient(ellipse at 50% 60%, #5c0f0c, #1d0506 70%);
	}

	.storm svg {
		width: 100%;
		height: 100%;
	}

	.storm path {
		vector-effect: non-scaling-stroke;
	}

	.arrow {
		position: absolute;
		z-index: 1;
		width: clamp(2.6rem, 7vw, 4.2rem);
		translate: -50% -50%;
	}
</style>
