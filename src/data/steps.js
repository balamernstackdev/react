import { FOUNDATIONS_STEPS } from "./foundationsSteps";
import { REACT_STEPS } from "./reactSteps";

export const SAMPLE_COURSES = [
  { id: 1, title: "HTML & CSS Foundations", category: "Web", hours: 8, level: "Beginner" },
  { id: 2, title: "Responsive Grid & Flexbox", category: "Layout", hours: 4, level: "Beginner" },
  { id: 3, title: "ES6 & DOM Mastery", category: "JavaScript", hours: 12, level: "Intermediate" },
  { id: 4, title: "React Components & Props", category: "React", hours: 9, level: "Beginner" },
  { id: 5, title: "Hooks, Context & CRUD", category: "React", hours: 19, level: "Intermediate" }
];

export const STEPS = [...FOUNDATIONS_STEPS, ...REACT_STEPS];
