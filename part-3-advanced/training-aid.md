# Advanced Full-Stack Websites with Copilot

*HTML + CSS + JavaScript + Node.js + SQLite | 3–4 hour workshop*

**Capstone:** Extend Sunny Bakery into a database-backed application. The browser requests products from a Node.js API, which reads SQLite. Learners can create and delete sample product notes that persist across reloads.

**Companion project:** A working local demo ZIP includes all source files, a README, and database initialization.

**Prerequisites:** Intermediate HTML, responsive CSS, JavaScript DOM events, arrays, async/await and browser developer tools.

## 1 | Understand the three layers (20 minutes)

- **Front end:** HTML describes content, CSS styles the interface, and JavaScript fetches data and updates the page.
- **Back end:** Node.js receives HTTP requests, validates data and executes database operations.
- **Database:** SQLite stores products and notes in tables, so data survives page refreshes and server restarts.

**Request flow:** Browser -> GET /api/products -> Node.js -> SQL SELECT -> JSON response -> DOM product cards. Writing a note follows the reverse direction with POST and INSERT.

## 2 | Set up and run the project (15 minutes)

- Install Node.js 24. Extract the companion ZIP and open a terminal inside advanced_demo.

```
node server.js
```

- Open the local training address shown in the terminal. Filter products, add a sample note, reload, and delete the note.
- Stop with Ctrl+C. The SQLite file is created locally when the app starts.

**Important:** The demo is bound to localhost and has no authentication. Never expose this learning server publicly or enter real customer information.

## 3 | Design the database (25 minutes)

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK(price_cents>=0)
);
CREATE TABLE notes (
  id INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL
    REFERENCES products(id) ON DELETE CASCADE,
  note TEXT NOT NULL
);
```

Products are the parent table; notes reference a valid product ID. The demo enables foreign-key enforcement using `PRAGMA foreign_keys=ON`. Store prices as integer cents to avoid rounding surprises.

## 4 | Query and modify data safely (25 minutes)

```js
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("bakery.sqlite");
db.exec("PRAGMA foreign_keys=ON");
const list = db.prepare(
  "SELECT id,name,category,price_cents FROM products"
);
const insert = db.prepare(
  "INSERT INTO notes(product_id,note) VALUES(?,?)"
);
insert.run(1,"Training note");
```

Prepared statements bind values separately from SQL syntax. Do not concatenate untrusted text into SQL. The demo validates the product ID, checks note length and uses parameterized queries. This follows OWASP guidance.

## 5 | Build an API (30 minutes)

The server exposes four endpoints. Discuss request methods, HTTP status codes, JSON bodies and server-side validation.

- `GET /api/products`: Read products.
- `GET /api/notes`: Read notes joined to product names.
- `POST /api/notes`: Validate and insert a note.
- `DELETE /api/notes/:id`: Remove a note by ID.

Test successful requests, invalid JSON, an unknown product ID, an overlong note and a missing note ID. Expect useful error responses instead of crashes.

## 6 | Connect browser JavaScript (25 minutes)

```js
async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}
const products = await request("/api/products");
```

Render returned values with textContent rather than injecting untrusted HTML. Show a loading or error message when the API is unavailable. Re-fetch notes after create/delete operations.

## 7 | Use Copilot as a code reviewer (20 minutes)

Use these prompts one at a time. Review the proposed changes before applying them.

> Act as a full-stack code reviewer. Inspect my HTML, CSS, browser JavaScript, Node.js server and SQLite schema. Identify validation gaps, error handling issues, accessibility problems, SQL injection risks and missing tests. Explain findings in priority order. Do not invent test results.

> Write a test plan for GET products, GET notes, POST notes and DELETE notes. Cover valid requests, malformed JSON, missing IDs, invalid product references, long input and persistence after restart. Provide expected HTTP status codes.

> Suggest a migration plan for adding a product description column. Include schema versioning, backup, rollback, and a way to verify existing data is preserved.

## 8 | Debug and test systematically (25 minutes)

- Open browser DevTools Network tab. Inspect request method, URL, response status and JSON payload.
- Use console logs locally for development, but do not log private data or secrets.
- Verify notes persist after restarting the server; verify deleted notes stay deleted.
- Test narrow screens, keyboard-only navigation, readable errors and visible focus.
- Test that unexpected input does not change SQL structure. Keep prepared statements.

## 9 | Database operations beyond CRUD (20 minutes)

Practice a JOIN to display each note with its product name. Add an index only when a measured query needs it. Discuss transactions for changes that must succeed or fail together, and the importance of backups.

```sql
SELECT notes.id, products.name, notes.note
FROM notes
JOIN products ON products.id=notes.product_id
ORDER BY notes.id DESC;
```

## 10 | Security and production readiness

This example is intentionally not production-ready. Before real deployment, implement authentication, authorization, input validation, secure secrets, HTTPS, rate limits, monitoring, backups, data retention and automated tests. Protect all write routes, including DELETE. Do not rely on client-side checks for security.

GitHub Pages can host the front-end files but cannot execute this Node.js API or SQLite database. A real deployment requires an application host and persistent database storage.

## Capstone challenges and assessment

- **Challenge A:** Add a server-side product search query with a validated category filter.
- **Challenge B:** Add a database migration for a product description and verify existing records.
- **Challenge C:** Add automated API tests for valid and invalid note creation.
- **Challenge D:** Design an authorization policy for who may create, edit or delete product data. Implement it before any public exposure.

**Pass criteria:** The local app runs; data persists; inputs are validated; SQL uses bound parameters; API errors are handled; keyboard navigation works; the learner explains why public deployment requires additional security.

## Suggested workshop pacing

Architecture 20 min | Setup 15 | Database 25 | SQL 25 | API 30 | Front end 25 | Copilot review 20 | Testing 25 | Capstone 35. Adjust to learner experience.

## Instructor notes and sources

**Trainer demonstration:** Show the product list before and after a database edit. Show the same data in the browser and API JSON. Add a note, restart the server, and demonstrate persistence. Then submit invalid input to show validation.

**Discussion:** What changes when moving from localStorage to a database? Why must validation happen on the server? What is the difference between SQL injection prevention and authorization? What data requires backups?

- Node.js SQLite API
- OWASP SQL injection prevention
- SQLite foreign keys
- MDN Fetch API
- Microsoft: AI-assisted website creation

*Visual in this file was generated with Microsoft Copilot.*
