import path from "path";
import type { PageServerLoad } from "./$types";
import fs from 'fs/promises';
import { FILES_PATH } from '$lib/server/files';

export const load: PageServerLoad = async () => {
    let entries = await fs.readdir(FILES_PATH, { withFileTypes: true });
    let files = entries.map(file => ({ name: file.name, type: path.extname(file.name) }));
    return { files: files };
};