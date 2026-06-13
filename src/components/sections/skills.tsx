import {
  Boxes,
  Brain,
  Code2,
  Database,
  Globe,
  Map,
  Users,
  Wrench,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/data/resume";

const icons: Record<string, React.ElementType> = {
  Languages: Code2,
  "Web Development": Globe,
  "GIS & Spatial": Map,
  "Automation & AI": Brain,
  Databases: Database,
  "Libraries & Data Tools": Boxes,
  "Tools & Platforms": Wrench,
  "Soft Skills": Users,
};

export function Skills() {
  return (
    <section id="skills" className="section-padding border-b border-card-border/80">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A blend of full-stack web development, GIS/spatial tooling, and AI-driven automation."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => {
            const Icon = icons[group.category] ?? Code2;
            return (
              <AnimatedSection
                key={group.category}
                delay={(i % 4) * 0.08}
                className="glow-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-xl bg-accent/10 p-2.5 text-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-card-border bg-background px-3 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
