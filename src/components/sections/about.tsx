import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { careerObjective, personal, stats, summary } from "@/data/resume";

export function About() {
  return (
    <section id="about" className="section-padding border-b border-card-border/80">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Turning real-world problems into shipped software"
          description={summary}
        />

        <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
          <AnimatedSection>
            <div className="relative mx-auto max-w-xs">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-2xl border border-card-border"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={personal.aboutImageLight}
                  alt={`${personal.name} portrait`}
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-cover dark:hidden"
                />
                <Image
                  src={personal.aboutImageDark}
                  alt={`${personal.name} portrait`}
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="hidden object-cover dark:block"
                />
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="space-y-6">
            <p className="leading-relaxed text-muted">{careerObjective}</p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glow-card p-4 text-center">
                  <p className="text-lg font-bold text-gradient sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
