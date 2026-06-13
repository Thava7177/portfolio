import { ExternalLink, Lock } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { AnimatedSection } from "@/components/animated-section";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { projects, type Project } from "@/data/resume";

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <AnimatedSection delay={delay} className="glow-card flex h-full flex-col p-6">
      <h4 className="text-lg font-bold leading-snug">{project.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent"
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-4 border-t border-card-border pt-4 text-sm">
        {project.confidential ? (
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Lock size={14} />
            Confidential client project
          </span>
        ) : (
          <>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
              >
                <GithubIcon size={14} />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            {!project.github && !project.live && (
              <span className="text-xs text-muted">Source available on request</span>
            )}
          </>
        )}
      </div>
    </AnimatedSection>
  );
}

export function Projects() {
  const professional = projects.filter((p) => p.category === "Professional");
  const personalProjects = projects.filter((p) => p.category === "Personal");

  return (
    <section
      id="projects"
      className="section-padding border-b border-card-border/80 bg-card/40"
    >
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="A mix of professional GIS engineering work and full-stack projects built to learn and explore new technologies."
        />

        <div className="space-y-14">
          <div>
            <h3 className="mb-6 text-lg font-semibold">
              Professional Work — RedPlanet Spatial Solutions
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {professional.map((project, i) => (
                <ProjectCard key={project.title} project={project} delay={i * 0.08} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold">Personal &amp; Academic Projects</h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {personalProjects.map((project, i) => (
                <ProjectCard key={project.title} project={project} delay={i * 0.08} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
