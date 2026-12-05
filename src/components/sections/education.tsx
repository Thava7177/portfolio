import Image from "next/image";
import { Award, GraduationCap, Maximize2 } from "lucide-react";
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
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground">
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
                className="card spotlight group flex flex-col overflow-hidden"
              >
                {cert.image ? (
                  <LightboxTrigger src={cert.image} alt={cert.title} className="w-full">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-card-border bg-surface">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent" />
                      <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-card/90 text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100">
                        <Maximize2 size={14} />
                      </span>
                    </div>
                  </LightboxTrigger>
                ) : (
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-card-border bg-surface">
                    <div className="absolute inset-0 bg-grid opacity-70" />
                    <div className="relative grid h-16 w-16 place-items-center rounded-2xl border border-accent-2/30 bg-accent-2/10 text-accent-2">
                      <Award size={28} />
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {cert.issuer.split(" — ")[0]} · {cert.date}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{cert.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </LightboxGallery>
      </Container>
    </section>
  );
}
