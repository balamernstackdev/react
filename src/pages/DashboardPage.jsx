import { ArrowRight, CheckCircle2, Clock, Award, RotateCcw } from "lucide-react";
import ProgressBar from "../components/ProgressBar";

export default function DashboardPage({
  lessons,
  completedLessons,
  nextLesson,
  onOpenLesson,
  onResetProgress
}) {
  const completedList = lessons.filter((l) => completedLessons.includes(l.id));
  const completedHours = completedList.reduce((sum, l) => sum + l.hours, 0);
  const totalHours = lessons.reduce((sum, l) => sum + l.hours, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Student Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Track your completed lessons, study hours, and next recommended step.
          </p>
        </div>

        {completedLessons.length > 0 && (
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw size={14} />
            Reset Progress
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400" />
            Lessons Completed
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {completedList.length}{" "}
            <span className="text-base font-medium text-slate-500 dark:text-slate-400">
              / {lessons.length}
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Clock size={15} className="text-indigo-600 dark:text-indigo-400" />
            Study Hours Completed
          </div>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
            {completedHours}h{" "}
            <span className="text-base font-medium text-slate-500 dark:text-slate-400">
              / {totalHours}h
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Award size={15} className="text-amber-500" />
            Course Status
          </div>
          <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            {completedList.length === lessons.length ? "Course Complete!" : "In Progress"}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <ProgressBar
          completed={completedList.length}
          total={lessons.length}
          label="Overall Completion"
        />
      </div>

      <section className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 dark:border-indigo-500/30 dark:bg-indigo-950/40">
        <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
          Next Recommended Lesson
        </span>
        <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
          {nextLesson.title}
        </h2>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{nextLesson.explanation}</p>
        <button
          type="button"
          onClick={() => onOpenLesson(nextLesson.id)}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <span>Open Lesson {nextLesson.id}</span>
          <ArrowRight size={16} />
        </button>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">Completed Lessons</h2>
        {completedList.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            You haven&apos;t marked any lessons complete yet. Open Lesson 1 to get started!
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {completedList.map((lesson) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 text-left hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lesson.title}
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {lesson.hours}h
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
