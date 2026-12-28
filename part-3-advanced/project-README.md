# Advanced Copilot Website Training: Node.js + SQLite

## Requirements
Node.js 24 (uses built-in `node:sqlite`; no npm packages required).

## Start
1. Open a terminal in this folder.
2. Run `node server.js`.
3. Visit http://127.0.0.1:3000 in your browser.
4. Try category filtering, adding a note, reloading, and deleting a note.
5. Stop the server with Ctrl+C.

The `bakery.sqlite` database is created in this folder on first run. The app seeds four fictional products.

## Architecture
- `public/index.html`: semantic page structure.
- `public/styles.css`: responsive styling.
- `public/app.js`: browser `fetch`, DOM rendering, and event handlers.
- `server.js`: local HTTP API, input validation, prepared SQL statements, SQLite schema.
- `bakery.sqlite`: created locally; do not commit real personal data.

## API
- `GET /api/products`: product list.
- `GET /api/notes`: saved notes with product names.
- `POST /api/notes`: JSON `{ "product_id": 1, "note": "Sample note" }`.
- `DELETE /api/notes/:id`: delete a note.

## Important limitations
This is a **local-only teaching demo**, not a production service. It intentionally has **no authentication or authorization**, no rate limiting, no user accounts, no payments, and no deployment configuration. It listens on `127.0.0.1` only. Do not expose it publicly or store sensitive information. Before production use, add authentication/authorization, secure configuration, monitoring, rate limits, backups, tests, and a deployment architecture suitable for a server and database.

GitHub Pages hosts static assets and cannot run this Node.js server or its SQLite database.

## Source references
- https://nodejs.org/download/release/v24.0.0/docs/api/sqlite.html
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- https://www.sqlite.org/foreignkeys.html
- https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch
