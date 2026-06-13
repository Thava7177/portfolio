import { Briefcase, Calendar, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/data/resume";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding border-b border-card-border/80 bg-card/40"
    >
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="My current role focuses on GIS web applications, geospatial data tooling, and AI-assisted workflow automation for enterprise utility clients."
        />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <AnimatedSection
              key={job.company}
              delay={i * 0.1}
              className="glow-card p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-accent/10 p-3 text-accent">
                    <Briefcase size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold sm:text-xl">{job.role}</h3>
                      {job.current && (
                        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-500">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-accent">{job.company}</p>
                  </div>
                </div>

                <div className="space-y-1.5 text-sm text-muted">
                  <p className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-accent" />
                    {job.period}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-accent" />
                    {job.location}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 sm:pl-16">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}
