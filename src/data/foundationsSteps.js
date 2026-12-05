export const FOUNDATIONS_STEPS = [
  {
    id: 1,
    title: "1. HTML Fundamentals",
    shortTitle: "HTML Fundamentals",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Build the semantic HTML5 skeleton for our DevCourses app using <header>, <main>, <section>, <article>, and <footer>.",
    whatChanged:
      "Initial project created: index.html with semantic structure and viewport meta tag.",
    concepts: [
      "Semantic HTML5 tags (<header>, <main>, <section>, <article>, <footer>)",
      "Heading hierarchy (<h1>, <h2>, <h3>)",
      "Mobile viewport meta tag"
    ],
    explanation: [
      "Every web application starts with clean, meaningful HTML. Using semantic elements helps browsers, search engines, and screen readers understand the page.",
      "We include <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /> so mobile devices render at their true width.",
      "Right now there is no CSS—we will style this exact HTML in Module 2."
    ],
    challenge:
      "Add a second <article class=\"card\"> inside .course-grid and see it appear in the live preview.",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — Learning Tracker</title>
</head>
<body>
  <header class="site-header">
    <div class="brand">DevCourses</div>
    <nav class="nav-links">
      <a href="#catalog">Courses</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main>
    <section class="hero">
      <h1>React Programming — 120 Hours</h1>
      <p>Learn step by step by building one real-world responsive application.</p>
    </section>

    <section id="catalog" class="catalog">
      <h2>Course Modules</h2>
      <div class="course-grid">
        <article class="card">
          <span class="badge">Module 1</span>
          <h3>HTML Fundamentals</h3>
          <p>Structure accessible pages with semantic HTML5 elements.</p>
          <div class="card-meta">4 Hours • Beginner</div>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 DevCourses — React Programming Track</p>
  </footer>
</body>
</html>`,
      css: `/* Module 1 focuses on pure HTML structure.
   CSS styling begins in Module 2! */`,
      js: `// JavaScript begins in Module 4!`
    }
  },
  {
    id: 2,
    title: "2. CSS Fundamentals",
    shortTitle: "CSS Fundamentals",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Style our DevCourses HTML using CSS custom properties (variables), box-sizing, typography, colors, and card shadows.",
    whatChanged:
      "Added styles.css with :root variables, box-sizing reset, container width, and styled .card and .badge.",
    concepts: [
      "CSS Custom Properties (:root variables)",
      "Box Model (margin, padding, border, box-sizing: border-box)",
      "Colors, typography, and subtle elevation shadows"
    ],
    explanation: [
      "CSS variables in :root let you define your design tokens (--primary, --bg, --surface) in one place.",
      "Setting box-sizing: border-box ensures padding never pushes elements beyond 100% width.",
      "Our single course card now looks clean and readable while keeping the exact same HTML from Module 1."
    ],
    challenge:
      "Change --primary in :root from #4f46e5 to #0ea5e9 and watch the theme update instantly.",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — Learning Tracker</title>
</head>
<body>
  <header class="site-header">
    <div class="brand">DevCourses</div>
    <nav class="nav-links">
      <a href="#catalog">Courses</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main class="container">
    <section class="hero">
      <h1>React Programming — 120 Hours</h1>
      <p>Learn step by step by building one real-world responsive application.</p>
    </section>

    <section id="catalog" class="catalog">
      <h2>Course Modules</h2>
      <div class="course-grid">
        <article class="card">
          <span class="badge">Module 1</span>
          <h3>HTML Fundamentals</h3>
          <p>Structure accessible pages with semantic HTML5 elements.</p>
          <div class="card-meta">4 Hours • Beginner</div>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 DevCourses — React Programming Track</p>
  </footer>
</body>
</html>`,
      css: `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --primary: #4f46e5;
  --primary-soft: #eef2ff;
  --border: #e2e8f0;
  --radius: 12px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.container {
  max-width: 1040px;
  margin: 0 auto;
  padding: 24px 16px;
}

.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 16px 24px;
}

.brand {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary);
}

.nav-links a {
  color: var(--muted);
  text-decoration: none;
  margin-right: 16px;
  font-weight: 500;
}

.hero {
  padding: 24px 0;
}

.hero h1 {
  font-size: 2rem;
  margin-bottom: 6px;
}

.hero p {
  color: var(--muted);
}

.catalog h2 {
  font-size: 1.2rem;
  margin-bottom: 14px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
}

.badge {
  display: inline-block;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.card h3 {
  font-size: 1.08rem;
  margin-bottom: 6px;
}

.card p {
  color: var(--muted);
  font-size: 0.94rem;
  margin-bottom: 12px;
}

.card-meta {
  font-size: 0.85rem;
  font-weight: 600;
}

.site-footer {
  text-align: center;
  padding: 24px 16px;
  color: var(--muted);
  font-size: 0.85rem;
  border-top: 1px solid var(--border);
  margin-top: 36px;
}`,
      js: `// JavaScript begins in Module 4!`
    }
  },
  {
    id: 3,
    title: "3. Responsive Web Design",
    shortTitle: "Responsive Web Design",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Make DevCourses adapt seamlessly to Mobile, Tablet, and Desktop using Flexbox, CSS Grid auto-fit, clamp() fluid typography, and @media queries.",
    whatChanged:
      "Added Flexbox header, gradient hero with clamp() sizing, 3-card CSS Grid layout, and @media (max-width: 640px) mobile rules.",
    concepts: [
      "Flexbox header with flex-wrap: wrap",
      "CSS Grid repeat(auto-fit, minmax(230px, 1fr))",
      "Fluid clamp() typography and @media (max-width: 640px) breakpoints"
    ],
    explanation: [
      "CSS Grid's repeat(auto-fit, minmax(230px, 1fr)) automatically switches between 1 column on phones, 2 on tablets, and 3 on desktops.",
      "clamp(1.4rem, 4vw, 2.2rem) scales the hero heading smoothly without multiple media queries.",
      "Use the Mobile (375px), Tablet (768px), and Desktop buttons in the Live Preview to test responsiveness!"
    ],
    challenge:
      "Change minmax(230px, 1fr) to minmax(300px, 1fr) and toggle between Tablet and Desktop in the preview.",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — Learning Tracker</title>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">DevCourses</div>
      <nav class="nav-links">
        <a href="#catalog">Courses</a>
        <a href="#about">About</a>
        <a href="#start" class="nav-cta">Start Track</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <span class="hero-tag">120 Hours Track</span>
      <h1>React Programming</h1>
      <p>Responsive layout that adapts cleanly from mobile phones to widescreen desktops.</p>
    </section>

    <section id="catalog" class="catalog">
      <h2>Course Modules</h2>
      <div class="course-grid">
        <article class="card">
          <span class="badge">HTML</span>
          <h3>HTML Fundamentals</h3>
          <p>Structure accessible pages with semantic HTML5 elements.</p>
          <div class="card-meta">4 Hours • Beginner</div>
        </article>
        <article class="card">
          <span class="badge">CSS</span>
          <h3>CSS Fundamentals</h3>
          <p>Style layouts using custom properties, typography, and box model.</p>
          <div class="card-meta">4 Hours • Beginner</div>
        </article>
        <article class="card">
          <span class="badge">Layout</span>
          <h3>Responsive Web Design</h3>
          <p>Master Flexbox, CSS Grid, clamp(), and mobile breakpoints.</p>
          <div class="card-meta">4 Hours • Beginner</div>
        </article>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 DevCourses — React Programming Track</p>
  </footer>
</body>
</html>`,
      css: `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --primary: #4f46e5;
  --primary-soft: #eef2ff;
  --border: #e2e8f0;
  --radius: 12px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.container { max-width: 1040px; margin: 0 auto; padding: 24px 16px; }

.site-header { background: var(--surface); border-bottom: 1px solid var(--border); }

.header-inner {
  max-width: 1040px;
  margin: 0 auto;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.brand { font-size: 1.25rem; font-weight: 800; color: var(--primary); }

.nav-links { display: flex; align-items: center; flex-wrap: wrap; gap: 16px; }

.nav-links a { color: var(--muted); text-decoration: none; font-weight: 500; }

.nav-links .nav-cta {
  background: var(--primary);
  color: #fff;
  padding: 8px 14px;
  border-radius: 8px;
}

.hero {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
  color: #fff;
  padding: clamp(22px, 5vw, 40px) clamp(18px, 4vw, 28px);
  border-radius: var(--radius);
  margin-bottom: 24px;
}

.hero-tag {
  display: inline-block;
  background: rgba(255,255,255,0.2);
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.hero h1 { font-size: clamp(1.4rem, 4vw, 2.2rem); margin-bottom: 6px; }

.hero p { color: rgba(255,255,255,0.9); max-width: 540px; }

.catalog h2 { font-size: 1.2rem; margin-bottom: 14px; }

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 16px;
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
}

.badge {
  align-self: flex-start;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.card h3 { font-size: 1.05rem; margin-bottom: 6px; }
.card p { color: var(--muted); font-size: 0.92rem; margin-bottom: 14px; }

.card-meta {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  font-weight: 600;
}

.site-footer {
  text-align: center;
  padding: 24px 16px;
  color: var(--muted);
  font-size: 0.85rem;
  border-top: 1px solid var(--border);
  margin-top: 36px;
}

@media (max-width: 640px) {
  .header-inner { flex-direction: column; align-items: flex-start; }
  .nav-links { width: 100%; justify-content: space-between; }
}`,
      js: `// JavaScript begins in Module 4!`
    }
  },
  {
    id: 4,
    title: "4. JavaScript Fundamentals",
    shortTitle: "JS Fundamentals",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Introduce JavaScript variables, arrays, objects, functions, and loops to compute total course hours dynamically.",
    whatChanged:
      "Added app.js with a courses array, a calculateTotalHours() function, and dynamic text output in the hero summary.",
    concepts: [
      "Variables (const, let) and data types",
      "Arrays and Objects for structured data",
      "Functions and for...of loops"
    ],
    explanation: [
      "Instead of hardcoding '12 Hours' in HTML, JavaScript stores course objects in an array and computes the sum automatically.",
      "Functions like calculateTotalHours(list) keep logic reusable and easy to test.",
      "In Module 5, we will use DOM manipulation to render all cards from this array."
    ],
    challenge:
      "Add a 4th object to the courses array in app.js with hours: 5 and watch the total hours badge update.",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — JS Fundamentals</title>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">DevCourses</div>
      <span id="total-hours-badge" class="nav-cta">Total: 0h</span>
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <span class="hero-tag">JavaScript Fundamentals</span>
      <h1>React Programming Track</h1>
      <p id="hero-summary">Calculating track summary...</p>
    </section>

    <section class="catalog">
      <h2>Sample Modules Loaded in JS</h2>
      <div id="output-list" class="course-grid"></div>
    </section>
  </main>
</body>
</html>`,
      css: `:root {
  --bg: #f8fafc; --surface: #ffffff; --text: #0f172a;
  --muted: #475569; --primary: #4f46e5; --primary-soft: #eef2ff;
  --border: #e2e8f0; --radius: 12px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
.container { max-width: 1040px; margin: 0 auto; padding: 24px 16px; }
.site-header { background: var(--surface); border-bottom: 1px solid var(--border); }
.header-inner { max-width: 1040px; margin: 0 auto; padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; }
.brand { font-size: 1.25rem; font-weight: 800; color: var(--primary); }
.nav-cta { background: var(--primary); color: #fff; padding: 6px 14px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; }
.hero { background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); color: #fff; padding: 28px 24px; border-radius: var(--radius); margin-bottom: 24px; }
.hero-tag { display: inline-block; background: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; margin-bottom: 8px; }
.hero h1 { font-size: clamp(1.4rem, 4vw, 2rem); margin-bottom: 6px; }
.catalog h2 { font-size: 1.15rem; margin-bottom: 14px; }
.course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px; }
.card h3 { font-size: 1rem; margin-bottom: 6px; }
.card p { color: var(--muted); font-size: 0.9rem; }`,
      js: `const courses = [
  { id: 1, title: "HTML Fundamentals", hours: 4 },
  { id: 2, title: "CSS Fundamentals", hours: 4 },
  { id: 3, title: "Responsive Web Design", hours: 4 }
];

function calculateTotalHours(list) {
  let total = 0;
  for (const item of list) {
    total += item.hours;
  }
  return total;
}

const totalHours = calculateTotalHours(courses);
document.getElementById("total-hours-badge").textContent = "Total: " + totalHours + " Hours";
document.getElementById("hero-summary").textContent =
  "Loaded " + courses.length + " modules totaling " + totalHours + " hours using JavaScript.";

let html = "";
for (const c of courses) {
  html += '<article class="card"><h3>' + c.title + '</h3><p>' + c.hours + ' Hours</p></article>';
}
document.getElementById("output-list").innerHTML = html;`
    }
  },
  {
    id: 5,
    title: "5. DOM Manipulation and Events",
    shortTitle: "DOM & Events",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Select DOM elements, listen to click and input events, and dynamically update the UI when students enroll or search.",
    whatChanged:
      "Added interactive search input, Enroll button click handler via event delegation, and live enrolled counter.",
    concepts: [
      "document.getElementById() and querySelector()",
      "addEventListener('input', ...) and addEventListener('click', ...)",
      "Event delegation with e.target.closest()"
    ],
    explanation: [
      "DOM Manipulation lets JavaScript react to user actions without reloading the page.",
      "Instead of attaching a click listener to every button, we attach one listener to #course-grid and check e.target.closest('[data-id]').",
      "Try typing in the search box and clicking Enroll in the live preview!"
    ],
    challenge:
      "Click Enroll on two modules, then type 'CSS' in the search box to see live DOM updates.",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — DOM & Events</title>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">DevCourses</div>
      <span id="enrolled-count" class="nav-cta">Enrolled: 0</span>
    </div>
  </header>

  <main class="container">
    <div class="controls">
      <input id="search-box" class="search-input" type="search" placeholder="Search modules..." />
    </div>
    <div id="course-grid" class="course-grid"></div>
  </main>
</body>
</html>`,
      css: `:root {
  --bg: #f8fafc; --surface: #ffffff; --text: #0f172a;
  --muted: #475569; --primary: #4f46e5; --primary-soft: #eef2ff;
  --success: #059669; --success-soft: #ecfdf5;
  --border: #e2e8f0; --radius: 12px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.site-header { background: var(--surface); border-bottom: 1px solid var(--border); }
.header-inner { max-width: 1040px; margin: 0 auto; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; }
.brand { font-size: 1.2rem; font-weight: 800; color: var(--primary); }
.nav-cta { background: var(--primary-soft); color: var(--primary); padding: 6px 12px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; }
.controls { margin-bottom: 16px; }
.search-input { width: 100%; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); font-size: 0.95rem; }
.course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.card p { color: var(--muted); font-size: 0.9rem; }
.btn { margin-top: auto; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--primary); background: var(--primary-soft); color: var(--primary); font-weight: 600; cursor: pointer; }
.btn.done { border-color: var(--success); background: var(--success-soft); color: var(--success); }`,
      js: `const modules = [
  { id: 1, title: "HTML Fundamentals", hours: 4 },
  { id: 2, title: "CSS Fundamentals", hours: 4 },
  { id: 3, title: "Responsive Web Design", hours: 4 },
  { id: 4, title: "JavaScript Fundamentals", hours: 4 }
];

const enrolled = new Set();
let query = "";

const grid = document.getElementById("course-grid");
const countEl = document.getElementById("enrolled-count");
const searchBox = document.getElementById("search-box");

function render() {
  const filtered = modules.filter(function (m) {
    return m.title.toLowerCase().indexOf(query) !== -1;
  });

  countEl.textContent = "Enrolled: " + enrolled.size;
  grid.innerHTML = filtered
    .map(function (m) {
      const isDone = enrolled.has(m.id);
      return (
        '<article class="card">' +
        '<h3>' + m.title + '</h3>' +
        '<p>' + m.hours + ' Hours</p>' +
        '<button class="btn ' + (isDone ? "done" : "") + '" data-id="' + m.id + '">' +
        (isDone ? "Enrolled ✓" : "Enroll") +
        "</button></article>"
      );
    })
    .join("");
}

searchBox.addEventListener("input", function (e) {
  query = e.target.value.trim().toLowerCase();
  render();
});

grid.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (enrolled.has(id)) enrolled.delete(id);
  else enrolled.add(id);
  render();
});

render();`
    }
  },
  {
    id: 6,
    title: "6. ES6 Fundamentals",
    shortTitle: "ES6 Fundamentals",
    phase: "Web Foundations",
    hours: "4 Hours",
    mode: "web",
    summary:
      "Refactor our JavaScript using modern ES6+ features—arrow functions, template literals, destructuring, spread operator, and array methods—preparing directly for React.",
    whatChanged:
      "Upgraded app.js to use arrow functions, destructuring ({ id, title, category, hours }), template literals, and .reduce()/.filter()/.map().",
    concepts: [
      "Arrow functions (=>) and template literals (`...`)",
      "Object & array destructuring",
      "Spread operator (...) and array methods (.map, .filter, .reduce)"
    ],
    explanation: [
      "React relies heavily on ES6 syntax. Mastering destructuring, arrow functions, and .map()/.filter() makes React code natural to read and write.",
      "Notice how clean the template literal card markup is compared to string concatenation in Module 5.",
      "Next, in Module 7, we will take this exact app and rewrite it in React JS!"
    ],
    challenge:
      "Use .filter() in app.js to add a category filter or inspect how destructuring ({ title, hours }) simplifies render().",
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DevCourses — ES6 Fundamentals</title>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <div class="brand">DevCourses ES6</div>
      <span id="stats-pill" class="nav-cta">0h • 0 Enrolled</span>
    </div>
  </header>

  <main class="container">
    <input id="search-box" class="search-input" type="search" placeholder="Search with ES6 .filter()..." />
    <div id="course-grid" class="course-grid"></div>
  </main>
</body>
</html>`,
      css: `:root {
  --bg: #f8fafc; --surface: #ffffff; --text: #0f172a;
  --muted: #475569; --primary: #4f46e5; --primary-soft: #eef2ff;
  --success: #059669; --success-soft: #ecfdf5;
  --border: #e2e8f0; --radius: 12px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.site-header { background: var(--surface); border-bottom: 1px solid var(--border); }
.header-inner { max-width: 1040px; margin: 0 auto; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; }
.brand { font-size: 1.2rem; font-weight: 800; color: var(--primary); }
.nav-cta { background: var(--primary-soft); color: var(--primary); padding: 6px 12px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; }
.search-input { width: 100%; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); font-size: 0.95rem; margin-bottom: 16px; }
.course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.badge { align-self: flex-start; background: var(--primary-soft); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.card p { color: var(--muted); font-size: 0.88rem; }
.btn { margin-top: auto; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--primary); background: var(--primary-soft); color: var(--primary); font-weight: 600; cursor: pointer; }
.btn.done { border-color: var(--success); background: var(--success-soft); color: var(--success); }`,
      js: `const modules = [
  { id: 1, title: "HTML Fundamentals", category: "Web", hours: 4 },
  { id: 2, title: "CSS Fundamentals", category: "Web", hours: 4 },
  { id: 3, title: "Responsive Web Design", category: "Layout", hours: 4 },
  { id: 4, title: "JavaScript Fundamentals", category: "JS", hours: 4 },
  { id: 5, title: "DOM & Events", category: "JS", hours: 4 },
  { id: 6, title: "ES6 Fundamentals", category: "JS", hours: 4 }
];

let enrolledIds = [];
let query = "";

const grid = document.getElementById("course-grid");
const statsPill = document.getElementById("stats-pill");
const searchBox = document.getElementById("search-box");

const render = () => {
  const visible = modules.filter(({ title }) =>
    title.toLowerCase().includes(query)
  );
  const totalHours = visible.reduce((sum, { hours }) => sum + hours, 0);

  statsPill.textContent = \`\${totalHours}h • \${enrolledIds.length} Enrolled\`;

  grid.innerHTML = visible
    .map(({ id, title, category, hours }) => {
      const isDone = enrolledIds.includes(id);
      return \`
        <article class="card">
          <span class="badge">\${category}</span>
          <h3>\${title}</h3>
          <p>\${hours} Hours</p>
          <button class="btn \${isDone ? "done" : ""}" data-id="\${id}">
            \${isDone ? "Enrolled ✓" : "Enroll"}
          </button>
        </article>
      \`;
    })
    .join("");
};

searchBox.addEventListener("input", ({ target }) => {
  query = target.value.trim().toLowerCase();
  render();
});

grid.addEventListener("click", ({ target }) => {
  const btn = target.closest("[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  enrolledIds = enrolledIds.includes(id)
    ? enrolledIds.filter((item) => item !== id)
    : [...enrolledIds, id];
  render();
});

render();`
    }
  }
];
