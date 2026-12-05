import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
import { personal, siteUrl, skills } from "@/data/resume";

// Structured data describing the person this site is about (for search engines).
// Lives on the home page rather than the root layout so it is only ever server-rendered.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  url: siteUrl,
  image: `${siteUrl}${personal.profileImage}`,
  email: personal.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "RedPlanet Spatial Solutions (India) Pvt. Ltd.",
  },
  alumniOf: "KG College of Arts and Science",
  knowsAbout: skills.flatMap((s) => s.items).slice(0, 25),
  sameAs: [personal.social.github, personal.social.linkedin, personal.social.hackerrank],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <BlogPreview />
      <Contact />
    </>
  );
}
