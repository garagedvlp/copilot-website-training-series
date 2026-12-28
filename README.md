# Build Websites with Microsoft Copilot — Garage Development Training Series

This is a free 3-part, follow-along training series from the Garage Development YouTube channel that teaches you to build websites with Microsoft Copilot, in increasing difficulty. Each part comes with a written training aid you can work through at your own pace, and Parts 2 and 3 also include the finished demo code, so you can compare your own work against a working example. Everything is built around one fictional project — the Sunny Bakery — that grows from a simple one-page site into a full-stack, database-backed application.

## The three parts

- **Part 1 — Beginner: Build Your First Website with Microsoft Copilot.** Plan a one-page website, ask Copilot to plan and build it, save and preview it, improve it one change at a time, test it like a website owner, and optionally publish it with GitHub Pages. Aid only: [part-1-beginner/training-aid.md](part-1-beginner/training-aid.md)
- **Part 2 — Intermediate: Interactive Website with HTML/CSS/JS.** Turn the Sunny Bakery site into an interactive catalog with category filters, live search and favorites, using separate HTML, CSS and JavaScript files. Aid plus the finished Sunny Bakery catalog code: [part-2-intermediate/](part-2-intermediate/)
- **Part 3 — Advanced: Full-Stack Database App with Node.js + SQLite.** Extend Sunny Bakery into a database-backed application: a Node.js API reads and writes a SQLite database, and the browser talks to it with fetch. Aid plus the finished code: [part-3-advanced/](part-3-advanced/)

## What you need

- A computer
- A web browser
- Microsoft Copilot (for the exercises)
- A text editor
- Part 3 also needs **Node.js 24** — it uses the built-in `node:sqlite`, so there are no npm packages to install.

## How to use this repo

1. Download or clone this repository.
2. Open the training aid for the part you are working on.
3. Watch the matching video on the Garage Development YouTube channel — https://www.youtube.com/@GarageDevelopmentChannel — and follow along.
4. Try each part's practice or capstone challenges yourself before peeking at the finished code.

## Run the Part 2 demo

Open `part-2-intermediate/index.html` in a browser (or serve the `part-2-intermediate/` folder with any static server). Search, category filters and favorites all run locally in the browser — favorites are saved in the browser's localStorage.

## Run the Part 3 demo

```
cd part-3-advanced
node server.js
```

Then visit http://127.0.0.1:3000 in your browser. The `bakery.sqlite` database is created in the folder on first run and seeds four fictional products. Try category filtering, adding a note, reloading, and deleting a note. Stop the server with Ctrl+C.

API summary (full details in [part-3-advanced/project-README.md](part-3-advanced/project-README.md)):

- `GET /api/products`: product list.
- `GET /api/notes`: saved notes with product names.
- `POST /api/notes`: JSON `{ "product_id": 1, "note": "Sample note" }`.
- `DELETE /api/notes/:id`: delete a note.

## Important limitations (Part 3)

This is a **local-only teaching demo**, not a production service. It intentionally has **no authentication or authorization**, no rate limiting, no user accounts, no payments, and no deployment configuration. It listens on `127.0.0.1` only. Do not expose it publicly or store sensitive information. Before production use, add authentication/authorization, secure configuration, monitoring, rate limits, backups, tests, and a deployment architecture suitable for a server and database.

GitHub Pages hosts static assets and cannot run this Node.js server or its SQLite database.

---

Part of the Garage Development channel's free AI training — more at https://www.youtube.com/@GarageDevelopmentChannel
