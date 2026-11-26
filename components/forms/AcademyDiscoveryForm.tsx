"use client";

import Link from "next/link";
import { LeadForm } from "./LeadForm";
import { SelectField, TextAreaField, TextField } from "@/components/ui/Field";
import { GRADE_GROUPS, LEARNING_FOCUSES } from "@/lib/simulator";

export function AcademyDiscoveryForm({ prefill = {}, onDone }: { prefill?: Record<string, string>; onDone: () => void }) {
  return (
    <LeadForm
      kind="academy-discovery"
      submitLabel="Book Discovery Call"
      successTitle="Your call request is in."
      successBody="An Academy learning advisor will email you within one business day with available discovery call slots."
      onDone={onDone}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Parent / Guardian name" name="parentName" required autoComplete="name" />
        <TextField label="Email" name="email" type="email" required autoComplete="email" />
        <TextField label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
        <TextField label="Number of children" name="children" type="number" min={1} max={8} defaultValue="1" />
        <SelectField
          label="Student grade group"
          name="studentGrade"
          required
          options={GRADE_GROUPS.map((g) => g.label)}
          defaultValue={prefill.studentGrade ?? ""}
        />
        <SelectField
          label="Learning focus"
          name="focus"
          options={LEARNING_FOCUSES.map((f) => f.label)}
          defaultValue={prefill.focus ?? ""}
        />
      </div>
      <TextAreaField
        label="Tell us about your child"
        name="notes"
        placeholder="Strengths, interests, learning needs, current schooling…"
      />
      <label className="flex items-start gap-3 rounded-xl bg-sage-50 p-3.5 text-xs leading-relaxed text-forest-700">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 h-4 w-4 accent-forest-800" />
        <span>
          I am the parent or legal guardian and consent to Pillar processing this information to arrange a discovery
          call, in line with the{" "}
          <Link href="/safeguarding" className="font-semibold underline">
            Child Safeguarding & Privacy Policy
          </Link>
          .
        </span>
      </label>
    </LeadForm>
  );
}
