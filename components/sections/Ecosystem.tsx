"use client";

import { useState, type ComponentType } from "react";
import {
  ArrowRight,
  Brain,
  Compass,
  GraduationCap,
  Handshake,
  Route,
  Rocket,
  Users,
  Wifi,
} from "lucide-react";
import { useModals } from "@/components/ModalProvider";

type Feature = { icon: ComponentType<{ className?: string }>; title: string; body: string; modules: string[] };

type Wing = {
  id: "academy" | "venture";
  eyebrow: string;
  title: string;
  summary: string;
  icon: ComponentType<{ className?: string }>;
  cta: string;
  features: Feature[];
};

const WINGS: Wing[] = [
  {
    id: "academy",
    eyebrow: "Wing 1 · Pillar Academy Cloud",
    title: "Holistic Homeschooling Platform",
    summary: "A personalised, adaptive K-12 learning system that grows with each child — and keeps parents in the loop.",
    icon: GraduationCap,
    cta: "Book an Academy Discovery Call",
    features: [
      {
        icon: Compass,
        title: "Paced to every child",
        body: "Specialised, supportive curriculum tailored to each child's pace and strengths. Adaptive diagnostics adjust weekly plans so no learner is rushed or held back.",
        modules: ["Adaptive diagnostics", "Personal pacing engine", "Learning-needs profiles"],
      },
      {
        icon: Route,
        title: "Digital pathways & projects",
        body: "Structured learning pathways with project-based assessments, captured in a living mastery portfolio. Parents and tutors collaborate on one shared timeline.",
        modules: ["Curriculum tracker", "Mastery portfolio", "Parent–tutor workspace"],
      },
      {
        icon: Brain,
        title: "Character & critical thinking",
        body: "Foundational literacy and STEM sit alongside character formation, ethics and reasoning — measured with rubrics, not just test scores.",
        modules: ["Competency rubrics", "Reflection journals", "Character milestones"],
      },
    ],
  },
  {
    id: "venture",
    eyebrow: "Wing 2 · Pillar Venture Studio & Hub OS",
    title: "Incubation, Co-Working & Mentorship",
    summary: "A digital founder incubation portal paired with a physical hub — from first idea to investor-ready.",
    icon: Rocket,
    cta: "Apply for Venture Incubation",
    features: [
      {
        icon: Rocket,
        title: "Structured venture curriculum",
        body: "Milestone-based 12-week incubation for adults and early-stage founders, with stage-specific playbooks and investor-readiness tracking.",
        modules: ["Milestone tracker", "Founder playbooks", "Readiness scoring"],
      },
      {
        icon: Wifi,
        title: "Smart co-working hub",
        body: "Book desks, meeting rooms and studio time in seconds. High-speed connectivity, reliable power and a community of builders on site.",
        modules: ["Seat & room booking", "Access passes", "Community events"],
      },
      {
        icon: Handshake,
        title: "1-on-1 mentorship & growth",
        body: "Direct mentor matching by sector and stage, pitch readiness reviews, and access to growth resources, partners and investors.",
        modules: ["Mentor matching", "Office-hours booking", "Pitch reviews"],
      },
    ],
  },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="border-y border-sand-200 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">The Dual-Winged Ecosystem</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">
            Two wings. One operating system for generational growth.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-forest-800/75 sm:text-lg">
            Pillar OS unifies two scalable digital ecosystems on shared cloud infrastructure — identity, scheduling,
            progress tracking and mentorship — so families and founders grow side by side.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2">
          <div
            className="absolute -top-10 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-sand-200 bg-cream px-4 py-2 text-xs font-semibold text-forest-800 shadow-card lg:flex"
            aria-hidden="true"
          >
            <Users className="h-4 w-4 text-amber-600" /> Shared Pillar OS core
          </div>
          {WINGS.map((w) => (
            <WingCard key={w.id} wing={w} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WingCard({ wing }: { wing: Wing }) {
  const [active, setActive] = useState(0);
  const { openModal } = useModals();
  const dark = wing.id === "venture";
  const feature = wing.features[active];

  return (
    <article
      id={wing.id}
      className={`flex flex-col rounded-3xl p-6 sm:p-9 ${dark ? "bg-forest-900 text-cream" : "border border-sand-200 bg-cream"}`}
    >
      <div className="flex items-center gap-3">
        <span className={`rounded-2xl p-3 ${dark ? "bg-forest-800 text-amber-400" : "bg-white text-forest-800 shadow-card"}`}>
          <wing.icon className="h-6 w-6" />
        </span>
        <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? "text-sage-300" : "text-forest-600"}`}>{wing.eyebrow}</p>
      </div>
      <h3 className="mt-6 font-serif text-2xl font-semibold sm:text-3xl">{wing.title}</h3>
      <p className={`mt-3 leading-relaxed ${dark ? "text-sage-200" : "text-forest-800/75"}`}>{wing.summary}</p>

      <div className="mt-8 grid gap-2 sm:grid-cols-3" role="tablist" aria-label={`${wing.title} features`}>
        {wing.features.map((f, i) => {
          const on = i === active;
          return (
            <button
              key={f.title}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left text-sm font-semibold transition sm:flex-col sm:items-start ${
                on
                  ? dark
                    ? "bg-amber-500 text-forest-950"
                    : "bg-forest-900 text-cream"
                  : dark
                    ? "bg-forest-800/70 text-sage-100 hover:bg-forest-800"
                    : "bg-white text-forest-800 hover:bg-sage-50"
              }`}
            >
              <f.icon className="h-5 w-5 shrink-0" />
              <span className="leading-snug">{f.title}</span>
            </button>
          );
        })}
      </div>

      <div
        key={active}
        role="tabpanel"
        className={`mt-4 flex-1 animate-fade-up rounded-2xl p-5 ${dark ? "bg-forest-800/60" : "bg-white shadow-card"}`}
      >
        <p className={`leading-relaxed ${dark ? "text-sage-100" : "text-forest-800/85"}`}>{feature.body}</p>
        <p className={`mt-4 text-[11px] font-semibold uppercase tracking-wider ${dark ? "text-sage-300" : "text-forest-600"}`}>
          Pillar OS modules
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {feature.modules.map((m) => (
            <span
              key={m}
              className={`rounded-full px-3 py-1 text-xs font-medium ${dark ? "bg-forest-950/60 text-amber-300" : "bg-sage-100 text-forest-800"}`}
            >
              {m}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => openModal(wing.id)}
        className={`group mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold ${dark ? "text-amber-400" : "text-forest-900"}`}
      >
        {wing.cta}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
    </article>
  );
}

