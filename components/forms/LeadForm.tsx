"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import type { LeadKind } from "@/lib/leads";
import { site } from "@/lib/site";

type Props = {
  kind: LeadKind;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  onDone: () => void;
  children: ReactNode;
};

export function LeadForm({ kind, submitLabel, successTitle, successBody, onDone, children }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const fields = Object.fromEntries(
      Array.from(new FormData(e.currentTarget).entries()).map(([k, v]) => [k, String(v)])
    );
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, fields }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center py-6 text-center animate-fade-up">
        <div className="rounded-full bg-sage-100 p-4 text-forest-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold">{successTitle}</h3>
        <p className="mt-2 max-w-sm text-sm text-forest-700/80">{successBody}</p>
        <button
          onClick={onDone}
          className="mt-6 rounded-full bg-forest-900 px-6 py-2.5 text-sm font-semibold text-cream transition hover:bg-forest-800"
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {children}
      {/* Honeypot field — hidden from humans */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {error} You can also reach us at{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-semibold text-cream transition hover:bg-forest-800 disabled:opacity-70"
      >
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {status === "sending" ? "Submitting…" : submitLabel}
        {status !== "sending" && <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />}
      </button>
    </form>
  );
}
