"use client";

import { useState } from "react";
import { CalendarCheck, Check, Flag, Monitor, Users } from "lucide-react";

const phases = [
  { label: "Discovery", done: true },
  { label: "Design", done: true },
  { label: "MVP Sprint", active: true },
  { label: "Pitch", done: false },
];

const mentors = [
  { name: "Dr. Funmi A.", role: "Fintech scaling", slot: "Tue · 10:00" },
  { name: "Ibrahim K.", role: "Go-to-market", slot: "Wed · 14:30" },
  { name: "Grace E.", role: "Fundraising", slot: "Thu · 11:00" },
];

// 0 = available, 1 = occupied
const DESKS = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1];

export function VentureDashboard() {
  const [booked, setBooked] = useState<string | null>(null);
  const [desk, setDesk] = useState<number | null>(null);
  const available = DESKS.filter((d) => d === 0).length - (desk !== null ? 1 : 0);

  return (
    <div className="grid gap-3 p-3 sm:grid-cols-5 sm:p-4">
      {/* Startup + incubation milestones */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-forest-900 font-serif font-semibold text-amber-400">K</div>
            <div>
              <p className="text-sm font-semibold">Kora Farms</p>
              <p className="text-xs text-forest-700/60">AgriTech · Cohort 04 · Week 8 of 12</p>
            </div>
          </div>
          <span className="hidden rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800 sm:inline">MVP Built</span>
        </div>
        <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">
          <Flag className="h-3.5 w-3.5" /> Incubation milestones
        </p>
        <ol className="mt-3 flex items-center">
          {phases.map((p, i) => (
            <li key={p.label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold ${
                    p.done ? "bg-forest-700 text-white" : p.active ? "bg-amber-500 text-white ring-4 ring-amber-100" : "bg-sand text-forest-700/50"
                  }`}
                >
                  {p.done ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <span className="whitespace-nowrap text-[10px] font-medium text-forest-700/80">{p.label}</span>
              </div>
              {i < phases.length - 1 && <span className={`mx-1 mb-5 h-0.5 flex-1 ${p.done ? "bg-forest-700" : "bg-sand-200"}`} />}
            </li>
          ))}
        </ol>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            ["Pilot users", "14"],
            ["Readiness", "61%"],
            ["MRR", "₦420k"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-sage-50 py-2">
              <p className="font-serif text-lg font-semibold">{v}</p>
              <p className="text-[10px] text-forest-700/60">{k}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Co-working availability */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-2">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">
            <Monitor className="h-3.5 w-3.5" /> Hub floor
          </p>
          <span className="text-[11px] font-semibold text-forest-700">{available} free</span>
        </div>
        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {DESKS.map((d, i) => {
            const mine = desk === i;
            return (
              <button
                key={i}
                type="button"
                disabled={d === 1}
                onClick={() => setDesk(mine ? null : i)}
                aria-label={d === 1 ? `Desk ${i + 1} occupied` : `Reserve desk ${i + 1}`}
                className={`aspect-square rounded-md transition ${
                  mine ? "bg-amber-500 ring-2 ring-amber-200" : d === 1 ? "bg-forest-800/80" : "bg-sage-200 hover:bg-sage-300"
                }`}
              />
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-forest-700/70">
          {desk !== null ? (
            <span className="font-semibold text-amber-700">Desk {desk + 1} reserved for today ✓</span>
          ) : (
            "Tap a green desk to reserve"
          )}
        </p>
      </div>

      {/* Mentor office hours */}
      <div className="rounded-2xl border border-sand-200 bg-white p-4 sm:col-span-5">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-700/60">
          <Users className="h-3.5 w-3.5" /> Mentor office hours
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {mentors.map((m) => {
            const isBooked = booked === m.name;
            return (
              <li key={m.name} className="flex items-center justify-between gap-2 rounded-xl bg-cream px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{m.name}</p>
                  <p className="truncate text-[10px] text-forest-700/60">
                    {m.role} · {m.slot}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBooked(isBooked ? null : m.name)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold transition ${
                    isBooked ? "bg-forest-700 text-white" : "bg-white text-forest-800 ring-1 ring-forest-900/15 hover:ring-forest-900/40"
                  }`}
                >
                  {isBooked ? <CalendarCheck className="h-3 w-3" /> : null}
                  {isBooked ? "Booked" : "Book"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
