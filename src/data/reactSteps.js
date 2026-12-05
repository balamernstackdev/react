const BASE_REACT_CSS = `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --primary: #4f46e5;
  --primary-soft: #eef2ff;
  --success: #059669;
  --success-soft: #ecfdf5;
  --danger: #dc2626;
  --danger-soft: #fef2f2;
  --border: #e2e8f0;
  --radius: 12px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.55; }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.site-header { background: var(--surface); border-bottom: 1px solid var(--border); }
.header-inner { max-width: 1040px; margin: 0 auto; padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
.brand { font-size: 1.2rem; font-weight: 800; color: var(--primary); }
.nav-links { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.pill-badge { background: var(--primary-soft); color: var(--primary); padding: 5px 12px; border-radius: 999px; font-size: 0.82rem; font-weight: 700; }
.hero { background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); color: #fff; padding: 24px 20px; border-radius: var(--radius); margin-bottom: 20px; }
.hero h1 { font-size: clamp(1.35rem, 3.5vw, 1.9rem); margin-bottom: 6px; }
.hero p { color: rgba(255,255,255,0.9); font-size: 0.95rem; }
.course-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 1px 3px rgba(15,23,42,0.05); }
.badge { align-self: flex-start; background: var(--primary-soft); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.card h3 { font-size: 1.02rem; }
.card p { color: var(--muted); font-size: 0.88rem; }
.card-footer { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.btn { padding: 7px 12px; border-radius: 8px; border: 1px solid var(--primary); background: var(--primary-soft); color: var(--primary); font-weight: 600; font-size: 0.84rem; cursor: pointer; }
.btn.primary { background: var(--primary); color: #fff; }
.btn.done { border-color: var(--success); background: var(--success-soft); color: var(--success); }
.btn.danger { border-color: var(--danger); background: var(--danger-soft); color: var(--danger); }
.input { width: 100%; padding: 9px 12px; border-radius: 8px; border: 1px solid var(--border); font-size: 0.92rem; background: var(--surface); color: var(--text); }
.toolbar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; align-items: center; }
.pill { padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-size: 0.82rem; font-weight: 600; cursor: pointer; }
.pill.active { background: var(--primary); color: #fff; border-color: var(--primary); }`;

const SAMPLE_DATA_JS = `const INITIAL_COURSES = [
  { id: 1, title: "HTML & CSS Foundations", category: "Web", hours: 8, level: "Beginner" },
  { id: 2, title: "Responsive Grid & Flexbox", category: "Layout", hours: 4, level: "Beginner" },
  { id: 3, title: "ES6 & DOM Mastery", category: "JavaScript", hours: 12, level: "Intermediate" },
  { id: 4, title: "React Components & Props", category: "React", hours: 9, level: "Beginner" },
  { id: 5, title: "Hooks, Context & CRUD", category: "React", hours: 19, level: "Intermediate" }
];`;

export const REACT_STEPS = [
  {
    id: 7,
    title: "7. Introduction to React JS",
    shortTitle: "Intro to React JS",
    phase: "React Core",
    hours: "3 Hours",
    mode: "react",
    summary:
      "Transition from manual DOM manipulation (document.getElementById & innerHTML) to React's declarative UI model.",
    whatChanged:
      "Replaced index.html + app.js DOM strings with our first React function component App() returning UI declaratively.",
    concepts: [
      "Declarative UI vs Imperative DOM manipulation",
      "Virtual DOM & efficient re-rendering",
      "Single-root mounting with ReactDOM.createRoot"
    ],
    explanation: [
      "In Modules 4–6, we manually built HTML strings and set element.innerHTML. In React, you describe WHAT the UI should look like, and React updates the DOM for you.",
      "Every React app starts with a root component (App) that returns JSX.",
      "Notice how our DevCourses header, hero, and card look identical—but now they are rendered by React!"
    ],
    challenge: "Edit the <h1> text inside App() and watch React re-render instantaneously.",
    files: {
      jsx: `function App() {
  return (
    <div>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">DevCourses React</div>
          <span className="pill-badge">Module 7 • React</span>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Welcome to React JS</h1>
          <p>Declarative UI: describe your view, and React keeps the DOM in sync.</p>
        </section>

        <div className="course-grid">
          <article className="card">
            <span className="badge">React</span>
            <h3>Introduction to React JS</h3>
            <p>Your first declarative React component rendered in real time.</p>
          </article>
        </div>
      </main>
    </div>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 8,
    title: "8. React Project Setup",
    shortTitle: "React Project Setup",
    phase: "React Core",
    hours: "3 Hours",
    mode: "react",
    summary:
      "Understand how a modern Vite + React project is structured (package.json, index.html, src/main.jsx, src/App.jsx) and how modules connect.",
    whatChanged:
      "Added project metadata constants mirroring a real Vite setup (src/App.jsx, src/main.jsx, package.json) inside our live DevCourses app.",
    concepts: [
      "Vite scaffolding (npm create vite@latest)",
      "Entry point (main.jsx -> App.jsx -> #root)",
      "ES Modules (import / export)"
    ],
    explanation: [
      "In a local project, Vite bundles src/main.jsx, which mounts <App /> into <div id=\"root\"></div> in index.html.",
      "This playground compiles your JSX on the fly so you can practice without switching windows.",
      "Below, App renders a live checklist of the Vite project files."
    ],
    challenge: "Add another file entry (like 'src/styles.css') to the projectFiles array.",
    files: {
      jsx: `function App() {
  const projectFiles = [
    { name: "index.html", role: "Contains <div id='root'></div>" },
    { name: "src/main.jsx", role: "Mounts <App /> into #root" },
    { name: "src/App.jsx", role: "Root React component" },
    { name: "package.json", role: "Dependencies & scripts (dev, build)" }
  ];

  return (
    <main className="container">
      <section className="hero">
        <h1>React + Vite Project Structure</h1>
        <p>Every file has a clear responsibility in a modern React workspace.</p>
      </section>

      <div className="course-grid">
        {projectFiles.map((file) => (
          <article key={file.name} className="card">
            <span className="badge">File</span>
            <h3>{file.name}</h3>
            <p>{file.role}</p>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 9,
    title: "9. JSX Fundamentals",
    shortTitle: "JSX Fundamentals",
    phase: "React Core",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Master JSX syntax rules: embedding JavaScript expressions with {}, className instead of class, self-closing tags, and React Fragments.",
    whatChanged:
      "Used JSX curly-brace expressions {totalHours}, inline style objects, and Fragments (<>...</>) in DevCourses.",
    concepts: [
      "Embedding JS expressions inside { }",
      "className and camelCase attributes",
      "Fragments <>...</> and single parent element rule"
    ],
    explanation: [
      "JSX looks like HTML, but it compiles to React.createElement() JavaScript calls.",
      "Because 'class' is a reserved word in JavaScript, JSX uses 'className'.",
      "Inside curly braces { }, you can run any valid JavaScript expression—math, variables, or ternary operators."
    ],
    challenge: "Change the studentName variable or add a ternary expression inside JSX.",
    files: {
      jsx: `function App() {
  const studentName = "Alex";
  const completedHours = 16;
  const totalHours = 120;
  const percent = Math.round((completedHours / totalHours) * 100);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">DevCourses</div>
          <span className="pill-badge">{percent}% Complete</span>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Hello, {studentName}!</h1>
          <p>
            You have completed {completedHours} of {totalHours} hours (
            {totalHours - completedHours} hours remaining).
          </p>
        </section>
      </main>
    </>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 10,
    title: "10. React Components",
    shortTitle: "React Components",
    phase: "React Core",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Break our monolithic App into clean, reusable functional components: <Header />, <Hero />, and <CourseCard />.",
    whatChanged:
      "Extracted Header, Hero, and CourseCard into separate components composed inside App().",
    concepts: [
      "Functional Components (PascalCase naming)",
      "Component composition (building UIs from small blocks)",
      "Single Responsibility Principle"
    ],
    explanation: [
      "Large UIs become hard to manage in one function. Components let you split the UI into independent, reusable pieces.",
      "Notice how App() is now super easy to read: it simply composes <Header />, <Hero />, and <CourseCard />.",
      "In Module 11, we will pass dynamic data into <CourseCard /> using Props."
    ],
    challenge: "Create a <Footer /> component and render it at the bottom of App().",
    files: {
      jsx: `function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">DevCourses</div>
        <span className="pill-badge">Component Architecture</span>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <h1>Reusable React Components</h1>
      <p>Split your UI into Header, Hero, and CourseCard building blocks.</p>
    </section>
  );
}

function CourseCard() {
  return (
    <article className="card">
      <span className="badge">React</span>
      <h3>React Components</h3>
      <p>Encapsulate markup and behavior into reusable functions.</p>
      <div className="card-footer">
        <span>4 Hours</span>
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <div className="course-grid">
          <CourseCard />
          <CourseCard />
        </div>
      </main>
    </>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 11,
    title: "11. Props and Component Communication",
    shortTitle: "Props & Communication",
    phase: "React Core",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Pass dynamic data from parent to child components using Props, and pass callback functions to let children notify parents.",
    whatChanged:
      "Added props ({ title, category, hours, onSelect }) to CourseCard and rendered all items from INITIAL_COURSES.",
    concepts: [
      "Passing props to child components",
      "Destructuring props in function parameters",
      "Child-to-parent communication via callback props"
    ],
    explanation: [
      "Props (properties) are read-only inputs passed into a component, just like function arguments.",
      "By passing onSelect={(title) => ...} as a prop, CourseCard can notify App when a student clicks a card.",
      "Notice we are now using the INITIAL_COURSES data from the data.js tab!"
    ],
    challenge: "Add a 'level' prop to CourseCard and display it in the card footer.",
    files: {
      jsx: `function CourseCard({ title, category, hours, level, onSelect }) {
  return (
    <article className="card">
      <span className="badge">{category}</span>
      <h3>{title}</h3>
      <p>Level: {level}</p>
      <div className="card-footer">
        <span>{hours} Hours</span>
        <button className="btn" onClick={() => onSelect(title)}>
          Inspect
        </button>
      </div>
    </article>
  );
}

function App() {
  const handleSelect = (title) => {
    alert("Selected module: " + title);
  };

  return (
    <main className="container">
      <section className="hero">
        <h1>Props & Component Communication</h1>
        <p>Pass data down with props and send actions up with callbacks.</p>
      </section>

      <div className="course-grid">
        {INITIAL_COURSES.map((course) => (
          <CourseCard
            key={course.id}
            title={course.title}
            category={course.category}
            hours={course.hours}
            level={course.level}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 12,
    title: "12. State Management",
    shortTitle: "State Management",
    phase: "React Core",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Introduce React's useState hook so DevCourses remembers enrolled courses and updates the UI automatically on every state change.",
    whatChanged:
      "Added useState([]) for enrolledIds in App() and passed isEnrolled + onToggle props to CourseCard.",
    concepts: [
      "React.useState() hook",
      "Immutable state updates (spread operator & .filter())",
      "Lifting state up to a shared parent component"
    ],
    explanation: [
      "Regular variables reset on every render. useState gives a component memory that persists across renders.",
      "Never mutate state arrays directly (e.g., push). Always create a new array with [...prev, id] or prev.filter(...).",
      "Because enrolledIds lives in App, both the Header badge and every CourseCard stay in sync."
    ],
    challenge: "Click Enroll on multiple courses and watch the Header counter update in real time.",
    files: {
      jsx: `function CourseCard({ course, isEnrolled, onToggle }) {
  return (
    <article className="card">
      <span className="badge">{course.category}</span>
      <h3>{course.title}</h3>
      <p>{course.level} • {course.hours} Hours</p>
      <div className="card-footer">
        <span>#{course.id}</span>
        <button
          className={isEnrolled ? "btn done" : "btn"}
          onClick={() => onToggle(course.id)}
        >
          {isEnrolled ? "Enrolled ✓" : "Enroll"}
        </button>
      </div>
    </article>
  );
}

function App() {
  const [enrolledIds, setEnrolledIds] = React.useState([]);

  const toggleEnroll = (id) => {
    setEnrolledIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">DevCourses</div>
          <span className="pill-badge">Enrolled: {enrolledIds.length}</span>
        </div>
      </header>
      <main className="container">
        <div className="course-grid">
          {INITIAL_COURSES.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              isEnrolled={enrolledIds.includes(course.id)}
              onToggle={toggleEnroll}
            />
          ))}
        </div>
      </main>
    </>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 13,
    title: "13. Event Handling",
    shortTitle: "Event Handling",
    phase: "React Core",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Handle user interactions cleanly in React with SyntheticEvents: onClick, onChange, onMouseEnter, and keyboard shortcuts.",
    whatChanged:
      "Added live search onChange handler, category pill onClick handlers, and a Clear Filters reset button.",
    concepts: [
      "SyntheticEvent (e.target.value)",
      "onClick and onChange handlers",
      "Preventing default behavior (e.preventDefault())"
    ],
    explanation: [
      "React wraps browser events in a cross-browser SyntheticEvent so e.target.value works identically everywhere.",
      "Passing an arrow function onClick={() => setCategory(cat)} lets you pass arguments cleanly to event handlers."
    ],
    challenge: "Add an onDoubleClick event or a 'Reset' button that clears both search and category.",
    files: {
      jsx: `function App() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const categories = ["All", "Web", "Layout", "JavaScript", "React"];

  const filtered = INITIAL_COURSES.filter((c) => {
    const matchCat = category === "All" || c.category === category;
    const matchText = c.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchText;
  });

  return (
    <main className="container">
      <section className="hero">
        <h1>React Event Handling</h1>
        <p>Filter courses in real time using onChange and onClick events.</p>
      </section>

      <div className="toolbar">
        <input
          className="input"
          style={{ flex: "1 1 220px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type to search..."
        />
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? "pill active" : "pill"}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="course-grid">
        {filtered.map((c) => (
          <article key={c.id} className="card">
            <span className="badge">{c.category}</span>
            <h3>{c.title}</h3>
            <p>{c.hours} Hours • {c.level}</p>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 14,
    title: "14. Conditional Rendering and Lists",
    shortTitle: "Conditionals & Lists",
    phase: "React Core",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Render lists efficiently with unique key props, and display empty states, loading banners, or badges conditionally.",
    whatChanged:
      "Added conditional empty-state card when filtered.length === 0, plus conditional 'Featured' badge for courses >= 10 hours.",
    concepts: [
      "Unique key prop in .map() lists",
      "Ternary operator (? :) and logical AND (&&)",
      "Graceful empty-state UI"
    ],
    explanation: [
      "Always give each list item a stable, unique key (like course.id) so React can track additions, removals, and reordering.",
      "Use {condition && <Badge />} for optional elements and {items.length === 0 ? <Empty /> : <Grid />} for fallback states."
    ],
    challenge: "Type 'zzzz' in the search box to trigger the conditional Empty State.",
    files: {
      jsx: `function App() {
  const [search, setSearch] = React.useState("");
  const [onlyLong, setOnlyLong] = React.useState(false);

  const filtered = INITIAL_COURSES.filter((c) => {
    const matchText = c.title.toLowerCase().includes(search.toLowerCase());
    const matchLength = !onlyLong || c.hours >= 10;
    return matchText && matchLength;
  });

  return (
    <main className="container">
      <div className="toolbar">
        <input
          className="input"
          style={{ flex: "1 1 220px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
        />
        <button
          className={onlyLong ? "pill active" : "pill"}
          onClick={() => setOnlyLong((v) => !v)}
        >
          10+ Hours Only
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "32px" }}>
          <h3>No matching courses found</h3>
          <p>Try clearing your search or toggling off the 10+ Hours filter.</p>
        </div>
      ) : (
        <div className="course-grid">
          {filtered.map((c) => (
            <article key={c.id} className="card">
              <div style={{ display: "flex", gap: "6px" }}>
                <span className="badge">{c.category}</span>
                {c.hours >= 10 && (
                  <span className="badge" style={{ background: "#fef3c7", color: "#b45309" }}>
                    Deep Dive
                  </span>
                )}
              </div>
              <h3>{c.title}</h3>
              <p>{c.hours} Hours • {c.level}</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 15,
    title: "15. React Forms and Validation",
    shortTitle: "Forms & Validation",
    phase: "React Core",
    hours: "6 Hours",
    mode: "react",
    summary:
      "Build controlled form inputs in React with real-time validation messages so students/instructors can add new courses safely.",
    whatChanged:
      "Added a controlled Add Course form with title/hours/category inputs, validation rules, and error display.",
    concepts: [
      "Controlled components (value + onChange)",
      "Form submission (onSubmit + e.preventDefault())",
      "Client-side validation & error state"
    ],
    explanation: [
      "In a controlled form, React state is the single source of truth for every input's value.",
      "Validating on submit (and clearing errors as the user types) prevents invalid or empty courses from entering state."
    ],
    challenge: "Try submitting an empty title to see the validation error, then add a valid course!",
    files: {
      jsx: `function App() {
  const [courses, setCourses] = React.useState(INITIAL_COURSES);
  const [title, setTitle] = React.useState("");
  const [hours, setHours] = React.useState("4");
  const [category, setCategory] = React.useState("React");
  const [error, setError] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError("Course title must be at least 3 characters.");
      return;
    }
    if (Number(hours) <= 0) {
      setError("Hours must be greater than 0.");
      return;
    }
    setCourses((prev) => [
      { id: Date.now(), title: title.trim(), category, hours: Number(hours), level: "Beginner" },
      ...prev
    ]);
    setTitle("");
    setHours("4");
    setError("");
  };

  return (
    <main className="container">
      <form className="card" onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <h3>Add New Course Module</h3>
        {error && (
          <p style={{ color: "#dc2626", fontWeight: 600, fontSize: "0.88rem" }}>{error}</p>
        )}
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <input
            className="input"
            style={{ flex: "2 1 200px" }}
            placeholder="Course title (min 3 chars)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="input"
            style={{ flex: "0 1 90px" }}
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <select
            className="input"
            style={{ flex: "1 1 120px" }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Layout">Layout</option>
          </select>
          <button className="btn primary" type="submit">Add Course</button>
        </div>
      </form>

      <div className="course-grid">
        {courses.map((c) => (
          <article key={c.id} className="card">
            <span className="badge">{c.category}</span>
            <h3>{c.title}</h3>
            <p>{c.hours} Hours</p>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 16,
    title: "16. React Hooks",
    shortTitle: "React Hooks",
    phase: "React Core",
    hours: "6 Hours",
    mode: "react",
    summary:
      "Go beyond useState with useEffect (side effects & timers) and useRef (focusing DOM inputs without re-renders).",
    whatChanged:
      "Added useEffect to update document.title and run a study timer, plus useRef to focus the search input via a button.",
    concepts: [
      "useEffect(callback, [dependencies]) & cleanup functions",
      "useRef() for direct DOM focus",
      "Rules of Hooks (top-level calls only)"
    ],
    explanation: [
      "useEffect runs after render and lets you synchronize with external systems (timers, document title, APIs).",
      "Always return a cleanup function from useEffect when setting up intervals or event listeners.",
      "useRef gives you a persistent reference to a DOM element—click 'Focus Search' to see it in action."
    ],
    challenge: "Click 'Focus Search' and watch the study timer tick using useEffect.",
    files: {
      jsx: `function App() {
  const [seconds, setSeconds] = React.useState(0);
  const [running, setRunning] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const searchRef = React.useRef(null);

  React.useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  React.useEffect(() => {
    document.title = "Study Time: " + seconds + "s";
  }, [seconds]);

  return (
    <main className="container">
      <section className="hero">
        <h1>React Hooks: useEffect & useRef</h1>
        <p>Live Study Timer: <strong>{seconds}s</strong></p>
        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <button className="btn" onClick={() => setRunning((r) => !r)}>
            {running ? "Pause Timer" : "Resume Timer"}
          </button>
          <button className="btn" onClick={() => searchRef.current && searchRef.current.focus()}>
            Focus Search Input
          </button>
        </div>
      </section>

      <input
        ref={searchRef}
        className="input"
        style={{ marginBottom: "16px" }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Click 'Focus Search Input' above to focus me with useRef..."
      />

      <div className="course-grid">
        {INITIAL_COURSES.filter((c) =>
          c.title.toLowerCase().includes(search.toLowerCase())
        ).map((c) => (
          <article key={c.id} className="card">
            <span className="badge">{c.category}</span>
            <h3>{c.title}</h3>
            <p>{c.hours} Hours</p>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 17,
    title: "17. React Router",
    shortTitle: "React Router",
    phase: "Ecosystem & Data",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Implement multi-page navigation (Catalog, Course Detail, About) in a Single Page Application without full browser reloads.",
    whatChanged:
      "Added route state (/courses, /courses/:id, /about) simulating React Router's Routes, Route, and Link navigation.",
    concepts: [
      "Client-side routing vs server page reloads",
      "Dynamic route parameters (/courses/:id)",
      "Active navigation links"
    ],
    explanation: [
      "In a full Vite app you install 'react-router-dom' and wrap your app in <BrowserRouter> with <Routes> and <Route path='/courses/:id' />.",
      "Here we model the exact same route-matching pattern so you can click any course to view its detail route and navigate back smoothly."
    ],
    challenge: "Click 'View Details' on any course card, then switch between Catalog and About.",
    files: {
      jsx: `function App() {
  const [route, setRoute] = React.useState("/courses");

  const selectedId = route.startsWith("/courses/")
    ? Number(route.split("/")[2])
    : null;
  const selectedCourse = INITIAL_COURSES.find((c) => c.id === selectedId);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">DevCourses Router</div>
          <nav className="nav-links">
            <button
              className={route.startsWith("/courses") ? "pill active" : "pill"}
              onClick={() => setRoute("/courses")}
            >
              Courses
            </button>
            <button
              className={route === "/about" ? "pill active" : "pill"}
              onClick={() => setRoute("/about")}
            >
              About
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        <div style={{ fontSize: "0.82rem", color: "#475569", marginBottom: "12px" }}>
          Current Route: <code>{route}</code>
        </div>

        {route === "/about" && (
          <div className="card">
            <h3>About This 120-Hour Track</h3>
            <p>Built with client-side routing so transitions between pages are instantaneous.</p>
          </div>
        )}

        {route === "/courses" && (
          <div className="course-grid">
            {INITIAL_COURSES.map((c) => (
              <article key={c.id} className="card">
                <span className="badge">{c.category}</span>
                <h3>{c.title}</h3>
                <div className="card-footer">
                  <span>{c.hours}h</span>
                  <button className="btn" onClick={() => setRoute("/courses/" + c.id)}>
                    View Details →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {selectedCourse && (
          <div className="card">
            <span className="badge">{selectedCourse.category}</span>
            <h2>{selectedCourse.title}</h2>
            <p>Duration: {selectedCourse.hours} Hours • Level: {selectedCourse.level}</p>
            <div style={{ marginTop: "12px" }}>
              <button className="btn" onClick={() => setRoute("/courses")}>
                ← Back to Catalog
              </button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 18,
    title: "18. React with Sass",
    shortTitle: "React with Sass",
    phase: "Ecosystem & Data",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Organize component styles with Sass/SCSS features: nesting, variables, mixins, and modular partial files.",
    whatChanged:
      "Added Sass-structured styling patterns (.course-card with nested &__header, &__badge, and &:hover states).",
    concepts: [
      "Installing sass in Vite (npm i -D sass)",
      "SCSS nesting (&:hover, &__title) and BEM naming",
      "Variables ($primary) and reusable @mixin patterns"
    ],
    explanation: [
      "Vite supports .scss files out of the box once you run `npm install -D sass`.",
      "Sass lets you nest child selectors cleanly and reuse mixins for shadows, gradients, and breakpoints.",
      "Below, we apply a BEM + Sass-inspired card design with smooth hover elevation."
    ],
    challenge: "Inspect the nested .sass-card rules in styles.css and tweak the hover transform.",
    files: {
      jsx: `function App() {
  return (
    <main className="container">
      <section className="hero">
        <h1>React with Sass (SCSS)</h1>
        <p>Clean, maintainable component styles using variables and BEM nesting.</p>
      </section>

      <div className="course-grid">
        {INITIAL_COURSES.slice(0, 3).map((c) => (
          <article key={c.id} className="sass-card">
            <div className="sass-card__top">
              <span className="sass-card__badge">{c.category}</span>
              <span className="sass-card__hours">{c.hours}h</span>
            </div>
            <h3 className="sass-card__title">{c.title}</h3>
            <p className="sass-card__level">Level: {c.level}</p>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: `${BASE_REACT_CSS}
/* Compiled from SCSS pattern: .sass-card { &__top, &__badge, &:hover } */
.sass-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.sass-card:hover {
  transform: translateY(-4px);
  border-color: #4f46e5;
  box-shadow: 0 12px 24px rgba(79, 70, 229, 0.12);
}
.sass-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.sass-card__badge {
  background: #eef2ff;
  color: #4f46e5;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
}
.sass-card__hours { font-size: 0.82rem; font-weight: 700; color: #475569; }
.sass-card__title { font-size: 1.05rem; margin-bottom: 4px; }
.sass-card__level { font-size: 0.88rem; color: #64748b; }`,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 19,
    title: "19. API Integration",
    shortTitle: "API Integration",
    phase: "Ecosystem & Data",
    hours: "6 Hours",
    mode: "react",
    summary:
      "Fetch remote JSON data asynchronously inside useEffect while handling loading spinners and error states gracefully.",
    whatChanged:
      "Added async data fetching simulation with loading, error, and Reload API button states.",
    concepts: [
      "async / await with fetch()",
      "Three UI states: loading, error, and data",
      "Handling network failures gracefully"
    ],
    explanation: [
      "Real apps load data from REST APIs or JSON endpoints (like /data/courses.json).",
      "Always track loading and error state so users see a clear indicator instead of a blank screen.",
      "Click 'Refetch Data' in the preview to see the async loading cycle in real time!"
    ],
    challenge: "Click 'Simulate Error' to test how the error banner and retry button behave.",
    files: {
      jsx: `function App() {
  const [courses, setCourses] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  const loadData = (shouldFail = false) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (shouldFail) {
        setError("503 Service Unavailable — Could not reach /api/courses.");
        setLoading(false);
        return;
      }
      setCourses(INITIAL_COURSES);
      setLoading(false);
    }, 650);
  };

  React.useEffect(() => {
    loadData(false);
  }, []);

  return (
    <main className="container">
      <div className="toolbar">
        <button className="btn primary" onClick={() => loadData(false)}>Refetch API</button>
        <button className="btn danger" onClick={() => loadData(true)}>Simulate Error</button>
      </div>

      {loading && <div className="card">Loading courses from API...</div>}
      {error && <div className="card" style={{ color: "#dc2626" }}>{error}</div>}

      {!loading && !error && (
        <div className="course-grid">
          {courses.map((c) => (
            <article key={c.id} className="card">
              <span className="badge">{c.category}</span>
              <h3>{c.title}</h3>
              <p>{c.hours} Hours</p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 20,
    title: "20. Browser Storage",
    shortTitle: "Browser Storage",
    phase: "Ecosystem & Data",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Persist student enrollments and notes in localStorage so data survives page refreshes.",
    whatChanged:
      "Connected enrolledIds and studentNote state to localStorage.getItem() and localStorage.setItem() via JSON.stringify.",
    concepts: [
      "localStorage.getItem / setItem / removeItem",
      "JSON.stringify() and JSON.parse()",
      "Lazy state initialization in useState(() => ...)"
    ],
    explanation: [
      "localStorage stores key-value strings in the browser. Use JSON.stringify() to save arrays/objects and JSON.parse() to read them back.",
      "Passing a function to useState(() => ...) reads localStorage only once on mount."
    ],
    challenge: "Enroll in a course, type a study note, and notice it persists in localStorage!",
    files: {
      jsx: `const KEY = "devcourses_enrolled_demo";

function App() {
  const [enrolled, setEnrolled] = React.useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(enrolled));
    } catch {}
  }, [enrolled]);

  const toggle = (id) => {
    setEnrolled((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <main className="container">
      <div className="toolbar" style={{ justifyContent: "space-between" }}>
        <strong>Saved in localStorage: {enrolled.length} courses</strong>
        <button className="btn danger" onClick={() => setEnrolled([])}>Clear Storage</button>
      </div>

      <div className="course-grid">
        {INITIAL_COURSES.map((c) => {
          const isDone = enrolled.includes(c.id);
          return (
            <article key={c.id} className="card">
              <span className="badge">{c.category}</span>
              <h3>{c.title}</h3>
              <button className={isDone ? "btn done" : "btn"} onClick={() => toggle(c.id)}>
                {isDone ? "Saved ✓" : "Save Course"}
              </button>
            </article>
          );
        })}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 21,
    title: "21. Context API",
    shortTitle: "Context API",
    phase: "Ecosystem & Data",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Eliminate prop drilling by sharing global state (theme + enrolled count) across deeply nested components using React Context.",
    whatChanged:
      "Created ThemeContext with Provider and consumed it directly inside Navbar and CourseCard using useContext().",
    concepts: [
      "React.createContext()",
      "<Context.Provider value={...}>",
      "React.useContext() hook"
    ],
    explanation: [
      "Passing props through 4 or 5 intermediate components ('prop drilling') gets messy.",
      "Context lets any descendant component subscribe directly to shared values like theme or user auth."
    ],
    challenge: "Click 'Toggle Theme' in the header and watch deeply nested cards adapt immediately.",
    files: {
      jsx: `const ThemeContext = React.createContext({ dark: false, toggle: () => {} });

function Navbar() {
  const { dark, toggle } = React.useContext(ThemeContext);
  return (
    <header className="site-header" style={{ background: dark ? "#1e293b" : "#fff", color: dark ? "#f8fafc" : "#0f172a" }}>
      <div className="header-inner">
        <div className="brand" style={{ color: dark ? "#a5b4fc" : "#4f46e5" }}>DevCourses Context</div>
        <button className="btn" onClick={toggle}>
          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>
    </header>
  );
}

function ThemedCard({ course }) {
  const { dark } = React.useContext(ThemeContext);
  return (
    <article
      className="card"
      style={{
        background: dark ? "#1e293b" : "#ffffff",
        color: dark ? "#f8fafc" : "#0f172a",
        borderColor: dark ? "#334155" : "#e2e8f0"
      }}
    >
      <span className="badge">{course.category}</span>
      <h3>{course.title}</h3>
      <p style={{ color: dark ? "#cbd5e1" : "#475569" }}>{course.hours} Hours</p>
    </article>
  );
}

function App() {
  const [dark, setDark] = React.useState(false);
  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      <div style={{ minHeight: "100vh", background: dark ? "#0f172a" : "#f8fafc" }}>
        <Navbar />
        <main className="container">
          <div className="course-grid">
            {INITIAL_COURSES.map((c) => <ThemedCard key={c.id} course={c} />)}
          </div>
        </main>
      </div>
    </ThemeContext.Provider>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 22,
    title: "22. CRUD Application Development",
    shortTitle: "CRUD App Development",
    phase: "Production & Project",
    hours: "8 Hours",
    mode: "react",
    summary:
      "Build full Create, Read, Update, and Delete (CRUD) operations on our DevCourses list with inline editing.",
    whatChanged:
      "Added Create form, inline Edit mode (Update), and Delete button on every course card.",
    concepts: [
      "Create: [...prev, newItem]",
      "Update: prev.map(item => item.id === id ? updated : item)",
      "Delete: prev.filter(item => item.id !== id)"
    ],
    explanation: [
      "Almost every real-world web application is built on CRUD operations.",
      "Notice how immutable array methods (.map for update, .filter for delete) keep React state predictable."
    ],
    challenge: "Create a new course, click Edit to rename it, and click Delete to remove a card.",
    files: {
      jsx: `function App() {
  const [courses, setCourses] = React.useState(INITIAL_COURSES);
  const [newTitle, setNewTitle] = React.useState("");
  const [editingId, setEditingId] = React.useState(null);
  const [editTitle, setEditTitle] = React.useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setCourses((prev) => [
      { id: Date.now(), title: newTitle.trim(), category: "Custom", hours: 5, level: "Beginner" },
      ...prev
    ]);
    setNewTitle("");
  };

  const handleSaveEdit = (id) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: editTitle.trim() || c.title } : c))
    );
    setEditingId(null);
  };

  const handleDelete = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <main className="container">
      <form className="toolbar" onSubmit={handleCreate}>
        <input
          className="input"
          style={{ flex: "1 1 220px" }}
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="New course title..."
        />
        <button className="btn primary" type="submit">+ Create</button>
      </form>

      <div className="course-grid">
        {courses.map((c) => (
          <article key={c.id} className="card">
            <span className="badge">{c.category}</span>
            {editingId === c.id ? (
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  className="input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <button className="btn primary" onClick={() => handleSaveEdit(c.id)}>Save</button>
              </div>
            ) : (
              <h3>{c.title}</h3>
            )}
            <div className="card-footer">
              <button
                className="btn"
                onClick={() => {
                  setEditingId(c.id);
                  setEditTitle(c.title);
                }}
              >
                Edit
              </button>
              <button className="btn danger" onClick={() => handleDelete(c.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 23,
    title: "23. React Performance Optimization Basics",
    shortTitle: "Performance Basics",
    phase: "Production & Project",
    hours: "5 Hours",
    mode: "react",
    summary:
      "Prevent unnecessary re-renders and expensive recalculations using React.memo, useMemo, and useCallback.",
    whatChanged:
      "Wrapped CourseItem in React.memo, memoized totalHours calculation with useMemo, and stabilized onSelect with useCallback.",
    concepts: [
      "React.memo() to skip re-renders when props are unchanged",
      "useMemo() for expensive derived calculations",
      "useCallback() for stable function references"
    ],
    explanation: [
      "When parent state changes (like typing a note), child components normally re-render too.",
      "Combining React.memo with useCallback ensures CourseItem only re-renders when its own props actually change."
    ],
    challenge: "Type in the 'Quick Note' box and see useMemo keep derived stats fast.",
    files: {
      jsx: `const CourseItem = React.memo(function CourseItem({ course, onPick }) {
  return (
    <article className="card">
      <span className="badge">{course.category}</span>
      <h3>{course.title}</h3>
      <div className="card-footer">
        <span>{course.hours}h</span>
        <button className="btn" onClick={() => onPick(course.title)}>Select</button>
      </div>
    </article>
  );
});

function App() {
  const [note, setNote] = React.useState("");
  const [selected, setSelected] = React.useState("None");

  const totalHours = React.useMemo(
    () => INITIAL_COURSES.reduce((sum, c) => sum + c.hours, 0),
    []
  );

  const handlePick = React.useCallback((title) => {
    setSelected(title);
  }, []);

  return (
    <main className="container">
      <div className="card" style={{ marginBottom: "16px" }}>
        <h3>Performance Demo (Memoized Total: {totalHours}h)</h3>
        <p>Selected: <strong>{selected}</strong></p>
        <input
          className="input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Typing here updates App without recreating handlePick..."
        />
      </div>
      <div className="course-grid">
        {INITIAL_COURSES.map((c) => (
          <CourseItem key={c.id} course={c} onPick={handlePick} />
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 24,
    title: "24. Testing and Debugging Basics",
    shortTitle: "Testing & Debugging",
    phase: "Production & Project",
    hours: "4 Hours",
    mode: "react",
    summary:
      "Write unit assertions for pure helper functions, inspect component state, and verify edge cases before shipping.",
    whatChanged:
      "Added an interactive unit-test runner right inside the app to verify filterCourses() and getTotalHours() assertions.",
    concepts: [
      "Unit testing pure functions (Vitest / Jest style)",
      "Testing edge cases (empty search, case-insensitivity)",
      "React Developer Tools & console debugging"
    ],
    explanation: [
      "Keeping business logic (filtering, totals, validation) in pure functions makes it trivial to test.",
      "Click 'Run Unit Tests' in the preview to execute live assertions against our course helpers!"
    ],
    challenge: "Change one expected value in the tests array to see a failing assertion caught immediately.",
    files: {
      jsx: `function filterCourses(list, query) {
  return list.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()));
}

function getTotalHours(list) {
  return list.reduce((sum, c) => sum + c.hours, 0);
}

function App() {
  const [results, setResults] = React.useState([]);

  const runTests = () => {
    const cases = [
      {
        name: "filterCourses finds 'React' modules",
        pass: filterCourses(INITIAL_COURSES, "react").length === 2
      },
      {
        name: "filterCourses is case-insensitive",
        pass: filterCourses(INITIAL_COURSES, "HTML").length === 1
      },
      {
        name: "getTotalHours sums all 5 sample courses to 52h",
        pass: getTotalHours(INITIAL_COURSES) === 52
      }
    ];
    setResults(cases);
  };

  return (
    <main className="container">
      <section className="hero">
        <h1>Testing & Debugging Basics</h1>
        <p>Verify your helper logic with automated assertions.</p>
        <button className="btn" style={{ marginTop: "10px" }} onClick={runTests}>
          ▶ Run Unit Tests
        </button>
      </section>

      <div className="course-grid">
        {results.map((t) => (
          <article key={t.name} className="card">
            <span
              className="badge"
              style={{
                background: t.pass ? "#ecfdf5" : "#fef2f2",
                color: t.pass ? "#059669" : "#dc2626"
              }}
            >
              {t.pass ? "PASS ✓" : "FAIL ✕"}
            </span>
            <h3>{t.name}</h3>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  },
  {
    id: 25,
    title: "25. Project Development",
    shortTitle: "Project Development",
    phase: "Production & Project",
    hours: "10 Hours",
    mode: "react",
    summary:
      "Capstone! Combine everything from Modules 1–24 into a complete, responsive, persistent CRUD + Search + Filter React application.",
    whatChanged:
      "Unified Context, localStorage persistence, Search, Category Filters, Add Form, Enroll Toggle, and Delete into one polished DevCourses app.",
    concepts: [
      "Full end-to-end React architecture",
      "Responsive layout + interactive state + persistence",
      "Production readiness & clean component boundaries"
    ],
    explanation: [
      "Congratulations on completing the 120-Hour React Programming track!",
      "This capstone brings together semantic HTML, responsive CSS Grid, ES6, Components, Props, Hooks, Forms, Storage, and CRUD in one cohesive app.",
      "Test it across Mobile (375px), Tablet (768px), and Desktop viewports!"
    ],
    challenge:
      "Add a new course, filter by category, enroll in modules, and resize the preview to verify mobile responsiveness.",
    files: {
      jsx: `const STORAGE_KEY = "devcourses_capstone_v1";

function App() {
  const [courses, setCourses] = React.useState(INITIAL_COURSES);
  const [enrolled, setEnrolled] = React.useState(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      return s ? JSON.parse(s) : [1];
    } catch {
      return [1];
    }
  });
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [title, setTitle] = React.useState("");

  React.useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolled)); } catch {}
  }, [enrolled]);

  const categories = ["All", "Web", "Layout", "JavaScript", "React"];

  const visible = React.useMemo(() => {
    return courses.filter((c) => {
      const matchCat = category === "All" || c.category === category;
      const matchText = c.title.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchText;
    });
  }, [courses, category, search]);

  const toggleEnroll = (id) => {
    setEnrolled((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addCourse = (e) => {
    e.preventDefault();
    if (title.trim().length < 3) return;
    setCourses((prev) => [
      { id: Date.now(), title: title.trim(), category: "React", hours: 6, level: "Intermediate" },
      ...prev
    ]);
    setTitle("");
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    setEnrolled((prev) => prev.filter((x) => x !== id));
  };

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">DevCourses Capstone</div>
          <span className="pill-badge">Enrolled: {enrolled.length} / {courses.length}</span>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>120-Hour React Capstone App</h1>
          <p>Responsive UI + Search + Filters + CRUD + localStorage Persistence.</p>
        </section>

        <form className="toolbar" onSubmit={addCourse}>
          <input
            className="input"
            style={{ flex: "1 1 220px" }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a custom React module..."
          />
          <button className="btn primary" type="submit">+ Add Module</button>
        </form>

        <div className="toolbar">
          <input
            className="input"
            style={{ flex: "1 1 200px" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search modules..."
          />
          {categories.map((cat) => (
            <button
              key={cat}
              className={category === cat ? "pill active" : "pill"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="course-grid">
          {visible.map((c) => {
            const isDone = enrolled.includes(c.id);
            return (
              <article key={c.id} className="card">
                <span className="badge">{c.category}</span>
                <h3>{c.title}</h3>
                <p>{c.level} • {c.hours} Hours</p>
                <div className="card-footer">
                  <button
                    className={isDone ? "btn done" : "btn"}
                    onClick={() => toggleEnroll(c.id)}
                  >
                    {isDone ? "Enrolled ✓" : "Enroll"}
                  </button>
                  <button className="btn danger" onClick={() => deleteCourse(c.id)}>
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}`,
      css: BASE_REACT_CSS,
      data: SAMPLE_DATA_JS
    }
  }
];
