const SHOP_CSS = `/*
  WHY THIS FILE EXISTS: styles.css defines the visual design of our ShopCraft store.
  WHAT IT DOES: Styles the header, search bar, filter pills, buttons, and responsive product grid.
  WHERE IT IS USED: Applied to all React storefront lessons (Lessons 6–21).
*/

/* 1. Theme Color & Spacing Variables */
:root {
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

/* 2. Box-Sizing Reset */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
}

/* 3. Store Header & Cart Badge */
.store-header {
  background: var(--primary);
  color: #ffffff;
  padding: 16px;
}

.header-inner {
  max-width: 1040px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.store-header h1 {
  font-size: 1.3rem;
}

.cart-pill {
  background: rgba(255, 255, 255, 0.2);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.84rem;
  font-weight: 700;
}

/* 4. Main Container & Search/Filter Toolbar */
.container {
  max-width: 1040px;
  margin: 0 auto;
  padding: 20px 16px;
}

.toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
  align-items: center;
}

.input {
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  font-size: 0.92rem;
  background: var(--surface);
  color: var(--text);
}

/* 5. Action Buttons & Category Filter Pills */
.btn {
  padding: 8px 13px;
  border-radius: 8px;
  border: 1px solid var(--primary);
  background: var(--primary-soft);
  color: var(--primary);
  font-weight: 600;
  font-size: 0.84rem;
  cursor: pointer;
}

.btn.primary {
  background: var(--primary);
  color: #ffffff;
}

.btn.done {
  border-color: var(--success);
  background: var(--success-soft);
  color: var(--success);
}

.btn.danger {
  border-color: var(--danger);
  background: var(--danger-soft);
  color: var(--danger);
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.pill {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.pill.active {
  background: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
}

/* 6. Responsive Product Grid (1 col mobile -> 2 col tablet -> 3 col desktop) */
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

/* 7. Individual Product Card */
.product-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);
}

.badge {
  align-self: flex-start;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
}

.price {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary);
}

.card-footer {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}`;

const SHOP_DATA = `// WHY THIS FILE EXISTS: data.js stores our sample E-Commerce product catalog.
// WHAT IT DOES: Provides INITIAL_PRODUCTS so every React lesson starts with real store data.
// WHERE IT IS USED: Referenced in App.jsx to render ProductCards, filters, and the cart.

const INITIAL_PRODUCTS = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 79, inStock: true },
  { id: 2, name: "Aluminum Laptop Stand", category: "Accessories", price: 39, inStock: true },
  { id: 3, name: "USB-C Multiport Hub", category: "Peripherals", price: 49, inStock: true },
  { id: 4, name: "Mechanical Keyboard", category: "Peripherals", price: 89, inStock: false },
  { id: 5, name: "Studio Desk Lamp", category: "Accessories", price: 45, inStock: true }
];`;

export const REACT_LESSONS = [
  {
    id: 6,
    title: "6. Introduction to React and Project Setup",
    shortTitle: "Intro to React & Setup",
    phase: "React Core",
    hours: 4,
    mode: "react",
    learningGoals: [
      "Understand why React replaces manual innerHTML updates in an e-commerce UI",
      "Know the structure of a Vite + React project (src/main.jsx, src/App.jsx)",
      "Render your first React storefront component"
    ],
    explanation:
      "In Lessons 1–5 we updated the product grid manually using innerHTML. React lets you write declarative UI functions: you describe what the ShopCraft storefront looks like, and React updates the DOM automatically.",
    instructions: [
      "In a local terminal, run `npm create vite@latest shopcraft -- --template react` and `npm install`.",
      "Open `src/App.jsx` and define `function App()` returning the store header and a starter product card.",
      "Use `className` instead of `class` in JSX because `class` is a reserved JavaScript keyword."
    ],
    codeExplanation: [
      { code: "function App() { return (...); }", detail: "Root React component that returns the JSX for our storefront." },
      { code: "className=\"store-header\"", detail: "Applies CSS classes in React JSX." }
    ],
    expectedResult: "The ShopCraft store renders declaratively via React with a header and a starter product card.",
    exercise: "Edit the product name or price inside App() and watch React update the preview immediately.",
    checklist: [
      "I understand how React replaces manual innerHTML updates",
      "I know the role of index.html, main.jsx, and App.jsx in Vite"
    ],
    commonMistakes: [
      { mistake: "Using class='...' instead of className='...'", fix: "Always use className in React JSX." }
    ],
    files: {
      jsx: `function App() {
  return (
    <div>
      <header className="store-header">
        <div className="header-inner">
          <h1>ShopCraft Store</h1>
          <span className="cart-pill">React + Vite</span>
        </div>
      </header>
      <main className="container">
        <div className="product-grid">
          <article className="product-card">
            <span className="badge">Audio</span>
            <h3>Wireless Headphones</h3>
            <p className="price">$79</p>
          </article>
        </div>
      </main>
    </div>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 7,
    title: "7. JSX and React Components",
    shortTitle: "JSX & Components",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Embed JavaScript expressions inside JSX with { }",
      "Split the store into reusable <StoreHeader /> and <ProductCard /> components",
      "Group sibling elements with React Fragments <>...</>"
    ],
    explanation:
      "Large storefronts are built from small, reusable pieces. We split ShopCraft into <StoreHeader /> and <ProductCard /> components so each part is easy to read and reuse.",
    instructions: [
      "Create `function StoreHeader()` for the top banner and cart badge.",
      "Create `function ProductCard()` for a single product card.",
      "Compose `<StoreHeader />` and `<ProductCard />` inside `App()` wrapped in `<>...</>`."
    ],
    codeExplanation: [
      { code: "<>...</>", detail: "A React Fragment groups elements without adding an extra <div>." },
      { code: "<ProductCard />", detail: "Renders an independent instance of our product card component." }
    ],
    expectedResult: "ShopCraft displays StoreHeader and two ProductCard components.",
    exercise: "Add a <StoreFooter /> component and render it below <main> in App().",
    checklist: [
      "I can split a storefront into reusable PascalCase components",
      "I know how Fragments <>...</> group elements"
    ],
    commonMistakes: [
      { mistake: "Naming a component lowercase like function productCard()", fix: "React requires Capitalized names (ProductCard) for custom components." }
    ],
    files: {
      jsx: `function StoreHeader() {
  return (
    <header className="store-header">
      <div className="header-inner">
        <h1>ShopCraft Store</h1>
        <span className="cart-pill">Components</span>
      </div>
    </header>
  );
}

function ProductCard() {
  return (
    <article className="product-card">
      <span className="badge">Audio</span>
      <h3>Wireless Headphones</h3>
      <p className="price">$79</p>
    </article>
  );
}

function App() {
  return (
    <>
      <StoreHeader />
      <main className="container">
        <div className="product-grid">
          <ProductCard />
          <ProductCard />
        </div>
      </main>
    </>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 8,
    title: "8. Props and Component Communication",
    shortTitle: "Props & Communication",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Pass product data (name, category, price) to <ProductCard /> via props",
      "Render all products from INITIAL_PRODUCTS using .map()",
      "Pass a callback prop so clicking 'Quick View' notifies the parent App"
    ],
    explanation:
      "Props let us reuse one <ProductCard /> component to display every unique product in our catalog. Callback props let the child card notify the parent App when a shopper clicks a button.",
    instructions: [
      "Update `ProductCard({ product, onQuickView })` to destructure its props.",
      "Map over `INITIAL_PRODUCTS` in `App()` and pass `product={item}` and `onQuickView={handleQuickView}`.",
      "Display `{product.name}`, `{product.category}`, and `${product.price}` inside the card."
    ],
    codeExplanation: [
      { code: "function ProductCard({ product, onQuickView })", detail: "Destructures the product object and click callback passed from App." },
      { code: "onClick={() => onQuickView(product)}", detail: "Sends the clicked product object back up to the parent App." }
    ],
    expectedResult: "All 5 products from INITIAL_PRODUCTS render with their own prices and a working Quick View button.",
    exercise: "Click 'Quick View' on any product card to test child-to-parent communication.",
    checklist: [
      "I know how props flow down from App to ProductCard",
      "I can pass a callback function prop to handle clicks"
    ],
    commonMistakes: [
      { mistake: "Modifying props directly inside ProductCard", fix: "Props are read-only; keep mutable data in parent state." }
    ],
    files: {
      jsx: `function ProductCard({ product, onQuickView }) {
  return (
    <article className="product-card">
      <span className="badge">{product.category}</span>
      <h3>{product.name}</h3>
      <div className="card-footer">
        <span className="price">\${product.price}</span>
        <button className="btn" onClick={() => onQuickView(product)}>
          Quick View
        </button>
      </div>
    </article>
  );
}

function App() {
  const handleQuickView = (p) => {
    alert(p.name + " — $" + p.price + " (" + p.category + ")");
  };

  return (
    <>
      <header className="store-header">
        <div className="header-inner">
          <h1>ShopCraft Store</h1>
          <span className="cart-pill">{INITIAL_PRODUCTS.length} Products</span>
        </div>
      </header>
      <main className="container">
        <div className="product-grid">
          {INITIAL_PRODUCTS.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onQuickView={handleQuickView}
            />
          ))}
        </div>
      </main>
    </>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 9,
    title: "9. State Management and Event Handling",
    shortTitle: "State & Events",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Manage Shopping Cart items with React.useState([])",
      "Handle 'Add to Cart' and 'Clear Cart' click events",
      "Compute live Cart count and subtotal from state"
    ],
    explanation:
      "With useState, ShopCraft remembers what the shopper puts in their cart. Clicking 'Add to Cart' updates the cart state and re-renders the header badge automatically.",
    instructions: [
      "Initialize `const [cart, setCart] = React.useState([])` in `App()`.",
      "Write `addToCart(product)` using `setCart((prev) => [...prev, product])`.",
      "Compute `subtotal = cart.reduce((sum, p) => sum + p.price, 0)` and show it in the header."
    ],
    codeExplanation: [
      { code: "setCart((prev) => [...prev, product])", detail: "Immutably appends the selected product to the cart array." },
      { code: "cart.reduce((sum, p) => sum + p.price, 0)", detail: "Calculates the live cart total directly from state." }
    ],
    expectedResult: "Clicking 'Add to Cart' updates the header Cart counter and dollar subtotal in real time.",
    exercise: "Add 3 items to the cart, then click 'Clear' in the header.",
    checklist: [
      "I can update array state immutably with the spread operator",
      "I know how to derive cart subtotal from state"
    ],
    commonMistakes: [
      { mistake: "Using cart.push(product) directly", fix: "Mutating state directly won't trigger a re-render; always use setCart([...prev, product])." }
    ],
    files: {
      jsx: `function App() {
  const [cart, setCart] = React.useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <header className="store-header">
        <div className="header-inner">
          <h1>ShopCraft Store</h1>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span className="cart-pill">Cart: {cart.length} (\${subtotal})</span>
            {cart.length > 0 && (
              <button className="btn" onClick={() => setCart([])}>Clear</button>
            )}
          </div>
        </div>
      </header>
      <main className="container">
        <div className="product-grid">
          {INITIAL_PRODUCTS.map((p) => (
            <article key={p.id} className="product-card">
              <span className="badge">{p.category}</span>
              <h3>{p.name}</h3>
              <div className="card-footer">
                <span className="price">\${p.price}</span>
                <button className="btn primary" onClick={() => addToCart(p)}>
                  + Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 10,
    title: "10. Conditional Rendering and Lists",
    shortTitle: "Conditionals & Lists",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Filter products by category pills (All, Audio, Accessories, Peripherals)",
      "Disable 'Add to Cart' and show an 'Out of Stock' badge when inStock is false",
      "Render a friendly empty state when search finds 0 products"
    ],
    explanation:
      "Real stores have categories and out-of-stock items. Conditional rendering lets us disable buttons on sold-out products and show a helpful message when no products match a search.",
    instructions: [
      "Add `category` and `search` states to filter `INITIAL_PRODUCTS`.",
      "Check `product.inStock` to conditionally render an 'Out of Stock' badge and `disabled={!product.inStock}`.",
      "Render an empty-state card when `visible.length === 0`."
    ],
    codeExplanation: [
      { code: "disabled={!p.inStock}", detail: "Disables the Add button automatically for out-of-stock products." },
      { code: "{visible.length === 0 ? <Empty /> : <Grid />}", detail: "Shows a helpful fallback message instead of a blank page." }
    ],
    expectedResult: "Category pills filter products, Mechanical Keyboard shows 'Out of Stock' with a disabled button, and searching 'xyz' shows an empty state.",
    exercise: "Click 'Peripherals' to see Mechanical Keyboard's Out of Stock badge.",
    checklist: [
      "I use unique key={p.id} props on every product card",
      "I conditionally disable buttons and show stock badges"
    ],
    commonMistakes: [
      { mistake: "Using array index as key when filtering products", fix: "Always use a unique product ID like key={p.id}." }
    ],
    files: {
      jsx: `function App() {
  const [category, setCategory] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const categories = ["All", "Audio", "Accessories", "Peripherals"];

  const visible = INITIAL_PRODUCTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="container">
      <div className="toolbar">
        <input
          className="input"
          style={{ flex: "1 1 200px" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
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

      {visible.length === 0 ? (
        <div className="product-card" style={{ textAlign: "center", padding: "28px" }}>
          <strong>No products match "{search}"</strong>
          <small>Try clearing your search or choosing "All".</small>
        </div>
      ) : (
        <div className="product-grid">
          {visible.map((p) => (
            <article key={p.id} className="product-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="badge">{p.category}</span>
                {!p.inStock && (
                  <span className="badge" style={{ background: "#fef2f2", color: "#dc2626" }}>
                    Out of Stock
                  </span>
                )}
              </div>
              <h3>{p.name}</h3>
              <div className="card-footer">
                <span className="price">\${p.price}</span>
                <button className="btn primary" disabled={!p.inStock}>
                  {p.inStock ? "Add to Cart" : "Sold Out"}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 11,
    title: "11. Forms and Validation",
    shortTitle: "Forms & Validation",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Build a controlled 'Add New Product' seller form in React",
      "Validate product name (min 3 chars) and price (> $0)",
      "Display clear validation errors before updating the catalog"
    ],
    explanation:
      "Store admins need to add new products safely. Controlled inputs keep form values in React state so we can validate product names and prices before adding them to the storefront.",
    instructions: [
      "Create `name`, `price`, `category`, and `error` states.",
      "Validate `name.trim().length < 3` and `Number(price) <= 0` inside `handleSubmit`.",
      "Prepend the validated product to `products` and reset the form."
    ],
    codeExplanation: [
      { code: "if (Number(price) <= 0) { setError(...); return; }", detail: "Prevents $0 or negative prices from entering the catalog." }
    ],
    expectedResult: "Invalid inputs show a red error message; valid submissions add a new product card immediately.",
    exercise: "Try submitting an empty name or price 0, then add a valid product.",
    checklist: [
      "I built controlled inputs with value and onChange",
      "I validated both text length and numeric price"
    ],
    commonMistakes: [
      { mistake: "Forgetting e.preventDefault() on form submit", fix: "Always call e.preventDefault() so the page doesn't reload." }
    ],
    files: {
      jsx: `function App() {
  const [products, setProducts] = React.useState(INITIAL_PRODUCTS);
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("29");
  const [category, setCategory] = React.useState("Accessories");
  const [error, setError] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError("Product name must be at least 3 characters.");
      return;
    }
    if (Number(price) <= 0) {
      setError("Price must be greater than $0.");
      return;
    }
    setProducts((prev) => [
      { id: Date.now(), name: name.trim(), category, price: Number(price), inStock: true },
      ...prev
    ]);
    setName("");
    setPrice("29");
    setError("");
  };

  return (
    <main className="container">
      <form className="product-card" onSubmit={handleSubmit} style={{ marginBottom: "16px" }}>
        <strong>Add New Product to Store</strong>
        {error && <small style={{ color: "#dc2626", fontWeight: 600 }}>{error}</small>}
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <input className="input" style={{ flex: "2 1 180px" }} placeholder="Product name..." value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" style={{ flex: "0 1 90px" }} type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="Accessories">Accessories</option>
            <option value="Audio">Audio</option>
            <option value="Peripherals">Peripherals</option>
          </select>
          <button className="btn primary" type="submit">+ Add Product</button>
        </div>
      </form>
      <div className="product-grid">
        {products.map((p) => (
          <article key={p.id} className="product-card">
            <span className="badge">{p.category}</span>
            <h3>{p.name}</h3>
            <span className="price">\${p.price}</span>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 12,
    title: "12. React Hooks",
    shortTitle: "React Hooks",
    phase: "React Core",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Build a live Flash Sale countdown timer with useEffect",
      "Clean up intervals properly on unmount",
      "Focus the store search bar programmatically with useRef"
    ],
    explanation:
      "Hooks power real-time store features. We use useEffect to run a Flash Sale countdown timer and useRef to jump straight to the search input when a shopper clicks 'Quick Search'.",
    instructions: [
      "Use `useEffect` with `setInterval` to count down `secondsLeft` and return `() => clearInterval(id)`.",
      "Attach `searchRef = React.useRef(null)` to the search `<input>`."
    ],
    codeExplanation: [
      { code: "return () => clearInterval(id);", detail: "Cleans up the timer so intervals never stack up." },
      { code: "searchRef.current.focus()", detail: "Imperatively focuses the search input using useRef." }
    ],
    expectedResult: "A live Flash Sale banner counts down every second, and 'Quick Search' focuses the input.",
    exercise: "Click 'Quick Search' and watch the Flash Sale countdown tick.",
    checklist: [
      "I know how to clean up timers inside useEffect",
      "I used useRef to focus a DOM element"
    ],
    commonMistakes: [
      { mistake: "Forgetting the cleanup function in useEffect", fix: "Always return () => clearInterval(id) for intervals." }
    ],
    files: {
      jsx: `function App() {
  const [secondsLeft, setSecondsLeft] = React.useState(600);
  const [search, setSearch] = React.useState("");
  const searchRef = React.useRef(null);

  React.useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <main className="container">
      <div className="product-card" style={{ marginBottom: "16px", background: "#eef2ff", borderColor: "#c7d2fe" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <strong>⚡ Flash Sale Ends In: {mins}:{secs}</strong>
          <button className="btn primary" onClick={() => searchRef.current && searchRef.current.focus()}>
            Quick Search (useRef)
          </button>
        </div>
      </div>
      <input
        ref={searchRef}
        className="input"
        style={{ width: "100%", marginBottom: "16px" }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search Flash Sale products..."
      />
      <div className="product-grid">
        {INITIAL_PRODUCTS.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())).map((p) => (
          <article key={p.id} className="product-card">
            <span className="badge">{p.category}</span>
            <h3>{p.name}</h3>
            <span className="price">\${p.price}</span>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 13,
    title: "13. React Router",
    shortTitle: "React Router",
    phase: "Ecosystem & Data",
    hours: 5,
    mode: "react",
    learningGoals: [
      "Navigate between Shop (/shop), Product Detail (/products/:id), and Cart (/cart)",
      "Extract dynamic product IDs from the route URL"
    ],
    explanation:
      "E-commerce apps need dedicated product detail pages and a cart view without reloading the browser. Here we model `/shop`, `/products/:id`, and `/cart` routes.",
    instructions: [
      "Store the active route in state and parse `/products/:id` to find the matching product.",
      "Render the Shop grid, Product Detail view, or Cart summary based on `route`."
    ],
    codeExplanation: [
      { code: "route.startsWith('/products/')", detail: "Matches dynamic product URLs like /products/1 and loads that product." }
    ],
    expectedResult: "Clicking 'View Product' opens its detail page; clicking 'Cart' opens the cart route.",
    exercise: "Open a product detail page, add it to the cart, then visit the /cart route.",
    checklist: [
      "I understand dynamic route parameters like /products/:id"
    ],
    commonMistakes: [
      { mistake: "Using <a href='/cart'> in a Single Page App", fix: "Use React Router's <Link to='/cart'> to avoid full page reloads." }
    ],
    files: {
      jsx: `function App() {
  const [route, setRoute] = React.useState("/shop");
  const [cart, setCart] = React.useState([]);

  const productId = route.startsWith("/products/") ? Number(route.split("/")[2]) : null;
  const activeProduct = INITIAL_PRODUCTS.find((p) => p.id === productId);

  return (
    <>
      <header className="store-header">
        <div className="header-inner">
          <h1>ShopCraft</h1>
          <nav style={{ display: "flex", gap: "8px" }}>
            <button className="btn" onClick={() => setRoute("/shop")}>Shop</button>
            <button className="btn" onClick={() => setRoute("/cart")}>Cart ({cart.length})</button>
          </nav>
        </div>
      </header>
      <main className="container">
        <p style={{ marginBottom: "12px", fontSize: "0.85rem", color: "#475569" }}>Route: <code>{route}</code></p>
        {route === "/cart" && (
          <div className="product-card">
            <h3>Shopping Cart ({cart.length} items)</h3>
            {cart.length === 0 ? <p>Your cart is empty.</p> : cart.map((c, i) => <div key={i}>{c.name} — \${c.price}</div>)}
          </div>
        )}
        {route === "/shop" && (
          <div className="product-grid">
            {INITIAL_PRODUCTS.map((p) => (
              <article key={p.id} className="product-card">
                <span className="badge">{p.category}</span>
                <h3>{p.name}</h3>
                <div className="card-footer">
                  <span className="price">\${p.price}</span>
                  <button className="btn" onClick={() => setRoute("/products/" + p.id)}>View →</button>
                </div>
              </article>
            ))}
          </div>
        )}
        {activeProduct && (
          <div className="product-card">
            <span className="badge">{activeProduct.category}</span>
            <h2>{activeProduct.name}</h2>
            <p className="price">\${activeProduct.price}</p>
            <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
              <button className="btn primary" onClick={() => setCart((c) => [...c, activeProduct])}>Add to Cart</button>
              <button className="btn" onClick={() => setRoute("/shop")}>← Back to Shop</button>
            </div>
          </div>
        )}
      </main>
    </>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 14,
    title: "14. React with Sass",
    shortTitle: "React with Sass",
    phase: "Ecosystem & Data",
    hours: 4,
    mode: "react",
    learningGoals: [
      "Style e-commerce product cards with Sass/SCSS nesting and BEM classes",
      "Create smooth hover elevation and price tag accents"
    ],
    explanation:
      "Sass (.scss) keeps storefront stylesheets modular with variables and BEM nesting (.shop-card__title, .shop-card:hover).",
    instructions: [
      "Apply `.shop-card`, `.shop-card__top`, and `.shop-card__price` BEM classes.",
      "Add hover elevation in styles.css."
    ],
    codeExplanation: [
      { code: ".shop-card:hover { transform: translateY(-4px); }", detail: "Lifts the product card smoothly when hovered." }
    ],
    expectedResult: "Product cards lift smoothly with an indigo border highlight on hover.",
    exercise: "Hover over the product cards and tweak the hover shadow in styles.css.",
    checklist: [
      "I understand BEM naming and Sass nesting for product cards"
    ],
    commonMistakes: [
      { mistake: "Deeply nesting 5+ selectors in SCSS", fix: "Keep SCSS nesting to 2–3 levels max." }
    ],
    files: {
      jsx: `function App() {
  return (
    <main className="container">
      <div className="product-grid">
        {INITIAL_PRODUCTS.slice(0, 3).map((p) => (
          <article key={p.id} className="shop-card">
            <div className="shop-card__top">
              <span className="shop-card__badge">{p.category}</span>
              <span className="shop-card__price">\${p.price}</span>
            </div>
            <h3 className="shop-card__title">{p.name}</h3>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: `${SHOP_CSS}
.shop-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease; }
.shop-card:hover { transform: translateY(-4px); border-color: #4f46e5; box-shadow: 0 12px 24px rgba(79,70,229,0.12); }
.shop-card__top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.shop-card__badge { background: #eef2ff; color: #4f46e5; font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.shop-card__price { font-size: 1.15rem; font-weight: 800; color: #4f46e5; }
.shop-card__title { font-size: 1.05rem; }`,
      data: SHOP_DATA
    }
  },
  {
    id: 15,
    title: "15. API Integration",
    shortTitle: "API Integration",
    phase: "Ecosystem & Data",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Load products asynchronously inside useEffect",
      "Handle loading, error, and product catalog states"
    ],
    explanation:
      "Online stores fetch products from a backend API. Handling loading and error states ensures shoppers never stare at a broken or blank screen.",
    instructions: [
      "Track `loading` and `error` states alongside `products`.",
      "Provide Refetch and Simulate Error buttons to test both outcomes."
    ],
    codeExplanation: [
      { code: "if (loading) return <div ...>Loading...</div>;", detail: "Shows immediate feedback while waiting for the API." }
    ],
    expectedResult: "Clicking Refetch shows a brief loading state; Simulate Error displays an error banner.",
    exercise: "Click 'Simulate Error' and then 'Refetch Catalog'.",
    checklist: [
      "I handle loading, error, and data states in API fetches"
    ],
    commonMistakes: [
      { mistake: "Forgetting to set loading back to false inside catch()", fix: "Always stop loading in both success and error branches (or finally)." }
    ],
    files: {
      jsx: `function App() {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  const fetchCatalog = (fail = false) => {
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (fail) {
        setError("503 Service Unavailable — Failed to load products.");
        setLoading(false);
        return;
      }
      setProducts(INITIAL_PRODUCTS);
      setLoading(false);
    }, 600);
  };

  React.useEffect(() => { fetchCatalog(false); }, []);

  return (
    <main className="container">
      <div className="toolbar">
        <button className="btn primary" onClick={() => fetchCatalog(false)}>Refetch Catalog</button>
        <button className="btn danger" onClick={() => fetchCatalog(true)}>Simulate Error</button>
      </div>
      {loading && <div className="product-card">Loading products from API...</div>}
      {error && <div className="product-card" style={{ color: "#dc2626" }}>{error}</div>}
      {!loading && !error && (
        <div className="product-grid">
          {products.map((p) => (
            <article key={p.id} className="product-card">
              <span className="badge">{p.category}</span>
              <h3>{p.name}</h3>
              <span className="price">\${p.price}</span>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 16,
    title: "16. Browser Storage",
    shortTitle: "Browser Storage",
    phase: "Ecosystem & Data",
    hours: 4,
    mode: "react",
    learningGoals: [
      "Persist the shopper's Cart in localStorage with JSON.stringify()",
      "Restore saved Cart items on reload using lazy useState"
    ],
    explanation:
      "Shoppers expect their cart to stay intact if they refresh the page. localStorage saves the cart array as a JSON string in the browser.",
    instructions: [
      "Read `localStorage.getItem(CART_KEY)` inside `useState(() => ...)`.",
      "Save `cart` to `localStorage` inside `useEffect`."
    ],
    codeExplanation: [
      { code: "localStorage.setItem(CART_KEY, JSON.stringify(cart))", detail: "Serializes the cart array to JSON so browser storage can save it." }
    ],
    expectedResult: "Items added to the cart remain saved in localStorage; Clear Cart empties storage.",
    exercise: "Add two products to the cart, then click 'Clear Cart'.",
    checklist: [
      "I know how to save and restore a shopping cart in localStorage"
    ],
    commonMistakes: [
      { mistake: "Calling JSON.parse(null) without checking if saved exists", fix: "Always check `saved ? JSON.parse(saved) : []`." }
    ],
    files: {
      jsx: `const CART_KEY = "shopcraft_cart_demo_v1";

function App() {
  const [cart, setCart] = React.useState(() => {
    try {
      const s = localStorage.getItem(CART_KEY);
      return s ? JSON.parse(s) : [];
    } catch { return []; }
  });

  React.useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  const subtotal = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <main className="container">
      <div className="toolbar" style={{ justifyContent: "space-between" }}>
        <strong>Saved Cart: {cart.length} items (\${subtotal})</strong>
        <button className="btn danger" onClick={() => setCart([])}>Clear Cart</button>
      </div>
      <div className="product-grid">
        {INITIAL_PRODUCTS.map((p) => (
          <article key={p.id} className="product-card">
            <h3>{p.name}</h3>
            <div className="card-footer">
              <span className="price">\${p.price}</span>
              <button className="btn primary" onClick={() => setCart((c) => [...c, p])}>+ Add</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 17,
    title: "17. Context API",
    shortTitle: "Context API",
    phase: "Ecosystem & Data",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Share Cart state globally with React Context instead of prop drilling",
      "Consume CartContext in both Header and ProductCard via useContext"
    ],
    explanation:
      "In an e-commerce app, the Navbar, ProductCard, and Checkout Drawer all need Cart data. Context API lets any component read and update the cart directly.",
    instructions: [
      "Create `CartContext = React.createContext()`.",
      "Wrap the store in `<CartContext.Provider value={{ cart, addToCart }}>`.",
      "Consume `useContext(CartContext)` in `StoreHeader` and `ProductCard`."
    ],
    codeExplanation: [
      { code: "const { cart } = React.useContext(CartContext);", detail: "Reads global cart state without passing props through middle components." }
    ],
    expectedResult: "Clicking '+ Add' inside ProductCard updates StoreHeader immediately via CartContext.",
    exercise: "Add items from any ProductCard and watch StoreHeader update via Context.",
    checklist: [
      "I know how CartContext avoids prop drilling across components"
    ],
    commonMistakes: [
      { mistake: "Using useContext outside of its Provider", fix: "Wrap your root UI inside <CartContext.Provider>." }
    ],
    files: {
      jsx: `const CartContext = React.createContext({ cart: [], addToCart: () => {} });

function StoreHeader() {
  const { cart } = React.useContext(CartContext);
  return (
    <header className="store-header">
      <div className="header-inner">
        <h1>ShopCraft Context</h1>
        <span className="cart-pill">Cart: {cart.length}</span>
      </div>
    </header>
  );
}

function ProductCard({ product }) {
  const { addToCart } = React.useContext(CartContext);
  return (
    <article className="product-card">
      <span className="badge">{product.category}</span>
      <h3>{product.name}</h3>
      <div className="card-footer">
        <span className="price">\${product.price}</span>
        <button className="btn primary" onClick={() => addToCart(product)}>+ Add</button>
      </div>
    </article>
  );
}

function App() {
  const [cart, setCart] = React.useState([]);
  const addToCart = (p) => setCart((prev) => [...prev, p]);

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      <StoreHeader />
      <main className="container">
        <div className="product-grid">
          {INITIAL_PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </main>
    </CartContext.Provider>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 18,
    title: "18. CRUD Application Development",
    shortTitle: "CRUD App Development",
    phase: "Production & Capstone",
    hours: 8,
    mode: "react",
    learningGoals: [
      "Build Seller Admin CRUD: Create, Read, Update (inline price/name), and Delete products",
      "Keep all CRUD state updates immutable"
    ],
    explanation:
      "Store managers need full CRUD control over their catalog: Create new products, Read them in the grid, Update names/prices inline, and Delete discontinued items.",
    instructions: [
      "Add a quick Create form at the top.",
      "Toggle inline Edit mode per product card to update its name.",
      "Add a Delete button using `prev.filter((p) => p.id !== id)`."
    ],
    codeExplanation: [
      { code: "prev.map((p) => (p.id === id ? { ...p, name: editName } : p))", detail: "Immutably updates only the edited product." }
    ],
    expectedResult: "You can create, edit, and delete products in real time.",
    exercise: "Create a product, click Edit to rename it, and Delete another product.",
    checklist: [
      "I implemented Create, Read, Update, and Delete for store products"
    ],
    commonMistakes: [
      { mistake: "Mutating arrays with .splice()", fix: "Use .filter() for delete and .map() for update." }
    ],
    files: {
      jsx: `function App() {
  const [products, setProducts] = React.useState(INITIAL_PRODUCTS);
  const [newName, setNewName] = React.useState("");
  const [editingId, setEditingId] = React.useState(null);
  const [editName, setEditName] = React.useState("");

  const createProduct = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setProducts((p) => [{ id: Date.now(), name: newName.trim(), category: "New", price: 59, inStock: true }, ...p]);
    setNewName("");
  };

  const saveEdit = (id) => {
    setProducts((p) => p.map((item) => (item.id === id ? { ...item, name: editName.trim() || item.name } : item)));
    setEditingId(null);
  };

  const remove = (id) => setProducts((p) => p.filter((item) => item.id !== id));

  return (
    <main className="container">
      <form className="toolbar" onSubmit={createProduct}>
        <input className="input" style={{ flex: "1 1 200px" }} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New product name..." />
        <button className="btn primary" type="submit">+ Create Product</button>
      </form>
      <div className="product-grid">
        {products.map((p) => (
          <article key={p.id} className="product-card">
            {editingId === p.id ? (
              <div style={{ display: "flex", gap: "6px" }}>
                <input className="input" value={editName} onChange={(e) => setEditName(e.target.value)} />
                <button className="btn primary" onClick={() => saveEdit(p.id)}>Save</button>
              </div>
            ) : (
              <h3>{p.name}</h3>
            )}
            <span className="price">\${p.price}</span>
            <div className="card-footer">
              <button className="btn" onClick={() => { setEditingId(p.id); setEditName(p.name); }}>Edit</button>
              <button className="btn danger" onClick={() => remove(p.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 19,
    title: "19. React Performance Optimization Basics",
    shortTitle: "Performance Basics",
    phase: "Production & Capstone",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Memoize Cart subtotal calculations with useMemo",
      "Prevent unnecessary ProductCard re-renders with React.memo and useCallback"
    ],
    explanation:
      "Large catalogs stay fast when we memoize expensive cart totals with useMemo and stabilize callbacks with useCallback + React.memo.",
    instructions: [
      "Wrap `ProductItem` in `React.memo(...)`.",
      "Use `useMemo` to calculate `subtotal` only when `cart` changes."
    ],
    codeExplanation: [
      { code: "React.useMemo(() => cart.reduce(...), [cart])", detail: "Skips recalculating the subtotal when unrelated state (like promo code typing) changes." }
    ],
    expectedResult: "Typing a promo note updates fast without recalculating cart totals.",
    exercise: "Add items to the cart and type a promo note.",
    checklist: [
      "I know how useMemo, useCallback, and React.memo improve performance"
    ],
    commonMistakes: [
      { mistake: "Passing a new inline arrow function to a memoized child", fix: "Wrap the handler in React.useCallback." }
    ],
    files: {
      jsx: `const ProductItem = React.memo(function ProductItem({ product, onAdd }) {
  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      <div className="card-footer">
        <span className="price">\${product.price}</span>
        <button className="btn primary" onClick={() => onAdd(product)}>+ Add</button>
      </div>
    </article>
  );
});

function App() {
  const [cart, setCart] = React.useState([]);
  const [promo, setPromo] = React.useState("");

  const onAdd = React.useCallback((p) => setCart((c) => [...c, p]), []);
  const subtotal = React.useMemo(() => cart.reduce((sum, p) => sum + p.price, 0), [cart]);

  return (
    <main className="container">
      <div className="product-card" style={{ marginBottom: "16px" }}>
        <strong>Memoized Cart Subtotal: \${subtotal} ({cart.length} items)</strong>
        <input className="input" value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Type promo note (does not recalculate subtotal)..." />
      </div>
      <div className="product-grid">
        {INITIAL_PRODUCTS.map((p) => <ProductItem key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 20,
    title: "20. Testing and Debugging Basics",
    shortTitle: "Testing & Debugging",
    phase: "Production & Capstone",
    hours: 6,
    mode: "react",
    learningGoals: [
      "Write unit assertions for cart subtotal and category filtering",
      "Verify edge cases like empty carts before shipping"
    ],
    explanation:
      "Testing pure e-commerce helpers (like `calcSubtotal` and `filterByCategory`) ensures pricing and discounts are always 100% accurate.",
    instructions: [
      "Define pure functions `calcSubtotal(items)` and `filterByCategory(list, cat)`.",
      "Click 'Run Store Tests' to verify every assertion passes."
    ],
    codeExplanation: [
      { code: "calcSubtotal([]) === 0", detail: "Verifies the edge case of an empty shopping cart." }
    ],
    expectedResult: "All 3 store unit tests display green 'PASS ✓' badges.",
    exercise: "Click 'Run Store Tests' in the preview.",
    checklist: [
      "I tested pure pricing and filtering helpers"
    ],
    commonMistakes: [
      { mistake: "Testing UI internals instead of business logic", fix: "Keep price math in pure functions and test them directly." }
    ],
    files: {
      jsx: `const calcSubtotal = (items) => items.reduce((s, p) => s + p.price, 0);
const filterByCategory = (list, cat) => (cat === "All" ? list : list.filter((p) => p.category === cat));

function App() {
  const [results, setResults] = React.useState([]);

  const run = () => {
    setResults([
      { name: "calcSubtotal returns 0 for empty cart", pass: calcSubtotal([]) === 0 },
      { name: "calcSubtotal sums 2 items ($79 + $39 = $118)", pass: calcSubtotal(INITIAL_PRODUCTS.slice(0, 2)) === 118 },
      { name: "filterByCategory('Peripherals') returns 2 items", pass: filterByCategory(INITIAL_PRODUCTS, "Peripherals").length === 2 }
    ]);
  };

  return (
    <main className="container">
      <button className="btn primary" style={{ marginBottom: "16px" }} onClick={run}>▶ Run Store Tests</button>
      <div className="product-grid">
        {results.map((r) => (
          <article key={r.name} className="product-card">
            <span className="badge" style={{ background: r.pass ? "#ecfdf5" : "#fef2f2", color: r.pass ? "#059669" : "#dc2626" }}>
              {r.pass ? "PASS ✓" : "FAIL ✕"}
            </span>
            <strong>{r.name}</strong>
          </article>
        ))}
      </div>
    </main>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  },
  {
    id: 21,
    title: "21. Final Project Development",
    shortTitle: "Final Project",
    phase: "Production & Capstone",
    hours: 10,
    mode: "react",
    learningGoals: [
      "Combine HTML, Responsive CSS Grid, React State, Search, Category Filters, Cart Quantities, and localStorage",
      "Deliver a complete, production-style ShopCraft E-Commerce Storefront"
    ],
    explanation:
      "Welcome to the Final Capstone! Everything from Lessons 1–20 comes together in this responsive ShopCraft E-Commerce Storefront with live search, category pills, stock badges, interactive shopping cart with quantities, subtotal calculation, and localStorage persistence.",
    instructions: [
      "Search products by name and filter by category pills (All, Audio, Accessories, Peripherals).",
      "Click '+ Add to Cart' on in-stock products to increment quantity in the Shopping Cart.",
      "Adjust quantities (+ / - / Remove) or click 'Checkout' in the Cart summary.",
      "Test Mobile (375px), Tablet (768px), and Desktop responsiveness."
    ],
    codeExplanation: [
      { code: "localStorage.setItem(CART_KEY, JSON.stringify(cart))", detail: "Persists the shopping cart with item quantities across page reloads." },
      { code: "React.useMemo(() => ..., [cart])", detail: "Calculates live total items and dollar subtotal efficiently." }
    ],
    expectedResult:
      "A complete responsive ShopCraft E-Commerce Storefront with search, category filters, stock badges, interactive cart with quantities, subtotal, checkout alert, and localStorage persistence.",
    exercise:
      "Add 2 products to your cart, increase one quantity, test the category filters, and switch to Mobile (375px) preview!",
    checklist: [
      "I tested Search, Category Filters, and Out-of-Stock badges",
      "I tested Add to Cart, Quantity +/-, Remove, and Checkout",
      "I verified Mobile, Tablet, and Desktop responsiveness"
    ],
    commonMistakes: [
      { mistake: "Duplicating items in the cart instead of incrementing qty", fix: "Check if the product already exists in cart and increment `qty + 1`." }
    ],
    files: {
      jsx: `const CART_KEY = "shopcraft_final_cart_v1";
const IMG_KEY = "shopcraft_final_images_v1";

// 1. makePlaceholder(label, bg): Generates an SVG data-URL thumbnail for each product.
//    Used as the default image before a user uploads their own custom photo.
const makePlaceholder = (label, bg) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="0 0 320 160">' +
      '<rect width="320" height="160" rx="12" fill="' + bg + '"/>' +
      '<text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="16" font-weight="700">' +
      label +
      "</text></svg>"
  );

const DEFAULT_IMAGES = {
  1: makePlaceholder("Headphones", "#4f46e5"),
  2: makePlaceholder("Laptop Stand", "#0284c7"),
  3: makePlaceholder("USB-C Hub", "#7c3aed"),
  4: makePlaceholder("Keyboard", "#475569"),
  5: makePlaceholder("Desk Lamp", "#059669")
};

// 2. App(): Root React component holding cart state, product images, filters, and UI.
function App() {
  // Loads saved cart items from localStorage on first render
  const [cart, setCart] = React.useState(() => {
    try {
      const s = localStorage.getItem(CART_KEY);
      return s ? JSON.parse(s) : [];
    } catch { return []; }
  });
  // Loads custom uploaded product images from localStorage (falls back to DEFAULT_IMAGES)
  const [images, setImages] = React.useState(() => {
    try {
      const s = localStorage.getItem(IMG_KEY);
      return s ? { ...DEFAULT_IMAGES, ...JSON.parse(s) } : DEFAULT_IMAGES;
    } catch { return DEFAULT_IMAGES; }
  });
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [checkedOut, setCheckedOut] = React.useState(false);

  // Syncs cart changes to localStorage automatically
  React.useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  // Syncs uploaded product images to localStorage automatically
  React.useEffect(() => {
    try { localStorage.setItem(IMG_KEY, JSON.stringify(images)); } catch {}
  }, [images]);

  // 3. handleImageUpload(productId, e): Reads a chosen image file as a Data URL
  //    and saves it into images state (and localStorage) for that product.
  const handleImageUpload = (productId, e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImages((prev) => ({ ...prev, [productId]: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const categories = ["All", "Audio", "Accessories", "Peripherals"];

  // 4. visibleProducts (useMemo): Filters INITIAL_PRODUCTS by active category and search text.
  const visibleProducts = React.useMemo(() => {
    return INITIAL_PRODUCTS.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search]);

  // 5. addToCart(product): Adds a product to cart or increments its qty if already in cart.
  const addToCart = (product) => {
    setCheckedOut(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // 6. updateQty(id, delta): Increases (+1) or decreases (-1) an item's quantity,
  //    removing it from the cart automatically when qty reaches 0.
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  // 7. totalItems & subtotal (useMemo): Calculates live cart item count and dollar total.
  const totalItems = React.useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const subtotal = React.useMemo(() => cart.reduce((s, i) => s + i.price * i.qty, 0), [cart]);

  return (
    <>
      <header className="store-header">
        <div className="header-inner">
          <h1>ShopCraft Store</h1>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <span className="cart-pill">Cart: {totalItems} items (\${subtotal})</span>
            <button className="btn" onClick={() => setImages(DEFAULT_IMAGES)}>Reset Images</button>
          </div>
        </div>
      </header>

      <main className="container">
        <div className="toolbar">
          <input className="input" style={{ flex: "1 1 200px" }} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
          {categories.map((cat) => (
            <button key={cat} className={category === cat ? "pill active" : "pill"} onClick={() => setCategory(cat)}>{cat}</button>
          ))}
        </div>

        <div className="product-grid" style={{ marginBottom: "20px" }}>
          {visibleProducts.length === 0 ? (
            <div className="product-card" style={{ textAlign: "center" }}>No products match "{search}".</div>
          ) : (
            visibleProducts.map((p) => (
              <article key={p.id} className="product-card">
                <img
                  src={images[p.id] || DEFAULT_IMAGES[p.id]}
                  alt={p.name}
                  style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "8px" }}
                />
                <label className="btn" style={{ textAlign: "center", fontSize: "0.75rem", padding: "5px 8px" }}>
                  Replace Image
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => handleImageUpload(p.id, e)}
                  />
                </label>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="badge">{p.category}</span>
                  {!p.inStock && <span className="badge" style={{ background: "#fef2f2", color: "#dc2626" }}>Out of Stock</span>}
                </div>
                <h3>{p.name}</h3>
                <div className="card-footer">
                  <span className="price">\${p.price}</span>
                  <button className="btn primary" disabled={!p.inStock} onClick={() => addToCart(p)}>
                    {p.inStock ? "+ Add to Cart" : "Sold Out"}
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <section className="product-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <h3>Shopping Cart ({totalItems})</h3>
            {cart.length > 0 && <button className="btn danger" onClick={() => setCart([])}>Clear Cart</button>}
          </div>
          {checkedOut && <p style={{ color: "#059669", fontWeight: 700 }}>Order placed! Thank you for shopping with ShopCraft.</p>}
          {cart.length === 0 ? (
            <p style={{ color: "#475569", fontSize: "0.9rem" }}>Your cart is empty. Add a product above!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid #e2e8f0" }}>
                  <span><strong>{item.name}</strong> (\${item.price})</span>
                  <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                    <button className="btn" onClick={() => updateQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button className="btn" onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px" }}>
                <strong className="price">Subtotal: \${subtotal}</strong>
                <button className="btn done" onClick={() => { setCart([]); setCheckedOut(true); }}>Checkout →</button>
              </div>
            </>
          )}
        </section>
      </main>
    </>
  );
}`,
      css: SHOP_CSS,
      data: SHOP_DATA
    }
  }
];
