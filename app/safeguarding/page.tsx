import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Child Safeguarding & Privacy Policy" };

export default function SafeguardingPage() {
  return (
    <LegalPage
      title="Child Safeguarding & Privacy Policy"
      updated="[Date]"
      intro={`${site.name} is committed to the safety, wellbeing and privacy of every child and adult who uses Pillar OS, our learning pods and our hubs.`}
    >
      <section>
        <h2>1. Our safeguarding commitments</h2>
        <ul>
          <li>All educators, tutors and mentors with access to minors complete identity checks, reference checks and safeguarding training before onboarding.</li>
          <li>One-to-one sessions with students are scheduled and logged in Pillar OS; parents or guardians can view session records at any time.</li>
          <li>Founders and hub members do not have access to student data or student-facing spaces without explicit, supervised arrangements.</li>
          <li>A Designated Safeguarding Lead ([Name], [email]) receives and acts on every concern within 24 hours.</li>
        </ul>
      </section>
      <section>
        <h2>2. Data we collect</h2>
        <ul>
          <li>Parent/guardian contact details and consent records.</li>
          <li>Student learning data: progress, assessments, portfolio work and educator notes.</li>
          <li>Founder and member data: contact details, application information, bookings and mentorship records.</li>
        </ul>
      </section>
      <section>
        <h2>3. How we protect children&apos;s data</h2>
        <ul>
          <li>Student accounts are created and controlled by a verified parent or guardian.</li>
          <li>Data is encrypted in transit and at rest, with role-based, least-privilege access and audit logging.</li>
          <li>We never sell personal data or use student data for advertising.</li>
          <li>Guardians may request access, correction, export or deletion of their child&apos;s data at any time.</li>
        </ul>
      </section>
      <section>
        <h2>4. Reporting a concern</h2>
        <p>
          Email <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a> with the subject
          &ldquo;Safeguarding&rdquo;, or speak to any member of staff at our hub. If a child is in immediate danger, contact
          local emergency services first.
        </p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          {site.name}, {site.address.line1}, {site.address.line2}, {site.address.country}. Registration {site.registration}.
        </p>
      </section>
    </LegalPage>
  );
}
