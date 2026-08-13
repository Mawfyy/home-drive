<script lang="ts">
	let { name, rel } = $props();

	const href = $derived('/browse/' + [rel, name].filter(Boolean).map(encodeURIComponent).join('/'));
</script>

<li>
	<a
		href={href}
		class="group flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface border border-line shadow-sm px-4 py-6 transition hover:shadow-md hover:border-sage/50"
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="40"
			height="40"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="text-sage transition group-hover:text-sage-deep"
		>
			<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
		</svg>
		<span class="text-sm text-ink break-all text-center">{name}</span>
	</a>
</li>
