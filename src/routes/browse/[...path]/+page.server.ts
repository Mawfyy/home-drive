import type { PageServerLoad } from "./$types";
import { listEntries, safeResolve } from "$lib/server/files";

export const load: PageServerLoad = async ({ params }) => {
	const rel = params.path ?? "";
	safeResolve(rel);
	const { folders, files } = await listEntries(rel);
	const crumbs = rel.split("/").filter(Boolean);
	return { rel, folders, files, crumbs };
};
