# Intermediate Website Development with Copilot

*HTML + CSS + JavaScript | Guided project | 90–120 minutes*

**Project:** Transform the fictional Sunny Bakery site into an interactive catalog with category filters, search, favorites, responsive layout and accessible controls.

**Deliverables:** index.html, styles.css, app.js. A working starter project is included in the companion ZIP.

**Prerequisites:** Basic HTML tags, CSS selectors, browser developer tools and JavaScript variables/functions.

## 1 | Architecture and learning objectives (10 min)

- **HTML:** Semantic header, navigation, main, section, article and accessible form controls.
- **CSS:** Design tokens, Grid, responsive media queries, visible focus and reduced motion.
- **JavaScript:** Arrays of objects, DOM creation, event listeners, filtering, state and browser storage.

Project layout: keep the three files in the same folder. The HTML loads styles.css and app.js. Edit one concern at a time and test after each change.

```
intermediate_demo/
index.html
styles.css
app.js
```

## 2 | Copilot: design the implementation (10 min)

> Act as a senior front-end mentor. Plan a small static bakery product catalog using separate index.html, styles.css and app.js. Features: category filter, live text search, favorites saved in localStorage, responsive grid, accessible labels and status messages. Give a file-by-file plan before writing code. No frameworks or external services.

**Review:** Ask why each feature belongs in HTML, CSS or JavaScript. Require sample-only content and no private customer data.

## 3 | Build semantic HTML (15 min)

```html
<main id="main">
  <section id="menu" aria-labelledby="menu-title">
    <h2 id="menu-title">Our menu</h2>
    <label for="search">Search products</label>
    <input id="search" type="search">
    <div id="product-grid"></div>
    <p id="status" role="status"></p>
  </section>
</main>
```

The label names the search field; the status region announces changes. Keep actual buttons as button elements, not clickable divs.

## 4 | Responsive CSS (15 min)

```css
:root { --ink:#193149; --accent:#b94236; }
.grid { display:grid; gap:1rem;
  grid-template-columns:repeat(auto-fit,
  minmax(220px,1fr)); }
@media (max-width:600px) {
  .toolbar { flex-direction:column; }
}
:focus-visible { outline:3px solid #147e8e; }
@media (prefers-reduced-motion:reduce) {
  html { scroll-behavior:auto; }
}
```

Use browser device emulation to test 320px, 768px and desktop widths. Check that controls remain visible and the page never scrolls sideways.

## 5 | JavaScript: data, filtering and rendering (20 min)

```js
const products = [
  { id:"cake1", name:"Strawberry Cake",
    category:"cake", price:6 },
  { id:"bread1", name:"Country Bread",
    category:"bread", price:7 }
];
let category = "all";
const query = search.value.trim().toLowerCase();
const visible = products.filter(p =>
  (category === "all" || p.category === category) &&
  p.name.toLowerCase().includes(query)
);
```

Render cards from the filtered array. Use textContent when inserting product names from data, rather than injecting untrusted HTML. Update the visible count after each render.

## 6 | JavaScript: events and favorites (15 min)

```js
search.addEventListener("input", render);
const favorites = new Set();
function toggleFavorite(id) {
  favorites.has(id) ? favorites.delete(id)
    : favorites.add(id);
  render();
}
```

Use event delegation on the product grid for dynamically created buttons. Update aria-pressed to match favorite state. Keep the UI and JavaScript state synchronized.

## 7 | Persistence and defensive coding (10 min)

```js
function readFavorites() {
  try {
    const data = JSON.parse(
      localStorage.getItem("sunny-favorites") || "[]");
    return new Set(Array.isArray(data) ? data : []);
  } catch { return new Set(); }
}
function saveFavorites(ids) {
  try {
    localStorage.setItem("sunny-favorites",
      JSON.stringify([...ids]));
  } catch { /* show a friendly warning */ }
}
```

Storage may be unavailable, and saved JSON may be malformed. The sample project catches errors. Do not store passwords, payment details or other sensitive information in localStorage.

## 8 | Copilot review prompts (10 min)

> Review these three files for accessibility, maintainability and security. Check keyboard navigation, focus styles, XSS risks, empty search results, storage failures and responsive layout. Explain each suggested change and provide minimal diffs rather than rewriting everything.

> Write a manual test matrix for the bakery catalog: all categories, empty results, mixed-case search, favorite toggle, reload persistence, keyboard-only use, reduced-motion setting, and mobile viewport. Include expected outcomes.

## 9 | Debugging workflow

- Reproduce the problem and write down the exact steps.
- Inspect the browser console and the Elements panel.
- Ask Copilot for a hypothesis and the smallest possible fix.
- Apply the fix, rerun the failing test, then check for regressions.

**Example bug challenge:** Change one product category to "cakes" while the filter expects "cake". Diagnose why the product disappears, then restore consistent data.

## 10 | Guided hands-on exercise and assessment

- **Exercise A:** Add a new category "Drinks" and two sample products. Update filter buttons and verify the count. (15 min)
- **Exercise B:** Add a price sort dropdown. Sort a copy of the visible array so the original data order remains unchanged. (15 min)
- **Exercise C:** Add a "Clear favorites" button with a confirmation step and accessible status update. (15 min)

### Acceptance checklist

- [ ] Three separate files load without console errors.
- [ ] Filtering and search work together.
- [ ] Favorites toggle and persist after refresh where storage is available.
- [ ] Empty results display a useful message.
- [ ] Controls work with keyboard and visible focus.
- [ ] Mobile layout has no horizontal overflow.
- [ ] No sensitive information is stored or published.

### Publish and maintain

For a static website, upload index.html, styles.css and app.js together to a GitHub repository. Configure GitHub Pages to deploy from the appropriate branch and root folder. Test the published version as well as the local version.

Do not assume that a static site can securely process payments, account logins or private submissions without a suitable backend.

## Instructor guidance and official references

**Suggested format:** 20-minute demonstration, 45-minute guided build, 20-minute independent enhancements, 15-minute testing and debrief. Encourage learners to inspect generated code, not just copy it.

**Trainer questions:** Why is the product list data rather than repeated HTML? What is the difference between application state and browser storage? What happens when storage is blocked? How would you test a filter with zero results?

- Microsoft: Using AI to create a website
- MDN: Using media queries
- MDN: Web Storage API
- MDN: Reduced motion
- GitHub: Publishing from a branch

*Visual in this file was generated with Microsoft Copilot.*
