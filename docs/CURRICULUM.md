# WebCraft Studio — Responsive Web Development Curriculum

This project teaches students how to build a complete, responsive, data-driven website by improving **one continuous example** (**DevCourses — Responsive Course Catalog**) across 7 structured steps.

## Included Sample Data (`public/data/courses.json`)

Each course record follows this schema:

| Field | Type | Example |
| :--- | :--- | :--- |
| `id` | `number` | `1` |
| `title` | `string` | `"Semantic HTML5 Foundations"` |
| `category` | `string` | `"HTML/CSS"`, `"Layout"`, or `"JavaScript"` |
| `level` | `string` | `"Beginner"` or `"Intermediate"` |
| `duration` | `string` | `"2h 15m"` |
| `students` | `number` | `1240` |
| `description` | `string` | Short summary of the course |

---

## Step-by-Step Progression

1. **Step 1 — Semantic HTML Structure**: Create `index.html` using `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, and the mobile `viewport` meta tag.
2. **Step 2 — Base Typography & CSS Variables**: Add `styles.css` with `:root` custom properties (`--bg`, `--surface`, `--primary`, `--text`), `box-sizing: border-box`, and base card styling.
3. **Step 3 — Responsive Flexbox Header & Hero**: Style `.header-inner` and `.nav-links` with `display: flex`, `flex-wrap: wrap`, and `gap`, plus a gradient `.hero` banner.
4. **Step 4 — Responsive CSS Grid Course Cards**: Add multiple cards and lay them out with `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))` so columns adapt automatically to Mobile, Tablet, and Desktop.
5. **Step 5 — Fluid Typography & Mobile Breakpoints**: Introduce `clamp()` for `.hero h1` and `@media (max-width: 640px)` refinements with touch-friendly button heights.
6. **Step 6 — Dynamic Data Rendering with JavaScript**: Replace hardcoded HTML cards with `app.js` reading the `courses` dataset and rendering `#course-grid` via `.map()`.
7. **Step 7 — Real-Time Search, Filters & Enrollment**: Add live search filtering, category pills (`All`, `HTML/CSS`, `Layout`, `JavaScript`), and interactive enrollment state with `Set`.

## Running Locally

```bash
npm install
npm run dev
```
