export type LeadKind = "academy-discovery" | "venture-application";

export type LeadPayload = {
  kind: LeadKind;
  fields: Record<string, string>;
};

const REQUIRED: Record<LeadKind, string[]> = {
  "academy-discovery": ["parentName", "email", "studentGrade", "consent"],
  "venture-application": ["founderName", "email", "startupName", "stage", "support"],
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead(input: unknown): { ok: true; data: LeadPayload } | { ok: false; error: string } {
  if (!input || typeof input !== "object") return { ok: false, error: "Invalid request body." };
  const { kind, fields } = input as Partial<LeadPayload>;
  if (kind !== "academy-discovery" && kind !== "venture-application") return { ok: false, error: "Unknown form type." };
  if (!fields || typeof fields !== "object") return { ok: false, error: "Missing form fields." };

  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(fields)) {
    if (typeof v !== "string") continue;
    clean[k.slice(0, 64)] = v.trim().slice(0, 2000);
  }
  for (const key of REQUIRED[kind]) {
    if (!clean[key]) return { ok: false, error: `Please complete the "${key}" field.` };
  }
  if (!EMAIL_RE.test(clean.email)) return { ok: false, error: "Please enter a valid email address." };
  return { ok: true, data: { kind, fields: clean } };
}
