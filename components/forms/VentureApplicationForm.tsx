"use client";

import { LeadForm } from "./LeadForm";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { STARTUP_STAGES, SUPPORT_TRACKS } from "@/lib/simulator";

export function VentureApplicationForm({ prefill = {}, onDone }: { prefill?: Record<string, string>; onDone: () => void }) {
  return (
    <LeadForm
      kind="venture-application"
      submitLabel="Submit Application"
      successTitle="Application received."
      successBody="Our venture team reviews applications weekly. Expect an email with next steps — including a 20-minute fit call — within 5 business days."
      onDone={onDone}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Founder name" name="founderName" required autoComplete="name" />
        <TextField label="Email" name="email" type="email" required autoComplete="email" />
        <TextField label="Startup name" name="startupName" required />
        <TextField label="Website / deck link (optional)" name="link" type="url" placeholder="https://" />
        <SelectField
          label="Startup stage"
          name="stage"
          required
          options={STARTUP_STAGES.map((s) => s.label)}
          defaultValue={prefill.stage ?? ""}
        />
        <SelectField
          label="Support needed"
          name="support"
          required
          options={SUPPORT_TRACKS.map((s) => s.label)}
          defaultValue={prefill.support ?? ""}
        />
        <SelectField label="Team size" name="teamSize" options={["Solo founder", "2–3", "4–10", "10+"]} />
        <SelectField
          label="Sector"
          name="sector"
          options={["EdTech", "FinTech", "AgriTech", "HealthTech", "Climate", "Commerce / Retail", "Creative / Media", "Other"]}
        />
      </div>
      <TextAreaField
        label="What are you building, and for whom?"
        name="pitch"
        placeholder="One paragraph: the problem, your solution, and any traction so far."
      />
    </LeadForm>
  );
}
