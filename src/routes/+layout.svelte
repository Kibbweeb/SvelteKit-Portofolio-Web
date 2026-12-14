<script lang="ts">
	import './layout.css';
	import Motes from '$lib/components/+motes.svelte';
	import Navbar from '$lib/components/+navbar.svelte';
	import Footer from '$lib/components/+footer.svelte';

	let { children } = $props();
</script>

<div class="relative min-h-screen bg-void">
	<div class="pointer-events-none absolute inset-0 z-0 overflow-hidden">
		<div class="absolute top-[8rem] left-1/2 size-[58rem] -translate-x-1/2">
			<div class="sigil-ring size-full opacity-30"></div>
		</div>
		<Motes number={26} class="opacity-50 shadow-[0_0_8px_1px_rgba(184,244,255,0.6)]" />
	</div>

	<div class="relative z-10">
		<Navbar />
		<main>
			{@render children()}
		</main>
		<Footer />
	</div>
</div>
