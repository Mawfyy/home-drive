import { error, type RequestHandler } from '@sveltejs/kit';
import path from 'node:path';
import fs from 'node:fs';
import { safeResolve } from '$lib/server/files';

const MIME: Record<string, string> = {
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.png': 'image/png',
	'.gif': 'image/gif',
	'.webp': 'image/webp',
	'.svg': 'image/svg+xml',
	'.pdf': 'application/pdf',
	'.zip': 'application/zip',
	'.txt': 'text/plain; charset=utf-8',
	'.md': 'text/markdown; charset=utf-8',
};

export const GET: RequestHandler = async ({ params, url }) => {
	const name = path.basename(params.path ?? '');
	if (!name) throw error(404, 'File not found');
	const filePath = safeResolve(params.path ?? '');
	const stat = await fs.promises.stat(filePath).catch(() => null);
	if (!stat || !stat.isFile()) throw error(404, 'File not found');

	const ext = path.extname(name).toLowerCase();
	const previewable = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg', '.pdf'].includes(ext);
	const forceDownload = url.searchParams.get('download') === '1';

	return new Response(await fs.promises.readFile(filePath), {
		headers: {
			'Content-Type': MIME[ext] ?? 'application/octet-stream',
			'Content-Length': String(stat.size),
			'Content-Disposition': `${forceDownload || !previewable ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(name)}`,
		},
	});
};

export const DELETE: RequestHandler = async ({ params }) => {
	const name = path.basename(params.path ?? '');
	if (!name) throw error(404, 'File not found');
	const filePath = safeResolve(params.path ?? '');
	try {
		await fs.promises.unlink(filePath);
	} catch {
		throw error(404, 'File not found');
	}
	return new Response(null, { status: 204 });
};
