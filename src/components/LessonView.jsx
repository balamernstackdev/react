import {
  CheckCircle2,
  Circle,
  Target,
  ListChecks,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Clock
} from "lucide-react";
import CodePlayground from "./CodePlayground";

export default function LessonView({
  lesson,
  totalLessons,
  isCompleted,
  onToggleComplete,
  checkedItems,
  onToggleChecklistItem,
  code,
  onChangeCode,
  onResetCode,
  onPrev,
  onNext,
  onSelectLesson
}) {
  return (
    <div className="w-full space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Lesson Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              Lesson {lesson.id} of {totalLessons}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {lesson.phase}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Clock size={14} />
              {lesson.hours} Hours
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Jump to lesson"
              value={lesson.id}
              onChange={(e) => onSelectLesson(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {Array.from({ length: totalLessons }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num}>
                  Jump to Lesson {num}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => onToggleComplete(lesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                isCompleted
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-500/30"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {isCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
              <span>{isCompleted ? "Lesson Completed" : "Mark Complete"}</span>
            </button>
          </div>
        </div>

        <h1 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {lesson.explanation}
        </p>

        {/* Learning Goals */}
        <div className="mt-5 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/40">
          <h2 className="mb-2 flex items-center gap-2 text-sm font-bold text-indigo-900 dark:text-indigo-200">
            <Target size={16} />
            Learning Goals
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-indigo-950 dark:text-indigo-100">
            {lesson.learningGoals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step-by-step instructions + Code explanation */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
            Step-by-Step Instructions
          </h2>
          <ol className="list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {lesson.instructions.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
            What the Important Code Does
          </h2>
          <div className="space-y-3">
            {lesson.codeExplanation.map((item, idx) => (
              <div key={idx} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                <code className="block font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  {item.code}
                </code>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Interactive Code Panel & Working Preview */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            ShopCraft E-Commerce — Example Code & Live Preview
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Expected Result: {lesson.expectedResult}
          </span>
        </div>
        <CodePlayground
          code={code}
          mode={lesson.mode}
          onChangeCode={onChangeCode}
          onReset={onResetCode}
          lessonId={lesson.id}
          lessonSummary={lesson.shortTitle}
        />
      </section>

      {/* Hands-on Exercise + Checklist + Common Mistakes */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 dark:border-amber-500/30 dark:bg-amber-950/30">
          <h2 className="mb-2 flex items-center gap-2 text-base font-bold text-amber-900 dark:text-amber-200">
            <Lightbulb size={18} />
            Hands-On Exercise
          </h2>
          <p className="text-sm leading-relaxed text-amber-950 dark:text-amber-100">
            {lesson.exercise}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <ListChecks size={18} className="text-indigo-600 dark:text-indigo-400" />
            Lesson Checklist
          </h2>
          <div className="space-y-2.5">
            {lesson.checklist.map((item, idx) => {
              const checked = checkedItems.includes(idx);
              return (
                <label
                  key={idx}
                  className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleChecklistItem(lesson.id, idx)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className={checked ? "text-slate-400 line-through dark:text-slate-500" : ""}>
                    {item}
                  </span>
                </label>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5 dark:border-rose-500/30 dark:bg-rose-950/30">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-rose-900 dark:text-rose-200">
            <AlertTriangle size={18} />
            Common Mistakes & Fixes
          </h2>
          <div className="space-y-3 text-sm">
            {lesson.commonMistakes.map((m, idx) => (
              <div key={idx}>
                <p className="font-semibold text-rose-900 dark:text-rose-200">
                  Mistake: {m.mistake}
                </p>
                <p className="text-rose-800 dark:text-rose-300">Fix: {m.fix}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Lesson Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onPrev}
          disabled={lesson.id === 1}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={16} />
          <span>Previous Lesson</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
            isCompleted
              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-500/30"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          }`}
        >
          {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          <span>{isCompleted ? "Completed" : "Mark Lesson Complete"}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={lesson.id === totalLessons}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next Lesson</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
