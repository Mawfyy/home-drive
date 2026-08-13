import path from 'node:path';
import { redirect, type RequestHandler } from '@sveltejs/kit';
import fs from 'fs/promises';
import { safeResolve } from '$lib/server/files';

async function uniqueDir(dir: string, name: string): Promise<string> {
	let candidate = name;
	let i = 1;
	while (true) {
		try {
			await fs.mkdir(path.join(dir, candidate));
			return path.join(dir, candidate);
		} catch {
			candidate = `${name} (${i})`;
			i++;
		}
	}
}

export const POST: RequestHandler = async ({ request }) => {
	const data = await request.formData();
	const name = (data.get('name') ?? '').toString().trim();
	const rel = (data.get('path') ?? '').toString();
	if (!name) return new Response('Folder name is required', { status: 400 });

	const dir = safeResolve(rel);
	await uniqueDir(dir, path.basename(name));
	throw redirect(303, '/browse' + (rel ? '/' + rel.split('/').map(encodeURIComponent).join('/') : ''));
};
