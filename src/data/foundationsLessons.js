export const FOUNDATIONS_LESSONS = [
  {
    id: 1,
    title: "1. HTML Fundamentals",
    shortTitle: "HTML Fundamentals",
    phase: "Web Foundations",
    hours: 4,
    mode: "web",
    learningGoals: [
      "Understand how HTML5 structures an E-Commerce storefront",
      "Use semantic tags (<header>, <main>, <section>, <article>, <footer>)",
      "Create your first product listing skeleton with prices and categories"
    ],
    explanation:
      "Every online store starts with clean HTML5 structure. Before adding colors, grids, or cart buttons, we build the semantic skeleton of our ShopCraft E-Commerce Store so browsers and screen readers understand each product.",
    instructions: [
      "Start with <!DOCTYPE html> and add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" /> in <head> so mobile shoppers see proper scaling.",
      "Create a <header> with the store name 'ShopCraft' and navigation links.",
      "Inside <main>, add a <section> with an <h2> heading ('Featured Products') and 3 <article> product items showing title, category, and price.",
      "Add a <footer> at the bottom of the page."
    ],
    codeExplanation: [
      {
        code: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
        detail: "Ensures mobile devices render the store at its true screen width instead of shrinking the desktop view."
      },
      {
        code: "<article class=\"product-card\">",
        detail: "Each product is a self-contained <article>—ideal for reusable product cards in an e-commerce catalog."
      },
      {
        code: "<header>, <main>, <footer>",
        detail: "Semantic landmarks organize the store header, main product catalog, and footer for accessibility."
      }
    ],
    expectedResult:
      "An unstyled e-commerce page showing the ShopCraft header and 3 starter products with their categories and prices.",
    exercise:
      "Add a 4th <article class=\"product-card\"> (for example: 'Mechanical Keyboard — $89') inside .product-list and watch it appear live.",
    checklist: [
      "I understand why <article> is used for each product",
      "I know what the viewport meta tag does for mobile shoppers",
      "I added a 4th product in the live HTML editor"
    ],
    commonMistakes: [
      {
        mistake: "Forgetting to close </article> or </section>",
        fix: "Always match every opening tag with its closing tag so products don't nest inside each other."
      }
    ],
    files: {
      html: `<!--
  WHY THIS FILE EXISTS: index.html is the skeleton of our ShopCraft store.
  WHAT IT DOES: Defines the header, product cards, and footer using semantic HTML5.
  WHERE IT IS USED: Loaded first by the browser for every visitor.
-->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <!-- Scales the page properly on mobile phones -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopCraft — E-Commerce Store</title>
</head>
<body>
  <!-- Top Store Header: displays the brand name and tagline -->
  <header class="store-header">
    <h1>ShopCraft Store</h1>
    <p>Modern tech gear built step by step.</p>
  </header>

  <!-- Main Content: holds the Featured Products catalog -->
  <main class="container">
    <section class="catalog">
      <h2>Featured Products</h2>
      <div class="product-list">
        <!-- Product Card 1 -->
        <article class="product-card">
          <span class="category">Audio</span>
          <h3>Wireless Headphones</h3>
          <p class="price">$79</p>
        </article>

        <!-- Product Card 2 -->
        <article class="product-card">
          <span class="category">Accessories</span>
          <h3>Laptop Stand</h3>
          <p class="price">$39</p>
        </article>

        <!-- Product Card 3 -->
        <article class="product-card">
          <span class="category">Peripherals</span>
          <h3>USB-C Hub</h3>
          <p class="price">$49</p>
        </article>
      </div>
    </section>
  </main>

  <!-- Store Footer: marks the bottom of the page -->
  <footer class="store-footer">
    <p>© 2026 ShopCraft E-Commerce • Lesson 1</p>
  </footer>
</body>
</html>`,
      css: `/* No CSS yet — we will style our product cards in Lesson 2! */`,
      js: `// JavaScript starts in Lesson 3!`
    }
  },
  {
    id: 2,
    title: "2. CSS Fundamentals and Responsive Web Design",
    shortTitle: "CSS & Responsive Design",
    phase: "Web Foundations",
    hours: 6,
    mode: "web",
    learningGoals: [
      "Style product cards with CSS variables, shadows, and price badges",
      "Use Flexbox for the store header and CSS Grid auto-fit for product columns",
      "Test responsive layout across Mobile (375px), Tablet (768px), and Desktop"
    ],
    explanation:
      "Shoppers browse on phones, tablets, and laptops. Using CSS variables, Flexbox, and CSS Grid's auto-fit pattern, our ShopCraft products automatically arrange into 1, 2, or 3 columns with zero horizontal scrolling.",
    instructions: [
      "Define store colors in :root (--primary, --bg, --surface, --border).",
      "Reset box-sizing: border-box so card padding never breaks the grid.",
      "Style .header-inner with display: flex and flex-wrap: wrap so the brand and cart badge wrap cleanly on phones.",
      "Style .product-list with display: grid and grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)).",
      "Add @media (max-width: 640px) for comfortable mobile padding."
    ],
    codeExplanation: [
      {
        code: "grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));",
        detail: "Automatically fits as many 220px+ product cards per row as the screen allows—1 on mobile, 2 on tablet, 3 on desktop."
      },
      {
        code: "box-sizing: border-box;",
        detail: "Includes padding and border inside each card's width so cards never overflow small phone screens."
      },
      {
        code: "clamp(1.35rem, 3.5vw, 1.85rem)",
        detail: "Fluidly scales the store heading between mobile and desktop sizes."
      }
    ],
    expectedResult:
      "A clean, responsive e-commerce product grid with styled category pills, bold prices, and a flexible store header.",
    exercise:
      "Switch the preview viewport between Mobile (375px) and Desktop, and try changing --primary in :root.",
    checklist: [
      "I tested the product grid in Mobile (375px), Tablet (768px), and Desktop",
      "I understand how repeat(auto-fit, minmax(220px, 1fr)) creates responsive columns",
      "I customized a CSS variable in :root"
    ],
    commonMistakes: [
      {
        mistake: "Setting fixed pixel widths like width: 900px on .product-list",
        fix: "Use max-width: 1040px; width: 100%; so the store shrinks cleanly on mobile."
      }
    ],
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopCraft — E-Commerce Store</title>
</head>
<body>
  <header class="store-header">
    <div class="header-inner">
      <div>
        <h1>ShopCraft Store</h1>
        <p>Modern tech gear built step by step.</p>
      </div>
      <span class="cart-pill">Cart: 0</span>
    </div>
  </header>

  <main class="container">
    <section class="catalog">
      <h2>Featured Products</h2>
      <div class="product-list">
        <article class="product-card">
          <span class="category">Audio</span>
          <h3>Wireless Headphones</h3>
          <p class="price">$79</p>
        </article>
        <article class="product-card">
          <span class="category">Accessories</span>
          <h3>Laptop Stand</h3>
          <p class="price">$39</p>
        </article>
        <article class="product-card">
          <span class="category">Peripherals</span>
          <h3>USB-C Hub</h3>
          <p class="price">$49</p>
        </article>
      </div>
    </section>
  </main>
</body>
</html>`,
      css: `/*
  WHY THIS FILE EXISTS: styles.css controls colors, spacing, and responsive layout.
  WHAT IT DOES: Turns plain HTML into a clean 1/2/3-column responsive product grid.
  WHERE IT IS USED: Applied to index.html across Mobile, Tablet, and Desktop.
*/

/* 1. Design Tokens: reusable colors & border radius used everywhere */
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --primary: #4f46e5;
  --primary-soft: #eef2ff;
  --border: #e2e8f0;
  --radius: 12px;
}

/* 2. Box-Sizing Reset: keeps padding inside element widths */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* 3. Base Page Typography & Background */
body {
  font-family: system-ui, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
}

/* 4. Store Header & Flexbox Alignment (brand left, cart pill right) */
.store-header {
  background: var(--primary);
  color: #ffffff;
  padding: 18px 16px;
}

.header-inner {
  max-width: 1040px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.store-header h1 {
  font-size: clamp(1.35rem, 3.5vw, 1.85rem);
}

.store-header p {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
}

.cart-pill {
  background: rgba(255, 255, 255, 0.2);
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

/* 5. Main Centered Container */
.container {
  max-width: 1040px;
  margin: 0 auto;
  padding: 24px 16px;
}

.catalog h2 {
  font-size: 1.2rem;
  margin-bottom: 14px;
}

/* 6. Responsive CSS Grid: automatically adapts 1 -> 2 -> 3 columns */
.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

/* 7. Individual Product Card */
.product-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
}

.category {
  align-self: flex-start;
  background: var(--primary-soft);
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 999px;
}

.price {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--primary);
  margin-top: auto;
}

/* 8. Mobile Breakpoint: tighter padding on small phones */
@media (max-width: 640px) {
  .container {
    padding: 16px 12px;
  }
}`,
      js: `// JavaScript starts in Lesson 3!`
    }
  },
  {
    id: 3,
    title: "3. JavaScript Fundamentals",
    shortTitle: "JS Fundamentals",
    phase: "Web Foundations",
    hours: 5,
    mode: "web",
    learningGoals: [
      "Store product catalog items in a JavaScript array of objects",
      "Write a function to calculate total catalog value and average price",
      "Render product cards dynamically from JavaScript data"
    ],
    explanation:
      "Real e-commerce stores don't type 100 products into HTML by hand. Instead, we store products in a JavaScript array of objects and write functions to calculate totals and render the cards.",
    instructions: [
      "Create a `products` array in `app.js` where each object has `id`, `name`, `category`, `price`, and `inStock`.",
      "Write `calculateCatalogValue(list)` using a loop to sum all product prices.",
      "Update `#catalog-summary` in the header with the calculated count and total value.",
      "Loop over `products` to build the HTML cards inside `#product-list`."
    ],
    codeExplanation: [
      {
        code: "const products = [ { id: 1, name: '...', price: 79 } ];",
        detail: "Stores structured product data in an array so JavaScript can sort, filter, and calculate prices."
      },
      {
        code: "function calculateCatalogValue(list) { ... }",
        detail: "Loops through every product and sums `list[i].price` into a single total."
      },
      {
        code: "document.getElementById('catalog-summary').textContent = ...",
        detail: "Updates the header badge with the total number of products and combined value."
      }
    ],
    expectedResult:
      "The store header shows '3 Products • $167 Total' calculated by JavaScript, and renders all 3 product cards.",
    exercise:
      "Add a 4th product object to `products` in app.js with price: 89 and see the header total update automatically.",
    checklist: [
      "I understand how arrays of objects represent an e-commerce catalog",
      "I can write a loop function to sum product prices",
      "I added a new product in app.js and saw the total update"
    ],
    commonMistakes: [
      {
        mistake: "Writing price as a string '$79' instead of a number 79",
        fix: "Store prices as numbers (79) so JavaScript can add and multiply them accurately, then add '$' when displaying."
      }
    ],
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopCraft — JS Catalog</title>
</head>
<body>
  <header class="store-header">
    <div class="header-inner">
      <h1>ShopCraft Store</h1>
      <span id="catalog-summary" class="cart-pill">0 Products</span>
    </div>
  </header>
  <main class="container">
    <div id="product-list" class="product-list"></div>
  </main>
</body>
</html>`,
      css: `:root { --bg: #f8fafc; --surface: #fff; --text: #0f172a; --primary: #4f46e5; --primary-soft: #eef2ff; --border: #e2e8f0; --radius: 12px; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
.store-header { background: var(--primary); color: #fff; padding: 16px; }
.header-inner { max-width: 1040px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.store-header h1 { font-size: 1.35rem; }
.cart-pill { background: rgba(255,255,255,0.2); padding: 5px 12px; border-radius: 999px; font-size: 0.84rem; font-weight: 700; }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.product-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.product-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.category { align-self: flex-start; background: var(--primary-soft); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.price { font-size: 1.15rem; font-weight: 800; color: var(--primary); }`,
      js: `const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 79 },
  { id: 2, name: "Laptop Stand", category: "Accessories", price: 39 },
  { id: 3, name: "USB-C Hub", category: "Peripherals", price: 49 }
];

// 1. calculateCatalogValue(list): Loops through all products and adds up their prices.
//    Used to display the total catalog value in the store header.
function calculateCatalogValue(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total += list[i].price;
  }
  return total;
}

const totalValue = calculateCatalogValue(products);
document.getElementById("catalog-summary").textContent =
  products.length + " Products • $" + totalValue + " Total";

const listEl = document.getElementById("product-list");
let html = "";
for (let i = 0; i < products.length; i++) {
  const p = products[i];
  html +=
    '<article class="product-card">' +
    '<span class="category">' + p.category + "</span>" +
    "<h3>" + p.name + "</h3>" +
    '<p class="price">$' + p.price + "</p>" +
    "</article>";
}
listEl.innerHTML = html;`
    }
  },
  {
    id: 4,
    title: "4. DOM Manipulation and Events",
    shortTitle: "DOM & Events",
    phase: "Web Foundations",
    hours: 5,
    mode: "web",
    learningGoals: [
      "Listen for 'Add to Cart' button clicks using event delegation",
      "Update the live Cart counter and Cart subtotal in the header",
      "Filter products live as the shopper types in the search box"
    ],
    explanation:
      "Now our ShopCraft store becomes interactive! Using DOM event listeners, shoppers can search products by name and click 'Add to Cart' to see the header cart count and subtotal update immediately.",
    instructions: [
      "Add a search <input id=\"search-input\"> above #product-list.",
      "Maintain a `cart` array and a `render()` function that updates the cart pill and product grid.",
      "Attach an 'input' listener to #search-input so typing filters visible products.",
      "Attach one 'click' listener to #product-list using `e.target.closest('[data-id]')` to add the clicked product to `cart`."
    ],
    codeExplanation: [
      {
        code: "e.target.closest('[data-id]')",
        detail: "Event delegation: one click listener on the product grid detects which product's 'Add to Cart' button was clicked."
      },
      {
        code: "searchInput.addEventListener('input', ...)",
        detail: "Runs on every keystroke so the product list filters instantaneously as the customer types."
      }
    ],
    expectedResult:
      "Typing 'usb' filters to USB-C Hub, and clicking 'Add to Cart' increments the header Cart count and dollar total.",
    exercise:
      "Click 'Add to Cart' on two different products, then search 'Laptop' in the search box.",
    checklist: [
      "I understand how event delegation handles clicks on dynamic product cards",
      "I tested live search and Add to Cart in the preview"
    ],
    commonMistakes: [
      {
        mistake: "Attaching click listeners before innerHTML renders the buttons",
        fix: "Use event delegation on the parent #product-list container so it works even after re-rendering."
      }
    ],
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopCraft — DOM & Cart</title>
</head>
<body>
  <header class="store-header">
    <div class="header-inner">
      <h1>ShopCraft Store</h1>
      <span id="cart-pill" class="cart-pill">Cart: 0 ($0)</span>
    </div>
  </header>
  <main class="container">
    <input id="search-input" class="search-input" type="search" placeholder="Search products (e.g., Headphones, Hub)..." />
    <div id="product-list" class="product-list"></div>
  </main>
</body>
</html>`,
      css: `:root { --bg: #f8fafc; --surface: #fff; --text: #0f172a; --primary: #4f46e5; --primary-soft: #eef2ff; --border: #e2e8f0; --radius: 12px; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
.store-header { background: var(--primary); color: #fff; padding: 16px; }
.header-inner { max-width: 1040px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.store-header h1 { font-size: 1.35rem; }
.cart-pill { background: rgba(255,255,255,0.2); padding: 6px 14px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.search-input { width: 100%; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 16px; font-size: 0.95rem; }
.product-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.product-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.category { align-self: flex-start; background: var(--primary-soft); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.card-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border); }
.price { font-size: 1.1rem; font-weight: 800; color: var(--primary); }
.btn { padding: 7px 12px; border-radius: 8px; border: none; background: var(--primary); color: #fff; font-weight: 600; cursor: pointer; }`,
      js: `const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 79 },
  { id: 2, name: "Laptop Stand", category: "Accessories", price: 39 },
  { id: 3, name: "USB-C Hub", category: "Peripherals", price: 49 },
  { id: 4, name: "Mechanical Keyboard", category: "Peripherals", price: 89 }
];

const cart = [];
let query = "";

const listEl = document.getElementById("product-list");
const cartPill = document.getElementById("cart-pill");
const searchInput = document.getElementById("search-input");

// 1. render(): Recalculates the cart subtotal and redraws the filtered product cards.
//    Called on startup, when typing in search, and when clicking "Add to Cart".
function render() {
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) subtotal += cart[i].price;
  cartPill.textContent = "Cart: " + cart.length + " ($" + subtotal + ")";

  let html = "";
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    if (p.name.toLowerCase().indexOf(query) === -1) continue;
    html +=
      '<article class="product-card">' +
      '<span class="category">' + p.category + "</span>" +
      "<h3>" + p.name + "</h3>" +
      '<div class="card-footer">' +
      '<span class="price">$' + p.price + "</span>" +
      '<button class="btn" data-id="' + p.id + '">Add to Cart</button>' +
      "</div></article>";
  }
  listEl.innerHTML = html;
}

searchInput.addEventListener("input", function (e) {
  query = e.target.value.trim().toLowerCase();
  render();
});

listEl.addEventListener("click", function (e) {
  const btn = e.target.closest("[data-id]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) cart.push(products[i]);
  }
  render();
});

render();`
    }
  },
  {
    id: 5,
    title: "5. ES6 Fundamentals",
    shortTitle: "ES6 Fundamentals",
    phase: "Web Foundations",
    hours: 5,
    mode: "web",
    learningGoals: [
      "Refactor the ShopCraft catalog using arrow functions, destructuring, and template literals",
      "Use .filter(), .map(), and .reduce() to compute cart totals cleanly",
      "Prepare your JavaScript skills for React components"
    ],
    explanation:
      "Modern React relies on ES6+ syntax. Here we upgrade our ShopCraft JavaScript to use arrow functions, destructuring ({ id, name, category, price }), .reduce() for the cart subtotal, and .filter() + .map() for rendering.",
    instructions: [
      "Replace `for` loops with `cart.reduce((sum, { price }) => sum + price, 0)` to calculate the cart subtotal in one line.",
      "Use `products.filter(...)` and `.map(({ id, name, category, price }) => ...)` with template literals.",
      "Use the spread operator `[...cart, product]` when adding items to the cart."
    ],
    codeExplanation: [
      {
        code: "cart.reduce((sum, { price }) => sum + price, 0)",
        detail: "Accumulates the total dollar amount of all items in the cart starting from 0."
      },
      {
        code: "cart = [...cart, product];",
        detail: "Creates a new cart array using the spread operator—the exact immutable pattern React uses."
      }
    ],
    expectedResult:
      "The ShopCraft store works smoothly with cleaner, modern ES6 code ready to convert into React in Lesson 6.",
    exercise:
      "Add a 'Clear Cart' button or inspect how .reduce() calculates the subtotal in one line.",
    checklist: [
      "I understand how .reduce() calculates the cart subtotal",
      "I can destructure product properties inside .map()",
      "I know how the spread operator [...cart, item] works"
    ],
    commonMistakes: [
      {
        mistake: "Forgetting the initial value 0 in .reduce((sum, item) => sum + item.price, 0)",
        fix: "Always pass 0 as the second argument to .reduce() so an empty cart returns 0 instead of throwing an error."
      }
    ],
    files: {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ShopCraft — ES6 Store</title>
</head>
<body>
  <header class="store-header">
    <div class="header-inner">
      <h1>ShopCraft (ES6)</h1>
      <span id="cart-pill" class="cart-pill">Cart: 0 ($0)</span>
    </div>
  </header>
  <main class="container">
    <input id="search-input" class="search-input" type="search" placeholder="Search products with ES6 .filter()..." />
    <div id="product-list" class="product-list"></div>
  </main>
</body>
</html>`,
      css: `:root { --bg: #f8fafc; --surface: #fff; --text: #0f172a; --primary: #4f46e5; --primary-soft: #eef2ff; --border: #e2e8f0; --radius: 12px; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); }
.store-header { background: var(--primary); color: #fff; padding: 16px; }
.header-inner { max-width: 1040px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.store-header h1 { font-size: 1.35rem; }
.cart-pill { background: rgba(255,255,255,0.2); padding: 6px 14px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; }
.container { max-width: 1040px; margin: 0 auto; padding: 20px 16px; }
.search-input { width: 100%; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 16px; font-size: 0.95rem; }
.product-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
.product-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; display: flex; flex-direction: column; gap: 8px; }
.category { align-self: flex-start; background: var(--primary-soft); color: var(--primary); font-size: 0.72rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
.card-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border); }
.price { font-size: 1.1rem; font-weight: 800; color: var(--primary); }
.btn { padding: 7px 12px; border-radius: 8px; border: none; background: var(--primary); color: #fff; font-weight: 600; cursor: pointer; }`,
      js: `const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 79 },
  { id: 2, name: "Laptop Stand", category: "Accessories", price: 39 },
  { id: 3, name: "USB-C Hub", category: "Peripherals", price: 49 },
  { id: 4, name: "Mechanical Keyboard", category: "Peripherals", price: 89 }
];

let cart = [];
let query = "";

const listEl = document.getElementById("product-list");
const cartPill = document.getElementById("cart-pill");
const searchInput = document.getElementById("search-input");

// 1. render(): Computes the cart subtotal with .reduce() and renders filtered products.
//    Called on load, on search input, and whenever an item is added to cart.
const render = () => {
  const subtotal = cart.reduce((sum, { price }) => sum + price, 0);
  cartPill.textContent = \`Cart: \${cart.length} ($\${subtotal})\`;

  const visible = products.filter(({ name }) =>
    name.toLowerCase().includes(query)
  );

  listEl.innerHTML = visible
    .map(
      ({ id, name, category, price }) => \`
        <article class="product-card">
          <span class="category">\${category}</span>
          <h3>\${name}</h3>
          <div class="card-footer">
            <span class="price">$\${price}</span>
            <button class="btn" data-id="\${id}">Add to Cart</button>
          </div>
        </article>
      \`
    )
    .join("");
};

searchInput.addEventListener("input", ({ target }) => {
  query = target.value.trim().toLowerCase();
  render();
});

listEl.addEventListener("click", ({ target }) => {
  const btn = target.closest("[data-id]");
  if (!btn) return;
  const product = products.find((p) => p.id === Number(btn.dataset.id));
  if (product) {
    cart = [...cart, product];
    render();
  }
});

render();`
    }
  }
];
