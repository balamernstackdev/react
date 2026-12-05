import { Award, CheckCircle2, ArrowRight, ClipboardCheck } from "lucide-react";

export default function FinalProjectPage({
  requirements,
  presentationChecklist,
  checkedPresentation,
  onTogglePresentationItem,
  onOpenCapstoneLesson
}) {
  const readyCount = checkedPresentation.length;
  const total = presentationChecklist.length;

  return (
    <div className="w-full space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-900 p-8 text-white shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
          <Award size={14} /> Capstone Project • Lesson 21 (10 Hours)
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-4xl">
          Final Project: ShopCraft E-Commerce Store
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
          Bring together everything you learned across the 120-hour course—semantic HTML,
          responsive CSS Grid, React components, state, search, category filters, cart quantities,
          and localStorage.
        </p>
        <button
          type="button"
          onClick={onOpenCapstoneLesson}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-900 hover:bg-indigo-50"
        >
          <span>Open Lesson 21 Live Workspace</span>
          <ArrowRight size={16} />
        </button>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
            Project Requirements
          </h2>
          <ul className="space-y-3">
            {requirements.map((req) => (
              <li
                key={req}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <ClipboardCheck size={20} className="text-emerald-600 dark:text-emerald-400" />
              Presentation Checklist
            </h2>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              {readyCount} / {total} Ready
            </span>
          </div>

          <div className="space-y-3">
            {presentationChecklist.map((item, idx) => {
              const checked = checkedPresentation.includes(idx);
              return (
                <label
                  key={idx}
                  className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onTogglePresentationItem(idx)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span className={checked ? "text-slate-400 line-through dark:text-slate-500" : ""}>
                    {item}
                  </span>
                </label>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
