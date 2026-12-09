import Image from "next/image";
import { ArrowUpRight, Award, BadgeCheck, GraduationCap, Maximize2 } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { LightboxGallery, LightboxTrigger } from "@/components/image-lightbox";
import { certifications, education } from "@/data/resume";

export function Education() {
  const slides = [
    ...education.filter((e) => e.image).map((e) => ({ src: e.image!, alt: `${e.degree} certificate` })),
    ...certifications.filter((c) => c.image).map((c) => ({ src: c.image!, alt: c.title })),
  ];

  return (
    <section id="certifications" className="section-padding relative border-t border-card-border">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title={
            <>
              Education &amp; <Accent>certifications</Accent>.
            </>
          }
          description="Formal education plus credentials earned along the way, from programming fundamentals to skill assessments and workshops."
        />

        <LightboxGallery slides={slides}>
          {/* Education timeline */}
          <div className="mb-4 grid gap-4 md:grid-cols-2">
            {education.map((edu, i) => (
              <AnimatedSection
                key={edu.degree}
                delay={i * 0.08}
                className="card spotlight flex flex-col p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <GraduationCap size={22} />
                  </span>
                  <span className="font-mono text-xs text-muted">{edu.period}</span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight">{edu.degree}</h3>
                <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                <div className="mt-6 flex items-center justify-between border-t border-card-border pt-4">
                  <span className="text-sm font-medium text-accent">{edu.score}</span>
                  {edu.image && (
                    <LightboxTrigger src={edu.image} alt={`${edu.degree} certificate`}>
                      <span className="-m-2 inline-flex items-center gap-1.5 p-2 text-xs text-muted transition-colors hover:text-foreground">
                        <Maximize2 size={12} /> Certificate
                      </span>
                    </LightboxTrigger>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Certifications */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert, i) => (
              <AnimatedSection
                key={cert.title}
                delay={(i % 4) * 0.06}
                className="card spotlight group flex flex-row overflow-hidden sm:flex-col"
              >
                {cert.image ? (
                  <LightboxTrigger src={cert.image} alt={cert.title} className="w-28 shrink-0 sm:w-full">
                    <div className="relative h-full min-h-32 w-full overflow-hidden border-r border-card-border bg-surface sm:aspect-[4/3] sm:h-auto sm:min-h-0 sm:border-b sm:border-r-0">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
                      <span className="absolute bottom-2 right-2 grid h-7 w-7 place-items-center rounded-full bg-card/90 text-foreground shadow transition-opacity sm:bottom-3 sm:right-3 sm:h-8 sm:w-8 sm:opacity-0 sm:group-hover:opacity-100">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                  </LightboxTrigger>
                ) : (
                  <div className="relative flex w-28 shrink-0 items-center justify-center overflow-hidden border-r border-card-border bg-surface sm:aspect-[4/3] sm:w-full sm:border-b sm:border-r-0">
                    <div className="absolute inset-0 bg-grid opacity-70" />
                    <div className="relative grid h-12 w-12 place-items-center rounded-2xl border border-accent-2/30 bg-accent-2/10 text-accent-2 sm:h-16 sm:w-16">
                      <Award size={24} />
                    </div>
                  </div>
                )}
                <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {cert.issuer.split(" — ")[0]} · {cert.date}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{cert.description}</p>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="-my-1.5 mt-2.5 inline-flex items-center gap-1.5 self-start py-1.5 text-xs font-medium text-accent hover:underline sm:mt-2.5"
                    >
                      <BadgeCheck size={13} />
                      {cert.url.includes("/certificates/") ? "Verify certificate" : "View on HackerRank"}
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </LightboxGallery>
      </Container>
    </section>
  );
}
