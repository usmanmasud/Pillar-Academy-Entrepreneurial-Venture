"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Briefcase, GraduationCap, Info, Lightbulb, UserRound } from "lucide-react";
import { TextField } from "@/components/ui/Field";
import { PillarLogo } from "@/components/ui/PillarLogo";
import { useModals } from "@/components/ModalProvider";

const ROLES = [
  { id: "parent", label: "Parent", icon: UserRound },
  { id: "student", label: "Student", icon: GraduationCap },
  { id: "founder", label: "Founder", icon: Briefcase },
  { id: "mentor", label: "Mentor", icon: Lightbulb },
] as const;

/**
 * Sign-in UI for the Pillar OS member portal. Wire handleSubmit to your auth provider
 * (e.g. Amazon Cognito via Amplify Auth, or NextAuth) when the portal backend goes live.
 */
export function PortalLogin() {
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("parent");
  const [notice, setNotice] = useState(false);
  const { openModal } = useModals();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setNotice(true);
  }

  return (
    <div className="w-full max-w-md rounded-3xl border border-sand-200 bg-white p-7 shadow-lift sm:p-9">
      <Link href="/" aria-label="Back to home">
        <PillarLogo />
      </Link>
      <h1 className="mt-8 font-serif text-3xl font-semibold">Sign in to Pillar OS</h1>
      <p className="mt-2 text-sm text-forest-700/70">One account for learning, building and mentoring.</p>

      <div className="mt-6 grid grid-cols-4 gap-1.5 rounded-2xl bg-sand p-1.5" role="radiogroup" aria-label="I am a">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="radio"
            aria-checked={role === r.id}
            onClick={() => setRole(r.id)}
            className={`flex flex-col items-center gap-1 rounded-xl py-2.5 text-[11px] font-semibold transition ${
              role === r.id ? "bg-white text-forest-900 shadow-sm" : "text-forest-700/70 hover:text-forest-900"
            }`}
          >
            <r.icon className="h-4 w-4" />
            {r.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <TextField label={role === "student" ? "Student ID or email" : "Email"} name="email" required autoComplete="username" />
        <TextField label="Password" name="password" type="password" required autoComplete="current-password" />
        <button type="submit" className="w-full rounded-full bg-forest-900 py-3.5 text-sm font-semibold text-cream transition hover:bg-forest-800">
          Sign in
        </button>
      </form>

      {notice && (
        <p role="status" className="mt-4 flex gap-2 rounded-xl bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
          <Info className="h-4 w-4 shrink-0" />
          Pillar OS is in private beta. Portal access is provisioned after enrollment or acceptance — request access below.
        </p>
      )}

      <div className="mt-6 border-t border-sand-200 pt-5 text-center text-sm text-forest-700/80">
        New to Pillar?{" "}
        <button
          type="button"
          onClick={() => openModal(role === "parent" || role === "student" ? "academy" : "venture")}
          className="font-semibold text-amber-700 underline-offset-2 hover:underline"
        >
          {role === "parent" || role === "student" ? "Book a discovery call" : "Apply to Venture Hub"}
        </button>
      </div>
    </div>
  );
}
