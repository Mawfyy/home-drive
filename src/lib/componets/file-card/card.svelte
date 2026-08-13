<script lang="ts">
	import file_preview from '../../assets/file-preview.png';

	let { files, rel = '' } = $props();

	const PREVIEWABLE = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];

	const href = (name: string, suffix = '') => {
		const parts = [rel, name].filter(Boolean).map(encodeURIComponent);
		return `/files/${parts.join('/')}${suffix}`;
	};

	function previewSrc(name: string, type: string) {
		return PREVIEWABLE.includes(type.toLowerCase()) ? href(name) : file_preview;
	}

	function download(name: string) {
		window.location.href = href(name, '?download=1');
	}

	async function remove(name: string) {
		if (!confirm(`Delete "${name}"?`)) return;
		await fetch(href(name), { method: 'DELETE' });
		location.reload();
	}
</script>

<ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
	{#each files as file}
		<li class="group relative flex flex-col rounded-2xl bg-surface border border-line shadow-sm overflow-hidden transition hover:shadow-md hover:border-sage/50">
			{#if PREVIEWABLE.includes(file.type.toLowerCase())}
				<button
					class="w-full cursor-pointer"
					onclick={() => download(file.name)}
					aria-label={`Download ${file.name}`}
				>
					<img
						class="w-full aspect-video object-contain p-4 bg-[#f1ede3]"
						src={previewSrc(file.name, file.type)}
						alt={file.name}
						loading="lazy"
					/>
				</button>
			{:else}
				<button
					class="w-full cursor-pointer"
					onclick={() => download(file.name)}
					aria-label={`Download ${file.name}`}
				>
					<img class="w-full aspect-video object-contain p-4 bg-[#f1ede3]" src={file_preview} alt="" />
				</button>
			{/if}

			<div class="flex items-center justify-between gap-2 px-4 pb-4 pt-1">
				<span class="font-medium text-sm text-ink break-all">{file.name}</span>
				<button
					class="shrink-0 p-1.5 rounded-lg text-muted hover:text-[#a0503c] hover:bg-[#a0503c]/10 transition"
					onclick={() => remove(file.name)}
					title="Delete"
					aria-label={`Delete ${file.name}`}
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M3 6h18" />
						<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
						<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
						<path d="M10 11v6M14 11v6" />
					</svg>
				</button>
			</div>
		</li>
	{/each}
</ul>
