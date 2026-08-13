<script lang="ts">
	import type { PageProps } from './$types';
	import FileCard from "$lib/componets/file-card/card.svelte";
	let { data }: PageProps = $props();
</script>

<section class="mb-8 rounded-2xl bg-surface border border-line p-6">
	<h1 class="text-xl font-semibold mb-4">upload a file</h1>
	<form method="POST" action="/upload" enctype="multipart/form-data" class="flex flex-col sm:flex-row items-stretch gap-3">
		<input
			type="file"
			name="file"
			class="flex-1 text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-sage/15 file:px-4 file:py-2 file:text-sage-deep file:font-medium file:cursor-pointer"
		/>
		<button
			type="submit"
			class="rounded-lg bg-sage px-5 py-2 text-sm font-medium text-white hover:bg-sage-deep transition cursor-pointer"
		>
			upload
		</button>
	</form>
</section>

{#if data.files.length === 0}
	<p class="text-muted text-center py-16">nothing here yet — upload your first file above</p>
{:else}
	<FileCard files={data.files} />
{/if}
