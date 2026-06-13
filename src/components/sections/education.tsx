import Image from "next/image";
import { Award, GraduationCap, ZoomIn } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ImageLightbox } from "@/components/image-lightbox";
import { certifications, education } from "@/data/resume";

export function Education() {
  return (
    <section
      id="certifications"
      className="section-padding border-b border-card-border/80 bg-card/40"
    >
      <Container>
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic background & credentials"
          description="My formal education plus certifications earned along the way — from programming fundamentals to skill assessments and workshops."
        />

        <div className="mb-14 grid gap-6 sm:grid-cols-2">
          {education.map((edu, i) => (
            <AnimatedSection key={edu.degree} delay={i * 0.08} className="glow-card p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <GraduationCap size={22} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-muted">{edu.period}</span>
                    <span className="text-muted">•</span>
                    <span className="font-medium text-accent">{edu.score}</span>
                  </div>
                  {edu.image && (
                    <ImageLightbox src={edu.image} alt={`${edu.degree} certificate`}>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
                        <ZoomIn size={12} />
                        View certificate
                      </span>
                    </ImageLightbox>
                  )}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <AnimatedSection
              key={cert.title}
              delay={(i % 3) * 0.08}
              className="glow-card flex flex-col overflow-hidden"
            >
              {cert.image ? (
                <ImageLightbox src={cert.image} alt={cert.title}>
                  <div className="group relative h-40 w-full">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="(min-width: 1024px) 360px, 90vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-opacity group-hover:bg-black/40 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
                        <ZoomIn size={12} />
                        View certificate
                      </span>
                    </div>
                  </div>
                </ImageLightbox>
              ) : (
                <div className="flex h-40 items-center justify-center bg-accent/5">
                  <Award size={36} className="text-accent" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <h4 className="font-bold leading-snug">{cert.title}</h4>
                <p className="mt-1 text-xs font-semibold text-accent">{cert.issuer}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {cert.description}
                </p>
                <p className="mt-3 text-xs text-muted">{cert.date}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
