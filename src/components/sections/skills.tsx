import { Boxes, Brain, Code2, Database, Globe, Map, Users, Wrench } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { skills } from "@/data/resume";

const meta: Record<string, { icon: React.ElementType; span: string; featured?: boolean }> = {
  "GIS & Spatial": { icon: Map, span: "lg:col-span-2", featured: true },
  "Automation & AI": { icon: Brain, span: "lg:col-span-2", featured: true },
  "Web Development": { icon: Globe, span: "lg:col-span-2" },
  Languages: { icon: Code2, span: "" },
  Databases: { icon: Database, span: "" },
  "Libraries & Data Tools": { icon: Boxes, span: "" },
  "Tools & Platforms": { icon: Wrench, span: "" },
  "Soft Skills": { icon: Users, span: "lg:col-span-2" },
};

// Order chosen so the bento fills three complete rows of four columns.
const order = [
  "GIS & Spatial",
  "Automation & AI",
  "Web Development",
  "Languages",
  "Databases",
  "Libraries & Data Tools",
  "Tools & Platforms",
  "Soft Skills",
];

export function Skills() {
  const groups = [...skills].sort(
    (a, b) => order.indexOf(a.category) - order.indexOf(b.category)
  );

  return (
    <section id="skills" className="section-padding relative border-t border-card-border">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Toolkit"
          title={
            <>
              A stack built for <Accent>spatial</Accent> problems.
            </>
          }
          description="Full-stack web development meets GIS tooling and AI-driven automation."
        />

        <div className="grid gap-3 sm:auto-rows-[minmax(10rem,auto)] sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {groups.map((group, i) => {
            const m = meta[group.category] ?? { icon: Code2, span: "" };
            const Icon = m.icon;
            return (
              <AnimatedSection
                key={group.category}
                delay={(i % 4) * 0.06}
                className={`card spotlight flex flex-col overflow-hidden p-5 sm:p-6 ${m.span}`}
              >
                {m.featured && group.category === "GIS & Spatial" && (
                  <svg
                    aria-hidden
                    viewBox="0 0 300 300"
                    className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-accent/15"
                  >
                    {[40, 70, 100, 130, 160].map((r) => (
                      <circle key={r} cx="150" cy="150" r={r} fill="none" stroke="currentColor" />
                    ))}
                    <path d="M150 0v300M0 150h300" stroke="currentColor" />
                  </svg>
                )}
                <div className="flex items-start justify-between">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-xl border ${
                      m.featured
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : "border-card-border bg-surface text-foreground"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="font-mono text-[10px] text-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className={`mt-3 font-semibold tracking-tight sm:mt-5 ${
                    m.featured ? "text-xl" : "text-base"
                  }`}
                >
                  {group.category}
                </h3>
                <div className="relative mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                        m.featured
                          ? "border-accent/25 bg-accent/5 text-foreground hover:bg-accent/15"
                          : "border-card-border bg-surface text-muted hover:text-foreground"
                      }`}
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
