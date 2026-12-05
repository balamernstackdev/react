import { FOUNDATIONS_LESSONS } from "./foundationsLessons";
import { REACT_LESSONS } from "./reactLessons";

export const LESSONS = [...FOUNDATIONS_LESSONS, ...REACT_LESSONS];

export const TOTAL_COURSE_HOURS = LESSONS.reduce((sum, l) => sum + l.hours, 0);

export const PROJECT_MILESTONES = [
  {
    lessonId: 1,
    stage: "Stage 1: Semantic HTML Storefront",
    description: "Plain HTML5 skeleton of ShopCraft with header, product articles, and prices."
  },
  {
    lessonId: 2,
    stage: "Stage 2: Responsive Product Grid",
    description: "Styled product cards with CSS variables, Flexbox header, and auto-fit CSS Grid."
  },
  {
    lessonId: 4,
    stage: "Stage 3: Interactive Search & Cart",
    description: "Live product search and 'Add to Cart' counter powered by DOM events."
  },
  {
    lessonId: 8,
    stage: "Stage 4: React ProductCard & Props",
    description: "Refactored into reusable <StoreHeader /> and <ProductCard /> components."
  },
  {
    lessonId: 10,
    stage: "Stage 5: Category Filters & Stock Badges",
    description: "Added category pills, Out-of-Stock badges, and conditional empty states."
  },
  {
    lessonId: 17,
    stage: "Stage 6: CartContext & Seller CRUD",
    description: "Global CartContext, localStorage persistence, and product CRUD management."
  },
  {
    lessonId: 21,
    stage: "Stage 7: Final ShopCraft Storefront",
    description: "Complete responsive e-commerce store with search, filters, cart quantities, and checkout."
  }
];

export const FINAL_PROJECT_REQUIREMENTS = [
  "Responsive product grid that adapts cleanly on Mobile (375px), Tablet (768px), and Desktop",
  "Live product search and category filter pills (All, Audio, Accessories, Peripherals)",
  "Out-of-Stock badge and disabled Add button when a product is unavailable",
  "Interactive Shopping Cart with item quantities (+ / -), Clear Cart, and live subtotal",
  "Persist the Shopping Cart in browser localStorage across page refreshes",
  "Clean React component structure with readable, well-formatted JSX and CSS"
];

export const PRESENTATION_CHECKLIST = [
  "Demonstrate searching products and switching between category filter pills",
  "Show Out-of-Stock handling on unavailable products",
  "Add products to the cart, adjust quantities (+/-), and show live subtotal updates",
  "Resize the preview to Mobile width (375px) to demonstrate responsive product cards",
  "Explain how your components, props, useState, and useMemo hooks work together"
];
