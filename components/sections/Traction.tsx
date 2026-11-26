import { Baby, Briefcase, Infinity as InfinityIcon, Repeat } from "lucide-react";

/**
 * TRACTION METRICS — placeholders supplied for the launch template.
 * Replace with verified figures before submitting to AWS Activate, investors or grant reviewers.
 */
const METRICS = [
  { value: "2x", label: "Generational Impact Model", note: "Every family touchpoint serves a child and an adult builder" },
  { value: "96%", label: "Student Mastery & Engagement", note: "Average weekly milestone completion" },
  { value: "120+", label: "Early-Stage Founders Incubated", note: "Across cohorts, co-working and mentorship tracks" },
  { value: "50+", label: "Active Industry Mentors", note: "Educators, operators and investors" },
];

const FLYWHEEL = [
  { icon: Baby, title: "Children learn", body: "Adaptive, character-first homeschooling builds tomorrow's thinkers and makers." },
  { icon: Briefcase, title: "Adults build", body: "Parents, educators and founders launch ventures from the same hub and platform." },
  { icon: Repeat, title: "Ventures reinvest", body: "Founders mentor students, hire graduates and create local economic opportunity." },
];

export function Traction() {
  return (
    <section id="impact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Generational impact &amp; traction</p>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
              Educate the next generation. Empower today&apos;s builders.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-forest-800/75 sm:text-lg">
              Most platforms serve either learners or founders. Pillar compounds both: the same families, mentors and
              infrastructure power a flywheel where education and enterprise reinforce each other.
            </p>
          </div>
          <ol className="relative grid gap-4 sm:grid-cols-3">
            {FLYWHEEL.map((f, i) => (
              <li key={f.title} className="relative rounded-3xl border border-sand-200 bg-white p-5 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage-100 text-forest-800">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest-800/75">{f.body}</p>
                {i === FLYWHEEL.length - 1 && (
                  <InfinityIcon className="absolute right-5 top-5 h-5 w-5 text-amber-600" aria-label="Repeats" />
                )}
              </li>
            ))}
          </ol>
        </div>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="flex flex-col-reverse bg-white p-7">
              <dt>
                <span className="block text-sm font-semibold">{m.label}</span>
                <span className="mt-1 block text-xs text-forest-700/60">{m.note}</span>
              </dt>
              <dd className="mb-3 font-serif text-5xl font-semibold tracking-tight text-forest-900">
                {m.value.replace(/[%+x]$/, "")}
                <span className="text-amber-600">{m.value.match(/[%+x]$/)?.[0]}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
