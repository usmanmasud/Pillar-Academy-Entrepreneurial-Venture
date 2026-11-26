import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="[Date]"
      intro={`These terms govern your use of the Pillar OS platform, Pillar Academy programmes and Pillar Venture Studio & Hub services provided by ${site.name}.`}
    >
      <section>
        <h2>1. Accounts</h2>
        <p>
          You must provide accurate information and keep your credentials secure. Student accounts may only be created by
          a parent or legal guardian.
        </p>
      </section>
      <section>
        <h2>2. Programmes, memberships and bookings</h2>
        <ul>
          <li>Academy enrollment, incubation cohorts, co-working passes and mentorship tracks are subject to the fees and schedules in your enrollment or membership agreement.</li>
          <li>Hub resources (desks, rooms, studio time) are booked through Pillar OS and subject to the Hub Code of Conduct.</li>
          <li>Simulator outputs on this website are indicative plans, not contractual commitments.</li>
        </ul>
      </section>
      <section>
        <h2>3. Acceptable use</h2>
        <p>
          You agree not to misuse the platform, access other members&apos; data, or engage in conduct that endangers the
          safety of children or other members. We may suspend accounts that breach these terms or our Child Safeguarding
          Policy.
        </p>
      </section>
      <section>
        <h2>4. Intellectual property</h2>
        <p>
          Founders retain full ownership of their ventures and intellectual property. Pillar OS software, curriculum
          content and branding remain the property of {site.name}.
        </p>
      </section>
      <section>
        <h2>5. Liability &amp; governing law</h2>
        <p>
          To the extent permitted by law, our liability is limited to fees paid in the preceding three months. These terms
          are governed by the laws of the Federal Republic of {site.address.country}.
        </p>
      </section>
      <section>
        <h2>6. Contact</h2>
        <p>
          Questions? Email <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
