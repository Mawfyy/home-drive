<script lang="ts">
	import type { PageProps } from './$types';
	import FileCard from "$lib/componets/file-card/card.svelte";
	import FolderCard from "$lib/componets/folder-card/folder-card.svelte";
	let { data }: PageProps = $props();

	let crumbs = $derived.by(() => {
		const list = [{ name: 'home', href: '/browse' }];
		let acc = '';
		for (const seg of data.crumbs) {
			acc += '/' + encodeURIComponent(seg);
			list.push({ name: seg, href: '/browse' + acc });
		}
		return list;
	});
</script>

<nav class="mb-6 flex items-center gap-2 text-sm text-muted">
	{#each crumbs as crumb, i}
		{#if i > 0}<span class="text-line">/</span>{/if}
		{#if i === crumbs.length - 1}
			<span class="text-ink font-medium">{crumb.name}</span>
		{:else}
			<a href={crumb.href} class="hover:text-sage-deep transition">{crumb.name}</a>
		{/if}
	{/each}
</nav>

<section class="mb-8 rounded-2xl bg-surface border border-line p-6 flex flex-col gap-6">
	<div>
		<h1 class="text-xl font-semibold mb-4">upload a file</h1>
		<form method="POST" action="/upload" enctype="multipart/form-data" class="flex flex-col sm:flex-row items-stretch gap-3">
			<input type="hidden" name="path" value={data.rel}>
			<input
				type="file"
				name="file"
				class="flex-1 text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-sage/15 file:px-4 file:py-2 file:text-sage-deep file:font-medium file:cursor-pointer"
			/>
			<button
				type="submit"
				class="rounded-lg bg-sage px-5 py-2 text-sm font-medium text-on-sage hover:bg-sage-deep transition cursor-pointer"
			>
				upload
			</button>
		</form>
	</div>

	<div>
		<h2 class="text-sm font-medium text-muted mb-3">new folder</h2>
		<form method="POST" action="/folders" class="flex flex-col sm:flex-row items-stretch gap-3">
			<input type="hidden" name="path" value={data.rel}>
			<input
				type="text"
				name="name"
				required
				placeholder="folder name"
				class="flex-1 rounded-lg border border-line bg-cream px-4 py-2 text-sm text-ink placeholder:text-muted outline-none focus:border-sage transition"
			/>
			<button
				type="submit"
				class="rounded-lg border border-sage px-5 py-2 text-sm font-medium text-sage-deep hover:bg-sage/10 transition cursor-pointer"
			>
				create
			</button>
		</form>
	</div>
</section>

{#if data.folders.length === 0 && data.files.length === 0}
	<p class="text-muted text-center py-16">this folder is empty</p>
{:else}
	<div class="flex flex-col gap-8">
		{#if data.folders.length > 0}
			<ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{#each data.folders as folder}
					<FolderCard name={folder} rel={data.rel} />
				{/each}
			</ul>
		{/if}
		{#if data.files.length > 0}
			<FileCard files={data.files} rel={data.rel} />
		{/if}
	</div>
{/if}
