<script lang="ts">
	import DuelCard from './DuelCard.svelte';
	import LivingCircle from './LivingCircle.svelte';
	import { contacts, profile, projects, seals } from '$lib/data';
	import { noise } from '$lib/utils';

	const menu = [
		{ label: 'Projects', id: 'projects' },
		{ label: 'Experience', id: 'experience' },
		{ label: 'Technologies', id: 'tech' },
		{ label: 'Contact', id: 'contacts' }
	];

	const sparks = Array.from({ length: 22 }, (_, i) => ({
		x: Math.round(noise(i) * 100),
		size: (0.6 + noise(i + 30) * 0.9).toFixed(2),
		time: (7 + noise(i + 60) * 8).toFixed(1),
		delay: (noise(i + 90) * -15).toFixed(1),
		sway: Math.round(noise(i + 120) * 160 - 80)
	}));

	let card: HTMLDialogElement;
	let banner: HTMLUListElement;
	let slide = $state(0);

	let home: HTMLElement;
	let inView = $state(true);

	$effect(() => {
		const observer = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
			// without this, merely touching the edge of the screen counts as visible
			rootMargin: '-1px'
		});
		observer.observe(home);
		return () => observer.disconnect();
	});
</script>

<section
	bind:this={home}
	id="about"
	class:asleep={!inView}
	class="home relative isolate flex min-h-svh flex-col overflow-clip"
>
	<div class="night absolute inset-0 -z-20" aria-hidden="true">
		<div class="flame smoke"></div>
		<div class="flame near smoke"></div>
		<div class="veil absolute inset-0"></div>
		{#each sparks as { x, size, time, delay, sway }, i (i)}
			<i
				class="spark"
				style="left:{x}%; scale:{size}; --sway:{sway}px; animation-duration:{time}s; animation-delay:{delay}s"
			></i>
		{/each}
	</div>

	<div class="stage" aria-hidden="true">
		<div class="circle turn-on-scroll">
			<LivingCircle />
		</div>
		<img src={profile.photo.src} alt="" fetchpriority="high" class="invoker" />
	</div>

	<header class="flex items-start justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-6">
		<button
			type="button"
			onclick={() => card.showModal()}
			class="profile"
			aria-haspopup="dialog"
			aria-label="{profile.handle}, {profile.role}: open my card"
		>
			<span class="avatar"><img src={profile.photo.src} alt="" /></span>
			<span class="text-left">
				<span class="block font-name text-xl leading-none font-extrabold sm:text-2xl">
					{profile.handle}
				</span>
				<span class="mt-1 block text-sm leading-none text-mist max-sm:hidden sm:text-base">
					{profile.role}
				</span>
			</span>
			<svg viewBox="0 0 12 20" class="ml-1 h-4 text-rite" fill="none" aria-hidden="true">
				<path d="m2 2 8 8-8 8" stroke="currentColor" stroke-width="3" />
			</svg>
		</button>

		<ul class="flex gap-1 sm:gap-3">
			{#each contacts as contact (contact.label)}
				<li>
					<a
						href={contact.href}
						target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
						rel="noopener noreferrer"
						class="flex min-h-12 min-w-12 flex-col items-center justify-center gap-1 text-base leading-none hover:text-rite"
					>
						<svg viewBox="0 0 24 24" class="size-6" fill="currentColor" aria-hidden="true">
							<path d={contact.icon.path} />
						</svg>
						<span class="max-sm:sr-only">{contact.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</header>

	<div class="panel px-4 pb-8 sm:px-8 lg:pr-0 lg:pb-10 lg:pl-14">
		<h1 class="name font-name font-extrabold">{profile.name}</h1>
		<p class="mt-2 max-w-[30rem] text-lg leading-snug text-rite sm:text-xl">{profile.tagline}</p>

		<nav class="menu" aria-label="Main menu">
			<ul>
				{#each menu as item (item.id)}
					<li><a href="#{item.id}">{item.label}</a></li>
				{/each}
			</ul>
		</nav>

		<div class="topics">
			<ul
				bind:this={banner}
				onscroll={() => (slide = Math.round(banner.scrollLeft / banner.clientWidth))}
				aria-label="Featured projects"
			>
				{#each projects as project, i (project.name)}
					<li data-attribute={project.attribute}>
						<a href="#summon-{i}">
							<img src={project.art.src} alt="" loading="lazy" decoding="async" />
							<span class="seal w-9 text-lg" aria-hidden="true">{seals[project.attribute]}</span>
							<span class="title">{project.name}</span>
							<span class="ribbon">View card</span>
						</a>
					</li>
				{/each}
			</ul>
			<div class="dots">
				{#each projects as project, i (project.name)}
					<button
						type="button"
						onclick={() => banner.scrollTo({ left: i * banner.clientWidth })}
						aria-label="Show {project.name}"
						aria-current={i === slide}
					></button>
				{/each}
			</div>
		</div>
	</div>
</section>

<dialog bind:this={card} closedby="any" class="card-dialog" aria-label="My card">
	<!-- first in the popup, so opening it on a phone does not scroll past the card -->
	<button
		type="button"
		onclick={() => card.close()}
		class="plate sticky top-0 z-10 mb-3 ml-auto block min-h-12 cursor-pointer bg-robe px-5 text-xl text-ink transition-colors hover:bg-rite lg:absolute lg:top-6 lg:right-6"
	>
		Close
	</button>
	<div class="grid items-center gap-8 lg:grid-cols-[23rem_22rem]">
		<DuelCard
			title="{profile.handle} the Invoker"
			frame="effect"
			attribute="LIGHT"
			kind="{profile.role}/Effect"
			level={4}
			art={profile.photo}
			body={profile.effect}
			atk="2500"
			def="2100"
		/>
		<p class="text-xl leading-relaxed">{profile.bio}</p>
	</div>
</dialog>

<style>
	/* laid out like a game's home screen: menu on the left, the invoker on the right */
	.home {
		--at: 50% 24%;
		--figure: min(44svh, 118vw);
	}

	/* the flame burns behind the invoker and stays dim behind the text */
	.night {
		background: radial-gradient(58rem 46rem at var(--at), #1f3fe0, #131c86 48%, transparent 92%);
	}

	/* an endless animation nobody can see would only drain the battery */
	.asleep :global(*) {
		animation-play-state: paused !important;
	}

	/* two sheets of smoke rising at different speeds; each moves by exactly one 1100px tile, so it loops */
	.flame {
		position: absolute;
		inset: 0 0 -1100px;
		background: var(--color-flame);
		will-change: transform;
		animation: rise 44s linear infinite;
	}

	.near {
		background: #58b4ff;
		opacity: 0.55;
		mask-position: 30% 0;
		animation-duration: 27s;
	}

	/* keeps the smoke dim behind the text */
	.veil {
		background: radial-gradient(
			58rem 48rem at var(--at),
			transparent 25%,
			rgb(10 13 48 / 0.72) 95%
		);
	}

	.spark {
		position: absolute;
		bottom: -1rem;
		width: 4px;
		height: 14px;
		border-radius: 50%;
		background: #eafcff;
		box-shadow: 0 0 10px 2px var(--color-rite);
		opacity: 0;
		will-change: transform;
		animation: spark linear infinite;
	}

	@keyframes rise {
		to {
			transform: translateY(-1100px);
		}
	}

	@keyframes spark {
		12%,
		60% {
			opacity: 0.9;
		}
		100% {
			opacity: 0;
			transform: translate(var(--sway), -95svh);
		}
	}

	.stage {
		position: absolute;
		top: 4.5rem;
		left: 50%;
		z-index: -10;
		width: calc(var(--figure) * 454 / 768);
		height: var(--figure);
		translate: -50% 0;
	}

	.invoker {
		position: relative;
		width: 100%;
		filter: drop-shadow(0 0 14px var(--color-rite));
		mask: linear-gradient(#000 62%, transparent 96%);
		animation: summon 0.9s 0.35s cubic-bezier(0.16, 1, 0.3, 1) backwards;
	}

	.circle {
		--size: calc(var(--figure) * 0.96);
		position: absolute;
		top: calc(46% - var(--size) / 2);
		left: calc(50% - var(--size) / 2);
		width: var(--size);
		height: var(--size);
	}

	.profile {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.35rem 0.9rem 0.35rem 0.4rem;
		border: 2px solid var(--color-trim);
		border-radius: 2.5rem 0.4rem 0.4rem 2.5rem;
		background: rgb(10 13 48 / 0.85);
		cursor: pointer;
		transition: border-color 0.2s;
	}

	.profile:hover {
		border-color: var(--color-rite);
	}

	.avatar {
		width: 3rem;
		aspect-ratio: 1;
		overflow: hidden;
		border: 2px solid var(--color-rite);
		border-radius: 50%;
		background: var(--color-flame);
	}

	.avatar img {
		width: 220%;
		max-width: none;
		margin-left: -53%;
	}

	/* on phones the invoker sinks into the dark behind the menu */
	.panel {
		margin-top: calc(var(--figure) * 0.58);
		padding-top: calc(var(--figure) * 0.16);
		background: linear-gradient(transparent, rgb(10 13 48 / 0.88) calc(var(--figure) * 0.2));
	}

	.name {
		font-size: clamp(2rem, min(3.3vw, 6svh), 3.1rem);
		line-height: 0.95;
		text-wrap: balance;
	}

	.menu {
		margin-top: clamp(0.75rem, 2.4svh, 1.75rem);
	}

	.menu a {
		display: block;
		width: fit-content;
		min-width: min(100%, 21rem);
		padding: 0.16em 1.5rem 0.16em 0.9rem;
		border-left: 5px solid var(--color-rite);
		background: linear-gradient(90deg, var(--color-flame), transparent) no-repeat 0 / 0% 100%;
		font-family: var(--font-name);
		font-size: clamp(1.6rem, 4.2svh, 2.5rem);
		font-weight: 800;
		line-height: 1.15;
		transition:
			background-size 0.35s cubic-bezier(0.16, 1, 0.3, 1),
			padding-left 0.35s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.menu li + li {
		margin-top: 0.4rem;
	}

	.menu li:first-child a {
		font-size: clamp(2.5rem, 7.4svh, 4.5rem);
		line-height: 1;
	}

	.menu a:is(:hover, :focus-visible) {
		background-size: 100% 100%;
		padding-left: 1.5rem;
	}

	.topics {
		width: min(100%, 25rem);
		margin-top: clamp(0.9rem, 2.6svh, 1.75rem);
	}

	.topics ul {
		display: flex;
		overflow-x: auto;
		border: 5px solid;
		border-color: #8d97b8 #59627f #4a5270 #7b86a8;
		scroll-behavior: smooth;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}

	.topics li {
		flex: 0 0 100%;
		scroll-snap-align: start;
	}

	.topics a {
		position: relative;
		display: block;
		height: clamp(7rem, 18svh, 10rem);
		overflow: hidden;
		background: radial-gradient(circle at 70% 40%, var(--attribute), var(--attribute-deep) 80%);
	}

	.topics a:focus-visible {
		outline-offset: -4px;
	}

	.topics img {
		position: absolute;
		top: 14%;
		left: 34%;
		width: 82%;
		max-width: none;
		transform: perspective(700px) rotateY(-22deg) rotateZ(3deg);
		filter: brightness(1.3);
		box-shadow: -12px 14px 20px -6px rgb(0 0 0 / 0.6);
	}

	.topics a::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 1;
		background: linear-gradient(90deg, var(--attribute-deep) 25%, transparent 75%);
	}

	.topics .seal {
		position: absolute;
		top: 0.6rem;
		left: 0.7rem;
		z-index: 2;
	}

	.title {
		position: absolute;
		bottom: 2.5rem;
		left: 0.8rem;
		z-index: 2;
		font-family: var(--font-name);
		font-size: 1.6rem;
		font-weight: 800;
		line-height: 1;
		text-shadow: 0 2px 8px #000;
	}

	.ribbon {
		position: absolute;
		inset: auto 0 0;
		z-index: 2;
		padding: 0.15rem 0.8rem 0.25rem;
		background: linear-gradient(90deg, var(--color-seal) 40%, transparent);
		font-weight: 700;
		color: #fff;
	}

	.dots {
		display: flex;
	}

	/* 24px targets around small marks */
	.dots button {
		display: grid;
		place-items: center;
		width: 1.5rem;
		height: 1.5rem;
		cursor: pointer;
	}

	.dots button::before {
		content: '';
		width: 0.55rem;
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--color-mist);
		opacity: 0.5;
	}

	.dots button[aria-current='true']::before {
		background: var(--color-rite);
		opacity: 1;
		scale: 1.4;
	}

	.card-dialog {
		max-width: none;
		max-height: 100dvh;
		margin: auto;
		overflow: auto;
		padding: 1.5rem;
		background: none;
		color: inherit;
	}

	.card-dialog > div {
		max-width: min(23rem, 100vw - 3rem);
	}

	.card-dialog::backdrop {
		background: rgb(10 13 48 / 0.93);
	}

	.card-dialog[open] {
		animation: summon 0.6s cubic-bezier(0.16, 1, 0.3, 1);
	}

	@media (min-width: 64rem) {
		.home {
			--at: 72% 48%;
			--figure: min(106svh, 74vw);
		}

		/* cut off by the robe's hem below, as if standing behind it */
		.stage {
			top: auto;
			bottom: calc(var(--figure) * -0.14);
			left: 71%;
		}

		.invoker {
			mask: none;
		}

		.circle {
			--size: calc(var(--figure) * 0.92);
			top: calc(43% - var(--size) / 2);
		}

		.panel {
			width: 44rem;
			margin-block: auto;
			padding-top: 1rem;
			background: none;
		}

		.card-dialog > div {
			max-width: none;
		}
	}

	@keyframes summon {
		from {
			opacity: 0;
			filter: brightness(4) blur(14px);
			transform: translateY(3rem) scale(0.9);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.flame,
		.spark,
		.invoker,
		.card-dialog[open] {
			animation: none;
		}
		.menu a {
			transition: none;
		}
		.topics ul {
			scroll-behavior: auto;
		}
	}
</style>
