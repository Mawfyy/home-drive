<script lang="ts">
	import './layout.css';
	import "../app.css";
	let { children } = $props();
</script>

<div class="flex flex-col min-h-screen bg-cream text-ink">
	<header class="sticky top-0 z-10 bg-cream/90 backdrop-blur border-b border-line">
		<nav class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
			<a href="/" class="text-lg font-semibold tracking-tight">home drive</a>
			<a href="/about" class="text-sm text-muted hover:text-sage-deep transition">about</a>
		</nav>
	</header>

	<main class="grow mx-auto w-full max-w-6xl px-4 py-8">
		{@render children()}
	</main>

	<footer class="text-center p-6 text-xs text-muted">
		made with love by mawfy
	</footer>
</div>
