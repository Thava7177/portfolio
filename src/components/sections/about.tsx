import Image from "next/image";
import { Camera, Compass, GraduationCap, Layers, Sparkles, Workflow } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { LocalTime } from "@/components/local-time";
import { TopoBackground } from "@/components/topo-background";
import { careerObjective, personal, stats, summary } from "@/data/resume";

const focus = [
  { icon: Layers, label: "GIS platforms", detail: "Fiber tracing · MapLibre · Smallworld" },
  { icon: Workflow, label: "Automation", detail: "n8n · Jenkins CI/CD · Linux" },
  { icon: Sparkles, label: "Applied AI", detail: "Role-aware LLM query routing" },
];

function LocationCard() {
  return (
    <div className="card spotlight relative h-full min-h-[16rem] overflow-hidden p-6">
      <TopoBackground
        className="absolute inset-0 h-full w-full opacity-90"
        peaks={[
          { cx: 760, cy: 420, rings: 12, base: 24, step: 34, seed: 0.7 },
          { cx: 120, cy: 120, rings: 7, base: 30, step: 40, seed: 3.2 },
        ]}
      />
      {/* Stylised roads */}
      <svg
        aria-hidden
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-muted/30"
      >
        <path d="M-10 190 C 90 170, 160 210, 250 150 S 380 90, 420 110" stroke="currentColor" strokeWidth="6" fill="none" />
        <path d="M120 -10 C 140 80, 200 120, 230 270" stroke="currentColor" strokeWidth="3" fill="none" />
        <path d="M300 -10 L 280 270" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="6 6" />
      </svg>
      <div className="absolute left-[58%] top-[46%]">
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-accent-2/50 animate-pulse-ring" />
        <span className="relative block h-3 w-3 -translate-x-1.5 -translate-y-1.5 rounded-full border-2 border-card bg-accent-2 shadow-lg" />
      </div>

      <div className="relative flex h-full flex-col justify-between">
        <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <Compass size={12} className="text-accent" /> Based in
        </p>
        <div>
          <p className="text-2xl font-semibold tracking-tight">Chennai, India</p>
          <p className="mt-1 font-mono text-xs text-muted">
            <LocalTime seconds /> IST · UTC+5:30
          </p>
        </div>
      </div>
    </div>
  );
}

function PortraitCard() {
  return (
    <figure className="card spotlight group relative h-full min-h-[22rem] overflow-hidden">
      <Image
        src={personal.aboutImage}
        alt={`Studio portrait of ${personal.name}`}
        fill
        sizes="(min-width: 1024px) 360px, 100vw"
        className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur">
        <Camera size={11} /> frame_01
      </span>
      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-serif text-2xl italic text-white">The person behind the maps.</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
          {personal.name} · Chennai
        </p>
      </figcaption>
    </figure>
  );
}

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Turning messy spatial data into software people <Accent>actually use</Accent>.
            </>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <AnimatedSection className="card spotlight p-7 sm:p-9 md:col-span-2 lg:col-span-4">
            <p className="text-pretty text-lg leading-relaxed text-foreground/90 sm:text-xl">
              {summary.replace(/\s+/g, " ")}
            </p>
            <p className="mt-5 text-pretty leading-relaxed text-muted">
              {careerObjective.replace(/\s+/g, " ")}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:col-span-2 lg:col-span-2 lg:grid-cols-2">
            {stats.map((stat, i) => (
              <AnimatedSection
                key={stat.label}
                delay={0.05 * i}
                className="card spotlight flex flex-col justify-between gap-6 p-5"
              >
                <span className="font-mono text-[10px] text-muted">0{i + 1}</span>
                <div>
                  <p className="text-xl font-semibold tracking-tight sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-xs leading-snug text-muted">{stat.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="lg:col-span-2">
            <PortraitCard />
          </AnimatedSection>

          <AnimatedSection delay={0.04} className="lg:col-span-2">
            <LocationCard />
          </AnimatedSection>

          <AnimatedSection delay={0.08} className="card spotlight p-6 md:col-span-2 lg:col-span-2">
            <p className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Currently focused on
            </p>
            <ul className="space-y-1">
              {focus.map(({ icon: Icon, label, detail }) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-card-border bg-surface text-accent">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{label}</span>
                    <span className="block text-xs text-muted">{detail}</span>
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-4 rounded-xl px-2 py-2.5 transition-colors hover:bg-surface">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-card-border bg-surface text-accent-2">
                  <GraduationCap size={18} />
                </span>
                <span>
                  <span className="block text-sm font-medium">M.Sc Computer Science</span>
                  <span className="block text-xs text-muted">
                    KG College of Arts and Science · 2025
                  </span>
                </span>
              </li>
            </ul>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
