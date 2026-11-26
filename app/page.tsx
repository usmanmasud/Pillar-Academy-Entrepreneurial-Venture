import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Simulator } from "@/components/sections/Simulator";
import { Mentorship } from "@/components/sections/Mentorship";
import { Platform } from "@/components/sections/Platform";
import { Traction } from "@/components/sections/Traction";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.line2,
    addressCountry: site.address.country,
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <Hero />
        <Ecosystem />
        <Simulator />
        <Mentorship />
        <Traction />
        <Platform />
      </main>
      <Footer />
    </>
  );
}
