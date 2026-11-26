"use client";

import { useState } from "react";
import { GraduationCap, Rocket } from "lucide-react";
import { AcademyDashboard } from "./AcademyDashboard";
import { VentureDashboard } from "./VentureDashboard";

const TABS = [
  { id: "academy", label: "Pillar Academy Student OS", short: "Academy OS", icon: GraduationCap, url: "app.pillarventure.org/academy/amara" },
  { id: "venture", label: "Pillar Venture & Co-Working OS", short: "Venture OS", icon: Rocket, url: "app.pillarventure.org/venture/kora-farms" },
] as const;

export function HeroDashboard() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("academy");
  const current = TABS.find((t) => t.id === tab)!;

  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-br from-sage-200/70 via-sand to-amber-100/60 blur-2xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-3xl border border-forest-900/10 bg-sand/80 shadow-lift backdrop-blur">
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-sand-200 bg-white/70 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8a598]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ecd08f]" />
            <span className="h-2.5 w-2.5 rounded-full bg-sage-300" />
          </div>
          <div className="mx-auto truncate rounded-md bg-sand px-3 py-1 text-[11px] text-forest-700/60">{current.url}</div>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label="Pillar OS dashboards" className="flex gap-1 border-b border-sand-200 bg-white/40 p-1.5">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={active}
                aria-controls={`panel-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition sm:text-[13px] ${
                  active ? "bg-forest-900 text-cream shadow-sm" : "text-forest-800 hover:bg-white/80"
                }`}
              >
                <t.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{t.label}</span>
                <span className="sm:hidden">{t.short}</span>
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab} className="animate-fade-up">
          {tab === "academy" ? <AcademyDashboard /> : <VentureDashboard />}
        </div>
      </div>
    </div>
  );
}
