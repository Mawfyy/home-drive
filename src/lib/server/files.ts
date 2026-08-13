import path from "node:path";
import { FILES_DIR } from "$env/static/private";

export const FILES_PATH = path.resolve(FILES_DIR ?? path.join(process.cwd(), "files"));
