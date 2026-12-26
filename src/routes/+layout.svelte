<script lang="ts">
	import './layout.css';
	import Navbar from '$lib/components/+navbar.svelte';
	import Footer from '$lib/components/+footer.svelte';

	let { children } = $props();
</script>

<Navbar />
<main class="overflow-x-clip">
	{@render children()}
</main>
<Footer />
