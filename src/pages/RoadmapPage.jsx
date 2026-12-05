import { useState } from "react";
import ModuleCard from "../components/ModuleCard";
import ProgressBar from "../components/ProgressBar";

const PHASES = [
  "All",
  "Web Foundations",
  "React Core",
  "Ecosystem & Data",
  "Production & Capstone"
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
    <div className="w-full space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              120-Hour Course Roadmap
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              21 structured modules building the ShopCraft E-Commerce Store from HTML to React.
            </p>
          </div>
          <div className="w-full sm:w-72">
            <ProgressBar
              completed={completedLessons.length}
              total={lessons.length}
              label={`${completedHours} / 120 Hours Completed`}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {PHASES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPhase(item)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                phase === item
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {item}
            </button>
          ))}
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
