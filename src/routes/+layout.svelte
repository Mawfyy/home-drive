<script lang="ts">
	import './layout.css';
	import "../app.css";
	let { children } = $props();

	let dark = $state(false);

	function applyTheme() {
		dark = !dark;
		if (dark) {
			document.documentElement.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		} else {
			document.documentElement.classList.remove('dark');
			localStorage.setItem('theme', 'light');
		}
	}

	$effect(() => {
		dark = document.documentElement.classList.contains('dark');
	});
</script>

<div class="flex flex-col min-h-screen bg-cream text-ink transition-colors">
	<header class="sticky top-0 z-10 bg-cream/90 backdrop-blur border-b border-line">
		<nav class="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
			<a href="/" class="text-lg font-semibold tracking-tight">home drive</a>
			<div class="flex items-center gap-4">
				<a href="/about" class="text-sm text-muted hover:text-sage-deep transition">about</a>
				<button
					class="p-1.5 rounded-lg text-muted hover:text-sage-deep hover:bg-sage/10 transition cursor-pointer"
					onclick={applyTheme}
					title={dark ? 'Light mode' : 'Dark mode'}
					aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
				>
					{#if dark}
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<circle cx="12" cy="12" r="4" />
							<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
						</svg>
					{:else}
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
						</svg>
					{/if}
				</button>
			</div>
		</nav>
	</header>

	<main class="grow mx-auto w-full max-w-6xl px-4 py-8">
		{@render children()}
	</main>

	<footer class="text-center p-6 text-xs text-muted">
		made with love by mawfy
	</footer>
</div>
