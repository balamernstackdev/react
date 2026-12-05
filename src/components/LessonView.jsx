import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Target,
  ListChecks,
  AlertTriangle,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
  Code2,
  ListOrdered
} from "lucide-react";
import CodePlayground from "./CodePlayground";

const GUIDE_TABS = [
  { id: "overview", label: "Overview & Goals", icon: BookOpen },
  { id: "steps", label: "Step-by-Step", icon: ListOrdered },
  { id: "code", label: "Code Explained", icon: Code2 },
  { id: "practice", label: "Practice & Mistakes", icon: Lightbulb }
];

export default function LessonView({
  lesson,
  totalLessons,
  completedLessons = [],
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
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="w-full space-y-5 px-4 py-5 sm:px-6 lg:px-8">
      {/* Studio Lesson Header + 21-Step Visual Timeline */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
              Lesson {lesson.id} / {totalLessons}
            </span>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {lesson.phase}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300">
              <Clock size={13} />
              {lesson.hours} Hours
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              isCompleted
                ? "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            {isCompleted ? <CheckCircle2 size={15} /> : <Circle size={15} />}
            <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
          </button>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {lesson.title}
        </h1>

        {/* Visual 21-Step Interactive Timeline */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1" aria-label="Lesson Step Timeline">
          {Array.from({ length: totalLessons }, (_, i) => i + 1).map((num) => {
            const active = num === lesson.id;
            const done = completedLessons.includes(num);
            return (
              <button
                key={num}
                type="button"
                onClick={() => onSelectLesson(num)}
                title={`Jump to Lesson ${num}`}
                className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition ${
                  active
                    ? "bg-indigo-600 text-white shadow-xs ring-2 ring-indigo-300 dark:ring-indigo-500/40"
                    : done
                    ? "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        {/* Segmented Guide Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          {GUIDE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-slate-900 text-white dark:bg-indigo-600"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <div className="mt-4">
          {activeTab === "overview" && (
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {lesson.explanation}
                </p>
                <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Expected Result:</strong>{" "}
                  {lesson.expectedResult}
                </p>
              </div>
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 dark:border-indigo-500/30 dark:bg-indigo-950/40 lg:col-span-5">
                <h2 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-indigo-800 dark:text-indigo-200">
                  <Target size={15} /> Learning Goals
                </h2>
                <ul className="list-disc space-y-1.5 pl-4 text-sm text-indigo-950 dark:text-indigo-100">
                  {lesson.learningGoals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "steps" && (
            <ol className="grid gap-2.5 sm:grid-cols-2">
              {lesson.instructions.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}

          {activeTab === "code" && (
            <div className="grid gap-3 sm:grid-cols-2">
              {lesson.codeExplanation.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <code className="block font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {item.code}
                  </code>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "practice" && (
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-500/30 dark:bg-amber-950/30">
                <h3 className="mb-1.5 flex items-center gap-1.5 text-sm font-bold text-amber-900 dark:text-amber-200">
                  <Lightbulb size={16} /> Hands-On Exercise
                </h3>
                <p className="text-sm text-amber-950 dark:text-amber-100">{lesson.exercise}</p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <ListChecks size={16} className="text-indigo-600 dark:text-indigo-400" /> Lesson
                  Checklist
                </h3>
                <div className="space-y-2">
                  {lesson.checklist.map((item, idx) => {
                    const checked = checkedItems.includes(idx);
                    return (
                      <label
                        key={idx}
                        className="flex cursor-pointer items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleChecklistItem(lesson.id, idx)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
                        />
                        <span className={checked ? "text-slate-400 line-through" : ""}>{item}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-500/30 dark:bg-rose-950/30">
                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-rose-900 dark:text-rose-200">
                  <AlertTriangle size={16} /> Common Mistakes
                </h3>
                <div className="space-y-2 text-xs">
                  {lesson.commonMistakes.map((m, idx) => (
                    <div key={idx}>
                      <p className="font-semibold text-rose-900 dark:text-rose-200">
                        Mistake: {m.mistake}
                      </p>
                      <p className="text-rose-800 dark:text-rose-300">Fix: {m.fix}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Live Interactive Code & Preview Studio */}
      <CodePlayground
        code={code}
        mode={lesson.mode}
        onChangeCode={onChangeCode}
        onReset={onResetCode}
        lessonId={lesson.id}
        lessonSummary={lesson.shortTitle}
      />

      {/* Bottom Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onPrev}
          disabled={lesson.id === 1}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={16} />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleComplete(lesson.id)}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
            isCompleted
              ? "bg-emerald-500/15 text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300"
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
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-xs hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next Lesson</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
