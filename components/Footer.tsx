import Link from "next/link";
import { ArrowRight, Building, Mail, MapPin, Phone } from "lucide-react";
import { PillarLogo } from "@/components/ui/PillarLogo";
import { OpenModalButton } from "@/components/ModalProvider";
import { site } from "@/lib/site";

const COLUMNS = [
  {
    title: "Pillar Academy",
    links: [
      { label: "Homeschool platform", href: "/#academy" },
      { label: "Curriculum customizer", href: "/#simulator" },
      { label: "Parent portal", href: "/portal" },
    ],
  },
  {
    title: "Venture Studio & Hub",
    links: [
      { label: "Incubation cohorts", href: "/#venture" },
      { label: "Mentorship", href: "/#mentorship" },
      { label: "Founder portal", href: "/portal" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pillar OS platform", href: "/#platform" },
      { label: "Impact", href: "/#impact" },
      { label: "Contact", href: `mailto:${site.email}` },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest-950 text-sage-200">
      {/* CTA band */}
      <div className="border-b border-forest-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-14 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-cream sm:text-4xl">Build what lasts — for both generations.</h2>
            <p className="mt-2 text-sage-300">Enrollment and incubation applications are reviewed on a rolling basis.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <OpenModalButton kind="academy" className="rounded-full bg-cream px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-white">
              Book an Academy Discovery Call
            </OpenModalButton>
            <OpenModalButton
              kind="venture"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-forest-950 transition hover:bg-amber-400"
            >
              Apply to Venture Hub <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </OpenModalButton>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1.4fr_2fr] lg:px-8">
        <div>
          <PillarLogo inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sage-300">{site.description}</p>
          <address className="mt-6 space-y-2.5 text-sm not-italic">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.country}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-500" />
              <a href={`mailto:${site.email}`} className="hover:text-cream">
                {site.email}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-500" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-cream">
                {site.phone}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Building className="h-4 w-4 shrink-0 text-amber-500" />
              <span>CAC Registration No. {site.registration}</span>
            </p>
          </address>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream">{c.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition hover:text-cream">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-forest-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-sage-300 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>
            © {year} {site.name}. All rights reserved. Registered in {site.address.country} · {site.registration}.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/safeguarding" className="hover:text-cream">
              Child Safeguarding &amp; Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cream">
              Terms of Service
            </Link>
            <a href={site.social.linkedin} className="hover:text-cream" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.social.x} className="hover:text-cream" target="_blank" rel="noopener noreferrer">
              X
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
