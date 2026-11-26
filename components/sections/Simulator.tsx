"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  ClipboardCheck,
  FlaskConical,
  Gauge,
  GraduationCap,
  Hammer,
  MessagesSquare,
  NotebookPen,
  Rocket,
  Sun,
  Ticket,
} from "lucide-react";
import { useModals } from "@/components/ModalProvider";
import {
  GRADE_GROUPS,
  LEARNING_FOCUSES,
  STARTUP_STAGES,
  SUPPORT_TRACKS,
  buildAcademyPlan,
  buildVenturePlan,
  type AcademyPlan,
  type FocusId,
  type GradeId,
  type StageId,
  type SupportId,
  type VenturePlan,
} from "@/lib/simulator";

type Track = "academy" | "venture";

export function Simulator() {
  const [track, setTrack] = useState<Track>("academy");

  return (
    <section id="simulator" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Live product demo · Pillar OS MVP</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
              Pillar Pathway &amp; Readiness Simulator
            </h2>
          </div>
          <p className="text-base leading-relaxed text-forest-800/75">
            Try the same planning engine that powers Pillar OS onboarding. Choose a track, set your inputs, and get an
            instant, personalised plan.
          </p>
        </div>

        <div role="tablist" aria-label="Simulator tracks" className="mt-10 inline-flex w-full rounded-2xl border border-sand-200 bg-white p-1.5 shadow-card sm:w-auto">
          <TrackTab active={track === "academy"} onClick={() => setTrack("academy")} icon={<GraduationCap className="h-4 w-4" />} label="Track A" sub="Homeschool Curriculum Customizer" />
          <TrackTab active={track === "venture"} onClick={() => setTrack("venture")} icon={<Rocket className="h-4 w-4" />} label="Track B" sub="Founder Incubation & Hub Pass Estimator" />
        </div>

        <div className="mt-6">{track === "academy" ? <AcademyTrack /> : <VentureTrack />}</div>
      </div>
    </section>
  );
}

function TrackTab({ active, onClick, icon, label, sub }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; sub: string }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex flex-1 items-center gap-3 rounded-xl px-4 py-3 text-left transition sm:flex-none ${
        active ? "bg-forest-900 text-cream" : "text-forest-800 hover:bg-sage-50"
      }`}
    >
      <span className={`rounded-lg p-2 ${active ? "bg-forest-800 text-amber-400" : "bg-sage-100"}`}>{icon}</span>
      <span>
        <span className={`block text-[10px] font-semibold uppercase tracking-wider ${active ? "text-sage-300" : "text-forest-600"}`}>{label}</span>
        <span className="block text-xs font-semibold sm:text-sm">{sub}</span>
      </span>
    </button>
  );
}

/* ---------------------------- shared bits ---------------------------- */

function OptionGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly { id: T; label: string; sub?: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold uppercase tracking-wider text-forest-700/70">{legend}</legend>
      <div className="mt-3 grid gap-2" role="radiogroup">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o.id)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
                on ? "border-forest-900 bg-forest-900 text-cream shadow-card" : "border-sand-200 bg-white hover:border-forest-600/40"
              }`}
            >
              <span>
                <span className="block text-sm font-semibold">{o.label}</span>
                {o.sub && <span className={`block text-xs ${on ? "text-sage-300" : "text-forest-700/60"}`}>{o.sub}</span>}
              </span>
              <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border-2 ${on ? "border-amber-400" : "border-sand-200"}`}>
                {on && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ProgressRow({ name, current, target }: { name: string; current: number; target: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs">
        <span className="font-medium">{name}</span>
        <span className="tabular-nums text-forest-700/70">
          {current}% <ArrowRight className="inline h-3 w-3" /> <strong className="text-forest-900">{target}%</strong>
        </span>
      </div>
      <div className="relative mt-1.5 h-2.5 overflow-hidden rounded-full bg-sand">
        <div className="absolute inset-y-0 left-0 rounded-full bg-amber-400/50 transition-all duration-700" style={{ width: `${target}%` }} />
        <div className="absolute inset-y-0 left-0 rounded-full bg-forest-700 transition-all duration-700" style={{ width: `${current}%` }} />
      </div>
    </div>
  );
}

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-sand-200 bg-white p-5 shadow-card sm:p-7 ${className}`}>{children}</div>;
}

/* ------------------------------ Track A ------------------------------ */

const FORMAT_ICON: Record<AcademyPlan["week"][number]["format"], React.ComponentType<{ className?: string }>> = {
  Lesson: NotebookPen,
  Project: Hammer,
  Lab: FlaskConical,
  Discussion: MessagesSquare,
  Assessment: ClipboardCheck,
};

function AcademyTrack() {
  const [grade, setGrade] = useState<GradeId>("primary");
  const [focus, setFocus] = useState<FocusId>("stem");
  const plan = useMemo(() => buildAcademyPlan(grade, focus), [grade, focus]);
  const { openModal } = useModals();

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Panel className="space-y-7 self-start">
        <OptionGroup legend="Student age / grade group" options={GRADE_GROUPS.map((g) => ({ id: g.id, label: g.label, sub: g.ages }))} value={grade} onChange={setGrade} />
        <OptionGroup legend="Learning focus" options={LEARNING_FOCUSES} value={focus} onChange={setFocus} />
      </Panel>

      <div key={`${grade}-${focus}`} className="animate-fade-up space-y-6">
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-600">
                <CalendarDays className="h-4 w-4" /> Customised weekly learning roadmap
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold">
                {plan.grade.label} · {plan.focus.label}
              </h3>
            </div>
            <button
              onClick={() => openModal("academy", { studentGrade: plan.grade.label, focus: plan.focus.label })}
              className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2.5 text-xs font-semibold text-cream transition hover:bg-forest-800"
            >
              Book a call with this plan <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-5 flex items-start gap-2 rounded-xl bg-sage-50 px-4 py-3 text-sm text-forest-800">
            <Sun className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>
              <strong>Daily foundations:</strong> {plan.foundations}
            </span>
          </p>

          <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {plan.week.map((d) => {
              const Icon = FORMAT_ICON[d.format];
              return (
                <li key={d.day} className="flex flex-col rounded-2xl border border-sand-200 bg-cream p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-lg font-semibold">{d.day}</span>
                    <span className="text-[11px] font-medium tabular-nums text-forest-700/60">{d.minutes} min</span>
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-700">{d.title}</p>
                  <p className="mt-1 flex-1 text-sm leading-snug">{d.topic}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 self-start rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-800 ring-1 ring-sand-200">
                    <Icon className="h-3.5 w-3.5" /> {d.format}
                  </span>
                </li>
              );
            })}
          </ol>
        </Panel>

        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <Panel>
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-600">
              <Gauge className="h-4 w-4" /> Digital assessment dashboard
            </p>
            <p className="mt-1 text-xs text-forest-700/60">Projected competency mastery: baseline → end of term</p>
            <div className="mt-5 space-y-4">
              {plan.competencies.map((c) => (
                <ProgressRow key={c.name} {...c} />
              ))}
            </div>
          </Panel>
          <Panel className="flex flex-col">
            <div className="grid grid-cols-2 gap-3">
              {plan.stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-sage-50 p-3">
                  <p className="font-serif text-xl font-semibold">{s.value}</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-forest-700/70">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex-1 rounded-2xl bg-forest-900 p-4 text-cream">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sage-300">Term capstone project</p>
              <p className="mt-1.5 font-serif text-lg leading-snug">{plan.project}</p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Track B ------------------------------ */

function VentureTrack() {
  const [stage, setStage] = useState<StageId>("idea");
  const [support, setSupport] = useState<SupportId>("incubation");
  const plan = useMemo(() => buildVenturePlan(stage, support), [stage, support]);
  const { openModal } = useModals();

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <Panel className="space-y-7 self-start">
        <OptionGroup legend="Startup stage" options={STARTUP_STAGES.map((s) => ({ id: s.id, label: s.label, sub: s.blurb }))} value={stage} onChange={setStage} />
        <OptionGroup legend="Needed support" options={SUPPORT_TRACKS} value={support} onChange={setSupport} />
      </Panel>

      <div key={`${stage}-${support}`} className="animate-fade-up space-y-6">
        <Panel>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-600">
                <CalendarDays className="h-4 w-4" /> Tailored 12-week venture roadmap
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold">
                {plan.stage.label} · {plan.support.label}
              </h3>
            </div>
            <button
              onClick={() => openModal("venture", { stage: plan.stage.label, support: plan.support.label })}
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-amber-700"
            >
              Apply with this roadmap <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <ol className="relative mt-6 grid gap-4 md:grid-cols-4">
            <span className="absolute left-0 right-0 top-[15px] hidden h-0.5 bg-sand-200 md:block" aria-hidden="true" />
            {plan.phases.map((p, i) => (
              <li key={p.title} className="relative">
                <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-forest-900 text-xs font-bold text-amber-400 ring-4 ring-white">
                  {i + 1}
                </span>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-amber-700">{p.weeks}</p>
                <p className="mt-0.5 font-serif text-lg font-semibold leading-snug">{p.title}</p>
                <ul className="mt-2 space-y-1">
                  {p.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-1.5 text-sm text-forest-800/85">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" /> {m}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-lg bg-cream px-2.5 py-1.5 text-[11px] text-forest-700/80">
                  <strong>Deliverable:</strong> {p.deliverable}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-forest-700/70">
            <strong className="text-forest-900">Weekly rhythm:</strong> {plan.phases[0].rhythm}
          </p>
        </Panel>

        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <HubPass plan={plan} />
          <Panel>
            <div className="flex items-start justify-between">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-600">
                  <Gauge className="h-4 w-4" /> Investor readiness tracker
                </p>
                <p className="mt-1 text-xs text-forest-700/60">Today → after 12 weeks</p>
              </div>
              <p className="font-serif text-3xl font-semibold tabular-nums">
                {plan.score.current}
                <span className="text-base text-forest-700/50"> → </span>
                <span className="text-amber-600">{plan.score.target}</span>
              </p>
            </div>
            <div className="mt-5 space-y-4">
              {plan.readiness.map((r) => (
                <ProgressRow key={r.name} {...r} />
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function HubPass({ plan }: { plan: VenturePlan }) {
  const { pass } = plan;
  return (
    <div className="relative overflow-hidden rounded-3xl bg-forest-900 p-6 text-cream shadow-lift">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/20 blur-2xl" aria-hidden="true" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sage-300">
            <Ticket className="h-4 w-4" /> Hub resource pass
          </p>
          <p className="mt-2 font-serif text-2xl font-semibold">{pass.name}</p>
        </div>
        <span className="rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-950">{pass.tier}</span>
      </div>
      <dl className="relative mt-5 grid grid-cols-2 gap-3">
        {[
          ["Hub hours / mo", `~${pass.hubHoursPerMonth}`],
          ["Mentor hours", `${pass.mentorHours} hrs`],
          ["Meeting rooms", `${pass.roomHours} hrs / mo`],
          ["Workshops", String(pass.workshops)],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col-reverse rounded-xl bg-forest-800/80 px-3 py-2.5">
            <dt className="text-[11px] text-sage-300">{k}</dt>
            <dd className="font-serif text-lg font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="relative mt-4 text-sm font-semibold">{pass.desk}</p>
      <ul className="relative mt-2 space-y-1.5">
        {pass.perks.map((p) => (
          <li key={p} className="flex items-center gap-2 text-sm text-sage-100">
            <BadgeCheck className="h-4 w-4 text-amber-400" /> {p}
          </li>
        ))}
      </ul>
      <div className="relative mt-5 border-t border-dashed border-sage-300/30 pt-3 text-[11px] tracking-wider text-sage-300">
        12-WEEK PASS · {plan.stage.label.toUpperCase()}
      </div>
    </div>
  );
}
