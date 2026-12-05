import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";

export default function ModuleCard({ lesson, isCompleted, isCurrent, onOpen, onToggleComplete }) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition dark:bg-slate-900 ${
        isCurrent
          ? "border-indigo-400 ring-2 ring-indigo-100 dark:border-indigo-500 dark:ring-indigo-500/20"
          : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
      }`}
    >
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
            {lesson.phase}
          </span>
          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isCompleted
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {isCompleted ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            <span>{isCompleted ? "Completed" : "Mark Done"}</span>
          </button>
        </div>

        <h3 className="mb-2 text-base font-bold text-slate-900 dark:text-white">{lesson.title}</h3>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">{lesson.explanation}</p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Clock size={14} />
          {lesson.hours} Hours
        </span>
        <button
          type="button"
          onClick={() => onOpen(lesson.id)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          <span>{isCurrent ? "Continue" : "Open Lesson"}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
