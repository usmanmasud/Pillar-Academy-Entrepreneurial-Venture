import { ArrowRight, CalendarClock, Handshake, Sparkles, UserRoundSearch } from "lucide-react";
import { OpenModalButton } from "@/components/ModalProvider";

const STEPS = [
  {
    icon: UserRoundSearch,
    title: "Profile & goals",
    body: "Founders share stage, sector and blockers; parents share each child's interests and learning needs.",
  },
  {
    icon: Sparkles,
    title: "Smart matching",
    body: "Pillar OS ranks mentors and educators by expertise, availability and track record with similar profiles.",
  },
  {
    icon: CalendarClock,
    title: "Book office hours",
    body: "Reserve 1-on-1 sessions in the portal. Notes, action items and follow-ups are logged to your roadmap.",
  },
  {
    icon: Handshake,
    title: "Measure progress",
    body: "Every session feeds the readiness or mastery tracker, so mentorship is accountable — not ad hoc.",
  },
];

const DOMAINS = [
  "Fundraising & investor relations",
  "Product & engineering",
  "Go-to-market & sales",
  "Finance & unit economics",
  "Legal & compliance",
  "AgriTech",
  "FinTech",
  "EdTech",
  "Creative industries",
  "Early-childhood education",
  "STEM tutoring",
  "Special learning needs",
];

export function Mentorship() {
  return (
    <section id="mentorship" className="bg-forest-900 py-20 text-cream sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.25fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">Mentorship engine</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
            The right mentor, at the right milestone.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-sage-200 sm:text-lg">
            One matching engine serves both wings: industry mentors for founders, and specialist educators and tutors for
            students — all scheduled, tracked and measured inside Pillar OS.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {DOMAINS.map((d) => (
              <span key={d} className="rounded-full border border-sage-300/25 px-3 py-1.5 text-xs text-sage-100">
                {d}
              </span>
            ))}
          </div>
          <OpenModalButton
            kind="venture"
            prefill={{ support: "Mentorship Track" }}
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-forest-950 transition hover:bg-amber-400"
          >
            Request a mentor match <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </OpenModalButton>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-forest-800/70 p-6 ring-1 ring-sage-300/10">
              <div className="flex items-center justify-between">
                <span className="rounded-2xl bg-forest-950/50 p-3 text-amber-400">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-serif text-4xl font-semibold text-forest-700">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sage-200">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
