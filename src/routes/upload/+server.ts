import path from 'node:path';
import { json, redirect, type RequestHandler } from '@sveltejs/kit';
import fs from 'fs/promises';
import { safeResolve } from '$lib/server/files';

async function uniquePath(dir: string, name: string): Promise<string> {
	const { base, ext } = path.parse(name);
	let candidate = name;
	let i = 1;
	while (true) {
		try {
			await fs.access(path.join(dir, candidate));
		} catch {
			return path.join(dir, candidate);
		}
		candidate = `${base} (${i})${ext}`;
		i++;
	}
}

export const POST: RequestHandler = async ({ request }) => {
	const data = await request.formData();
	const file = data.get("file");
	if (!file || !(file instanceof File) || file.size === 0) {
		return json({ error: 'No file provided' }, { status: 400 });
	}
	const rel = (data.get('path') ?? '').toString();
	const dir = safeResolve(rel);
	const targetPath = await uniquePath(dir, path.basename(file.name));
	const arrayBuffer = await file.arrayBuffer();
	const buffer = Buffer.from(arrayBuffer);
	await fs.writeFile(targetPath, buffer);
	throw redirect(303, '/browse' + (rel ? '/' + rel.split('/').map(encodeURIComponent).join('/') : ''));
};
