import { ArrowUpRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { experience } from "@/data/resume";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative border-t border-card-border">
      <div aria-hidden className="absolute inset-0 bg-grid mask-fade-y opacity-60" />
      <Container className="relative">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <>
              Where I&rsquo;ve been <Accent>shipping</Accent>.
            </>
          }
          description="GIS web applications, geospatial data tooling and AI-assisted automation for enterprise utility clients."
        />

        <ol className="relative space-y-6">
          {experience.map((job) => (
            <AnimatedSection
              as="li"
              key={job.company}
              className="card spotlight grid gap-8 overflow-hidden p-6 sm:p-9 lg:grid-cols-[18rem_1fr] lg:gap-12"
            >
              <div className="lg:self-start">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                  {job.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                      Now
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">
                  {job.company.replace(" (India) Pvt. Ltd.", "")}
                </h3>
                <p className="mt-2 text-sm text-foreground/80">{job.role}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin size={12} />
                  {job.location}
                </p>
                {job.stack && (
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-card-border bg-surface px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                {job.summary && (
                  <p className="mb-6 text-pretty text-lg leading-relaxed text-foreground/90">
                    {job.summary}
                  </p>
                )}
                <ul className="divide-y divide-card-border border-y border-card-border">
                  {job.highlights.map((point, i) => (
                    <li
                      key={point}
                      className="group flex gap-5 py-4 text-sm leading-relaxed text-muted transition-colors hover:text-foreground"
                    >
                      <span className="mt-0.5 font-mono text-[11px] text-accent/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{point}</span>
                      <ArrowUpRight
                        size={14}
                        className="mt-1 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </ol>
      </Container>
    </section>
  );
}
