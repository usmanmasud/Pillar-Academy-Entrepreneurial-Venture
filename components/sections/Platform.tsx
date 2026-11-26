import { BarChart3, CalendarRange, Cloud, Fingerprint, Layers, Lock, Network, Smartphone } from "lucide-react";

const LAYERS = [
  {
    name: "Experience layer",
    items: [
      { icon: Smartphone, label: "Student, parent, founder & mentor portals" },
      { icon: Layers, label: "Responsive web app · mobile-ready" },
    ],
  },
  {
    name: "Pillar OS core services",
    items: [
      { icon: Fingerprint, label: "Unified identity & role-based access" },
      { icon: CalendarRange, label: "Scheduling: lessons, desks, rooms, office hours" },
      { icon: Network, label: "Pathway, mastery & readiness engines" },
    ],
  },
  {
    name: "Data & insight layer",
    items: [
      { icon: BarChart3, label: "Progress analytics & parent insight reports" },
      { icon: Lock, label: "Encrypted, parent-controlled student records" },
    ],
  },
  {
    name: "Cloud infrastructure",
    items: [{ icon: Cloud, label: "Serverless, auto-scaling, multi-tenant architecture" }],
  },
];

export function Platform() {
  return (
    <section id="platform" className="border-y border-sand-200 bg-sand/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Under the hood</p>
          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-5xl">A proprietary, cloud-native platform.</h2>
          <p className="mt-5 text-base leading-relaxed text-forest-800/75 sm:text-lg">
            Pillar OS is software first. Physical hubs and learning pods plug into a shared, multi-tenant platform —
            so every new family, founder or partner location scales on the same core services.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-forest-800">
            {[
              "Multi-tenant by design: launch new hubs and partner schools without new code",
              "Privacy-by-default for minors: guardian consent, least-privilege access, audit logs",
              "API-first engines reused across both wings — one roadmap, two markets",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          {LAYERS.map((layer, i) => (
            <div
              key={layer.name}
              className={`rounded-3xl p-5 ${i === 1 ? "bg-forest-900 text-cream shadow-lift" : "border border-sand-200 bg-white"}`}
            >
              <p className={`text-[11px] font-semibold uppercase tracking-wider ${i === 1 ? "text-amber-400" : "text-forest-600"}`}>
                {layer.name}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {layer.items.map((it) => (
                  <li
                    key={it.label}
                    className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${
                      i === 1 ? "bg-forest-800 text-sage-100" : "bg-cream text-forest-800"
                    }`}
                  >
                    <it.icon className="h-4 w-4 shrink-0" /> {it.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
