import { NextResponse } from "next/server";
import { validateLead } from "@/lib/leads";

/**
 * Receives "Book an Academy Discovery Call" and "Apply for Venture Incubation / Co-Working"
 * submissions. Set LEADS_WEBHOOK_URL to forward them (e.g. an AWS Lambda function URL that
 * writes to DynamoDB and notifies via SES). Without it, submissions are logged server-side.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const result = validateLead(body);
  if (!result.ok) return NextResponse.json({ ok: false, error: result.error }, { status: 422 });

  // Honeypot: bots fill hidden fields; pretend success and drop the submission.
  if (result.data.fields.company_website) return NextResponse.json({ ok: true });

  const record = { ...result.data, receivedAt: new Date().toISOString(), id: crypto.randomUUID() };
  const webhook = process.env.LEADS_WEBHOOK_URL;

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[leads] forwarding failed", err);
      return NextResponse.json(
        { ok: false, error: "We couldn't submit right now. Please email us directly." },
        { status: 502 }
      );
    }
  } else {
    console.info("[leads] new submission", record);
  }

  return NextResponse.json({ ok: true, id: record.id });
}
