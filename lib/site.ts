/**
 * Central organization details. Replace every placeholder before going live —
 * AWS Activate and other verification reviewers cross-check these against
 * your registration documents and domain.
 */
export const site = {
  name: "Pillar Academy & Entrepreneurial Venture",
  shortName: "Pillar",
  product: "Pillar OS",
  tagline: "Generational Impact Through Holistic Education & Venture Creation.",
  description:
    "Pillar OS is a cloud platform unifying an adaptive homeschool learning system for children with a venture incubation, mentorship and co-working operating system for early-stage founders.",
  url: "https://www.pillarventure.org",
  // Use an address on your own custom domain (not Gmail/Yahoo) — required for AWS Activate.
  email: "hello@pillarventure.org",
  phone: "+234 000 000 0000",
  address: {
    line1: "[Hub Street Address]",
    line2: "[City], [State]",
    country: "Nigeria",
  },
  registration: "RC [0000000]", // CAC registration number
  social: {
    linkedin: "https://www.linkedin.com/company/pillar-venture",
    x: "https://x.com/pillarventure",
  },
} as const;

export const navLinks = [
  { label: "Dual Ecosystem", href: "/#ecosystem" },
  { label: "Pillar Academy (K-12)", href: "/#academy" },
  { label: "Venture Studio & Hub", href: "/#venture" },
  { label: "Mentorship", href: "/#mentorship" },
] as const;
