# home drive

A small self-hosted file uploader built with SvelteKit, Svelte 5, and Tailwind CSS 4. Upload files, browse them as cards, preview images, download anything, or delete files you no longer need.
<img width="1920" height="953" alt="image" src="https://github.com/user-attachments/assets/efea0f66-36fe-4e68-b8ab-5364e9a72305" />

## Features

- Upload files via a simple form (duplicate names are auto-renamed with `(1)`, `(2)`, ...)
- Card grid with live image previews (lazy-loaded)
- Click a card to download the file; images open inline, everything else downloads as an attachment
- Delete files straight from the grid

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) + Svelte 5
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript

## Getting started

```sh
npm install
```

Create a `.env` file pointing at your files directory (it also defaults to `./files` relative to the project root):

```env
FILES_DIR=/path/to/your/files
```

Then run the dev server:

```sh
npm run dev
```

Open http://localhost:5173 (or the printed URL).

## Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm run dev`    | Start the dev server               |
| `npm run build`  | Build for production               |
| `npm run preview`| Preview the production build       |
| `npm run check`  | Typecheck with `svelte-check`      |

## How it works

- `/` — uploads and lists files (`src/routes/+page.server.ts`)
- `/upload` — `POST` endpoint that saves uploaded files (`src/routes/upload/+server.ts`)
- `/files/[name]` — serves a file inline or as a download, and handles `DELETE` (`src/routes/files/[name]/+server.ts`)

Uploaded files live on disk in the directory configured by `FILES_DIR`. They are not served as static assets — everything goes through the `/files/[name]` endpoint.
