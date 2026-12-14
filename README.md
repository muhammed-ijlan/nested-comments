# Nested Comments

A React and TypeScript demo for threaded comments. Add a top-level comment, reply to any comment to start a thread, or edit an existing comment. Deleting a comment also removes its replies.

Comments are held in memory in the current browser tab. There is no backend or storage, and reloading the page clears the thread.

## Run locally

Use Node.js 20.19+ on the 20.x line, or Node.js 22.12 or newer, as required by the locked Vite version.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Other commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Compile TypeScript and build the app |
| `npm run preview` | Serve the built app locally after running the build |
| `npm run lint` | Run ESLint |
