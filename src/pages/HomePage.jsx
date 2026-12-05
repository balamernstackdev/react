import {
  ArrowRight,
  BookOpen,
  Code2,
  Layers,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import ProgressBar from "../components/ProgressBar";

export default function HomePage({
  totalHours,
  totalLessons,
  completedCount,
  nextLesson,
  onStartLearning,
  onOpenRoadmap
}) {
  return (
    <div className="w-full space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      {/* Full-Width Interactive Split Hero */}
      <section className="grid items-stretch overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
            <Sparkles size={14} />
            {totalHours}-Hour Beginner-Friendly Course • {totalLessons} Modules
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Learn React Programming Step by Step
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Start with basic HTML and gradually build one real-world project—the{" "}
            <strong className="text-slate-900 dark:text-white">ShopCraft E-Commerce Store</strong>
            —using CSS, JavaScript, and modern React. Every lesson improves the exact same
            storefront code with a live preview.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLearning(nextLesson.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-700"
            >
              <span>
                {completedCount > 0 ? `Continue: Lesson ${nextLesson.id}` : "Start Learning"}
              </span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={onOpenRoadmap}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              View Course Roadmap
            </button>
          </div>

          {completedCount > 0 && (
            <div className="mt-7 max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
              <ProgressBar
                completed={completedCount}
                total={totalLessons}
                label="Your Saved Progress"
              />
            </div>
          )}
        </div>

        {/* Full-Bleed Hero Image */}
        <div className="lg:col-span-5">
          <img
            src="/images/react-hero.webp"
            alt="Student learning React programming on a laptop"
            className="h-full min-h-[280px] w-full object-cover"
          />
        </div>
      </section>

      {/* Course Highlights */}
      <section className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
            <Layers size={20} />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            1 Continuous Project
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Build the <strong>ShopCraft E-Commerce Store</strong> from plain HTML in Lesson 1 to a
            full React storefront with Cart &amp; Checkout in Lesson 21.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
            <Code2 size={20} />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Live Code & Preview
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Edit HTML, CSS, JavaScript, and React JSX right in the browser and test Mobile, Tablet,
            and Desktop layouts immediately.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
            <BookOpen size={20} />
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Beginner-Friendly Docs
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Each lesson includes clear goals, step-by-step instructions, exercises, checklists, and
            common mistakes to avoid.
          </p>
        </div>
      </section>

      {/* What You Will Master */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          What You Will Build & Learn
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "HTML5 & Responsive CSS Grid",
            "JavaScript, DOM & ES6+",
            "React Components, Props & State",
            "Hooks, Router, Context & CRUD"
          ].map((topic) => (
            <div
              key={topic}
              className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/70"
            >
              <CheckCircle2
                size={18}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {topic}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
