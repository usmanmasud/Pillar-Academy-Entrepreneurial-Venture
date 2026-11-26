import { BookOpen, Check, Circle, Lightbulb, Sparkles, TrendingUp } from "lucide-react";

const subjects = [
  { name: "Literacy", value: 88, color: "bg-forest-700" },
  { name: "Numeracy", value: 82, color: "bg-forest-600" },
  { name: "Science", value: 91, color: "bg-amber-600" },
  { name: "Character", value: 94, color: "bg-sage-400" },
];

const milestones = [
  { label: "Fractions on a number line", done: true },
  { label: "Oral history interview project", done: true },
  { label: "Block coding: loops & events", done: false, active: true },
  { label: "Term 2 portfolio showcase", done: false },
];

const week = [62, 74, 70, 88, 81];

export function AcademyDashboard() {
  return (
    <div className="grid gap-3 p-3 sm:grid-cols-5 sm:p-4">
      {/* Student header + mastery */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-amber-100 font-serif font-semibold text-amber-800">AO</div>
            <div>
              <p className="text-sm font-semibold">Amara O.</p>
              <p className="text-xs text-forest-700/60">Primary 5 · STEM & Logic · Week 14</p>
            </div>
          </div>
          <span className="hidden items-center gap-1 rounded-full bg-sage-100 px-2.5 py-1 text-[11px] font-semibold text-forest-800 sm:inline-flex">
            <TrendingUp className="h-3 w-3" /> +6% this month
          </span>
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">Holistic subject mastery</p>
        <div className="mt-2 space-y-2.5">
          {subjects.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between text-xs">
                <span className="font-medium">{s.name}</span>
                <span className="font-semibold tabular-nums">{s.value}%</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-sand">
                <div className={`h-2 rounded-full ${s.color}`} style={{ width: `${s.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly engagement */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">Weekly engagement</p>
        <p className="mt-1 font-serif text-2xl font-semibold">
          18.5<span className="text-sm font-sans font-medium text-forest-700/60"> hrs</span>
        </p>
        <div className="mt-3 flex h-20 items-end gap-2">
          {week.map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div className={`w-full rounded-md ${i === 3 ? "bg-amber-500" : "bg-forest-700/80"}`} style={{ height: `${Math.round(v * 0.62)}px` }} />
              <span className="text-[10px] text-forest-700/50">{"MTWTF"[i]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-3">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">
          <BookOpen className="h-3.5 w-3.5" /> Personalised learning milestones
        </p>
        <ul className="mt-3 space-y-2">
          {milestones.map((m) => (
            <li key={m.label} className="flex items-center gap-2.5 text-xs">
              {m.done ? (
                <span className="grid h-5 w-5 place-items-center rounded-full bg-forest-700 text-white">
                  <Check className="h-3 w-3" />
                </span>
              ) : (
                <Circle className={`h-5 w-5 ${m.active ? "text-amber-600" : "text-sand-200"}`} />
              )}
              <span className={m.done ? "text-forest-700/60 line-through" : "font-medium"}>{m.label}</span>
              {m.active && <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">In progress</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* Parent insight */}
      <div className="rounded-2xl bg-forest-900 p-4 text-cream sm:col-span-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage-300">
          <Sparkles className="h-3.5 w-3.5" /> Parent & educator insight
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          Amara mastered fractions <strong className="text-amber-400">3 days ahead</strong> of plan. Suggest extending Thursday&apos;s
          maths project.
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-sage-300">
          <Lightbulb className="h-3.5 w-3.5" /> Tutor note shared with parent
        </p>
      </div>
    </div>
  );
}
