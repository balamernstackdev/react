import {
  ArrowRight,
  Code2,
  Layers,
  Sparkles,
  ShoppingBag,
  Terminal,
  Zap,
  CheckCircle2
} from "lucide-react";
import ProgressBar from "../components/ProgressBar";

const PHASES = [
  { name: "1. Foundations", hours: "25h", lessonId: 1, color: "bg-sky-500" },
  { name: "2. React Core", hours: "34h", lessonId: 6, color: "bg-indigo-500" },
  { name: "3. Ecosystem", hours: "31h", lessonId: 13, color: "bg-violet-500" },
  { name: "4. Capstone", hours: "30h", lessonId: 18, color: "bg-emerald-500" }
];

export default function HomePage({
  totalHours,
  totalLessons,
  completedCount,
  nextLesson,
  onStartLearning,
  onOpenRoadmap
}) {
  return (
    <div className="w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Studio Split Hero */}
      <section className="studio-grid-bg grid items-stretch overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/90 lg:grid-cols-12">
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Sparkles size={13} />
              {totalHours}-Hour Interactive Studio
            </span>
            <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {totalLessons} Progressive Modules
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Build a Real{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
              E-Commerce Store
            </span>{" "}
            Step by Step
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            Forget boring static tutorials. Start with basic HTML and evolve the{" "}
            <strong className="text-slate-900 dark:text-white">ShopCraft Store</strong> into a
            complete React storefront with live code, instant previews, and plain-English
            explanations for every single function.
          </p>

          {/* Interactive 4-Phase Jump Pills */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {PHASES.map((phase) => (
              <button
                key={phase.name}
                type="button"
                onClick={() => onStartLearning(phase.lessonId)}
                className="group rounded-xl border border-slate-200/90 bg-white/90 p-2.5 text-left transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-xs dark:border-slate-800 dark:bg-slate-950/70 dark:hover:border-indigo-500"
              >
                <div className="flex items-center justify-between">
                  <span className={`h-2 w-2 rounded-full ${phase.color}`} />
                  <span className="text-[11px] font-bold text-slate-400">{phase.hours}</span>
                </div>
                <span className="mt-1.5 block text-xs font-bold text-slate-800 group-hover:text-indigo-600 dark:text-slate-200 dark:group-hover:text-indigo-400">
                  {phase.name}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLearning(nextLesson.id)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:opacity-95"
            >
              <span>
                {completedCount > 0 ? `Resume Lesson ${nextLesson.id}` : "Launch Interactive IDE"}
              </span>
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              onClick={onOpenRoadmap}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Explore Skill Tree
            </button>
          </div>

          {completedCount > 0 && (
            <div className="mt-6 max-w-md rounded-2xl border border-slate-200 bg-white/90 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
              <ProgressBar
                completed={completedCount}
                total={totalLessons}
                label="Your Studio Progress"
              />
            </div>
          )}
        </div>

        {/* Full-Bleed Hero Image with Floating Milestone Overlay */}
        <div className="relative lg:col-span-5">
          <img
            src="/images/react-hero.webp"
            alt="Student learning React programming on a laptop"
            className="h-full min-h-[300px] w-full object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/15 bg-slate-950/80 px-4 py-3 text-white backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/30 text-indigo-300">
                <ShoppingBag size={16} />
              </span>
              <div>
                <span className="block text-xs font-bold">Project: ShopCraft Store</span>
                <span className="block text-[11px] text-slate-300">
                  HTML → CSS Grid → React Cart &amp; Checkout
                </span>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
              Live Preview
            </span>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Grid */}
      <section className="grid gap-5 lg:grid-cols-12">
        {/* Bento 1: Live Progression Preview */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Layers size={13} /> One Continuous Project
            </span>
            <span className="text-xs font-semibold text-slate-400">Click any stage to jump</span>
          </div>
          <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
            Watch ShopCraft Evolve Across 21 Lessons
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Every lesson builds directly on the previous code so beginners always see how HTML, CSS,
            JavaScript, and React fit together.
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {[
              { id: 1, label: "Lesson 1 • HTML Product Cards", desc: "Semantic <article> catalog" },
              { id: 2, label: "Lesson 2 • Responsive Grid", desc: "Auto-fit 1/2/3 columns" },
              { id: 9, label: "Lesson 9 • React Cart State", desc: "Add to Cart & live subtotal" },
              { id: 21, label: "Lesson 21 • Full Storefront", desc: "Filters, qty, image upload" }
            ].map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => onStartLearning(stage.id)}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 text-left transition hover:border-indigo-400 hover:bg-indigo-50/40 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-500"
              >
                <div>
                  <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    {stage.label}
                  </span>
                  <span className="block text-xs text-slate-600 dark:text-slate-400">
                    {stage.desc}
                  </span>
                </div>
                <ArrowRight size={15} className="text-slate-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Bento 2: Studio IDE Highlights */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              <Terminal size={13} /> Built-In Developer IDE
            </span>
            <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
              Colorful Code + Instant Preview
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              No setup headaches. Edit HTML, CSS, JS, or React JSX in a syntax-highlighted editor
              with Mobile, Tablet, and Desktop viewports.
            </p>
          </div>

          <div className="mt-5 space-y-2.5">
            {[
              "Green // comments explain every single function",
              "Big Screen split-pane mode for focused coding",
              "Progress & checklists saved in localStorage"
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                <CheckCircle2 size={15} className="shrink-0 text-emerald-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Skills Strip */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Code2, title: "HTML5 & Responsive CSS", sub: "Semantic structure & Grid" },
          { icon: Zap, title: "Modern ES6 & DOM", sub: "Events, .map(), .reduce()" },
          { icon: Layers, title: "React Core & Hooks", sub: "Components, Props, State" },
          { icon: ShoppingBag, title: "Real E-Commerce App", sub: "Cart, Filters, CRUD, Storage" }
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                <Icon size={18} />
              </span>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
