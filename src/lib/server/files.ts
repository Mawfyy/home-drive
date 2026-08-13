import path from "node:path";
import fs from "node:fs/promises";
import { error } from "@sveltejs/kit";
import { FILES_DIR } from "$env/static/private";

export const FILES_PATH = path.resolve(FILES_DIR ?? path.join(process.cwd(), "files"));

export function safeResolve(rel = ""): string {
	const resolved = path.resolve(FILES_PATH, rel);
	if (resolved !== FILES_PATH && !resolved.startsWith(FILES_PATH + path.sep)) {
		throw error(403, "Invalid path");
	}
	return resolved;
}

export async function listEntries(rel = ""): Promise<{ folders: string[]; files: { name: string; type: string }[] }> {
	const dir = safeResolve(rel);
	const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => {
		throw error(404, "Folder not found");
	});
	const folders: string[] = [];
	const files: { name: string; type: string }[] = [];
	for (const entry of entries) {
		if (entry.name.startsWith(".")) continue;
		if (entry.isDirectory()) {
			folders.push(entry.name);
		} else if (entry.isFile()) {
			files.push({ name: entry.name, type: path.extname(entry.name) });
		}
	}
	folders.sort((a, b) => a.localeCompare(b));
	files.sort((a, b) => a.name.localeCompare(b.name));
	return { folders, files };
}
