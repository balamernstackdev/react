import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import CodePlayground from "../components/CodePlayground";

export default function ProjectPage({ lessons, milestones, onOpenLesson }) {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const milestone = milestones[selectedStageIndex];
  const lesson = lessons.find((l) => l.id === milestone.lessonId) || lessons[0];

  return (
    <div className="w-full space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              <Layers size={14} /> Continuous Course Project
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              ShopCraft E-Commerce Evolution
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              See how the exact same storefront grows from a plain HTML list into a full React store.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLesson(lesson.id)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <span>Open Lesson {lesson.id}</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, idx) => {
            const active = idx === selectedStageIndex;
            return (
              <button
                key={m.lessonId}
                type="button"
                onClick={() => setSelectedStageIndex(idx)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? "border-indigo-500 bg-indigo-50 text-indigo-950 dark:bg-indigo-500/20 dark:text-indigo-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <span className="block text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  Lesson {m.lessonId}
                </span>
                <span className="block text-sm font-semibold">{m.stage}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{milestone.stage}</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{milestone.description}</p>
      </div>

      <CodePlayground
        code={lesson.files}
        mode={lesson.mode}
        onChangeCode={() => {}}
        onReset={() => {}}
        lessonId={lesson.id}
        lessonSummary={lesson.shortTitle}
      />
    </div>
  );
}
