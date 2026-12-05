import { useState } from "react";
import ModuleCard from "../components/ModuleCard";
import ProgressBar from "../components/ProgressBar";

const PHASES = [
  { id: "All", label: "All Modules", dot: "bg-slate-400" },
  { id: "Web Foundations", label: "1. Web Foundations", dot: "bg-sky-500" },
  { id: "React Core", label: "2. React Core", dot: "bg-indigo-500" },
  { id: "Ecosystem & Data", label: "3. Ecosystem & Data", dot: "bg-violet-500" },
  { id: "Production & Capstone", label: "4. Production & Capstone", dot: "bg-emerald-500" }
];

export default function RoadmapPage({
  lessons,
  completedLessons,
  currentLessonId,
  onOpenLesson,
  onToggleComplete
}) {
  const [phase, setPhase] = useState("All");

  const filtered =
    phase === "All" ? lessons : lessons.filter((lesson) => lesson.phase === phase);

  const completedHours = lessons
    .filter((l) => completedLessons.includes(l.id))
    .reduce((sum, l) => sum + l.hours, 0);

  return (
    <div className="w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="studio-grid-bg rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              Interactive Skill Tree
            </span>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              120-Hour E-Commerce React Roadmap
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              21 progressive modules building the ShopCraft E-Commerce Store from HTML to React.
            </p>
          </div>
          <div className="w-full rounded-2xl border border-slate-200 bg-slate-50/90 p-3.5 dark:border-slate-800 dark:bg-slate-950/70 sm:w-80">
            <ProgressBar
              completed={completedLessons.length}
              total={lessons.length}
              label={`${completedHours} / 120 Hours Completed`}
            />
          </div>
        </div>

        {/* Phase Filter Cards */}
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {PHASES.map((item) => {
            const count =
              item.id === "All"
                ? lessons.length
                : lessons.filter((l) => l.phase === item.id).length;
            const hrs =
              item.id === "All"
                ? 120
                : lessons
                    .filter((l) => l.phase === item.id)
                    .reduce((s, l) => s + l.hours, 0);
            const active = phase === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPhase(item.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? "border-indigo-500 bg-indigo-50/80 shadow-xs dark:bg-indigo-600/20"
                    : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {count} lessons • {hrs}h
                  </span>
                </div>
                <span className="mt-1.5 block text-xs font-bold text-slate-900 dark:text-white">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((lesson) => (
          <ModuleCard
            key={lesson.id}
            lesson={lesson}
            isCompleted={completedLessons.includes(lesson.id)}
            isCurrent={lesson.id === currentLessonId}
            onOpen={onOpenLesson}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>
    </div>
  );
}
