import { ArrowRight, GraduationCap, Rocket, ShieldCheck } from "lucide-react";
import { HeroDashboard } from "@/components/dashboard/HeroDashboard";
import { OpenModalButton } from "@/components/ModalProvider";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-8 lg:pb-28">
        <div className="animate-fade-up">
          <a
            href="#ecosystem"
            className="inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white/70 py-1 pl-1 pr-3 text-xs font-medium text-forest-800 shadow-sm transition hover:border-forest-900/25"
          >
            <span className="rounded-full bg-forest-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
              Pillar OS
            </span>
            One cloud platform · Two growth ecosystems
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <h1 className="mt-6 font-serif text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-forest-900 sm:text-5xl lg:text-[3.6rem]">
            Generational Impact Through <em className="font-medium text-amber-700">Holistic Education</em> &amp; Venture Creation.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-forest-800/80 sm:text-lg">
            Pillar Academy &amp; Entrepreneurial Venture combines a personalized, cloud-powered homeschool curriculum for
            children with an end-to-end incubation, mentorship, and co-working platform for early-stage founders.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <OpenModalButton
              kind="academy"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-cream shadow-card transition hover:bg-forest-800"
            >
              <GraduationCap className="h-4 w-4" />
              Enroll a Student (Academy)
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </OpenModalButton>
            <OpenModalButton
              kind="venture"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/20 bg-white px-6 py-3.5 text-sm font-semibold text-forest-900 transition hover:border-amber-600 hover:text-amber-700"
            >
              <Rocket className="h-4 w-4" />
              Join Venture Hub &amp; Incubation
            </OpenModalButton>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-forest-900/10 pt-6">
            {[
              ["K-12", "Adaptive learning pathways"],
              ["12-wk", "Venture incubation sprints"],
              ["1:1", "Mentor matching"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-serif text-2xl font-semibold text-forest-900">{k}</dt>
                <dd className="mt-1 text-xs leading-snug text-forest-700/70">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 flex items-center gap-2 text-xs text-forest-700/70">
            <ShieldCheck className="h-4 w-4 text-forest-600" />
            Child-safeguarding first · Parent-controlled student data · Cloud-native &amp; secure by design
          </p>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}
