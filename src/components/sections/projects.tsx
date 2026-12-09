"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Lock } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { Accent, SectionHeading } from "@/components/section-heading";
import { ProjectVisual } from "@/components/project-visual";
import { projects, type Project } from "@/data/resume";

const filters = ["All", "Professional", "Personal"] as const;
type Filter = (typeof filters)[number];

const MOBILE_LIMIT = 4;

function ProjectCard({
  project,
  index,
  large,
  hiddenOnMobile,
}: {
  project: Project;
  index: number;
  large: boolean;
  hiddenOnMobile: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.04 }}
      className={`card spotlight group flex-col overflow-hidden ${large ? "md:col-span-2" : ""} ${
        hiddenOnMobile ? "hidden md:flex" : "flex"
      }`}
    >
      <div
        className={`relative overflow-hidden border-b border-card-border bg-surface ${
          large ? "aspect-[16/8]" : "aspect-[16/9]"
        }`}
      >
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
          <ProjectVisual kind={project.visual} />
        </div>
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-full border border-card-border bg-card/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur">
            {project.category}
          </span>
        </div>
        <span className="absolute right-4 top-4 font-mono text-[10px] text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3
          className={`text-balance font-semibold leading-snug tracking-tight ${
            large ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-card-border bg-surface px-2 py-1 font-mono text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-card-border pt-4 text-sm">
          {project.confidential ? (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <Lock size={12} />
              Client work · under NDA
            </span>
          ) : project.github || project.live ? (
            <div className="flex items-center gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-accent"
                >
                  <GithubIcon size={14} /> Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium hover:text-accent"
                >
                  <ArrowUpRight size={14} /> Live
                </a>
              )}
            </div>
          ) : (
            <span className="text-xs text-muted">Source available on request</span>
          )}
          {(project.github || project.live) && (
            <ArrowUpRight
              size={16}
              className="text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            />
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const list = projects.filter((p) => filter === "All" || p.category === filter);
  const count = (f: Filter) =>
    f === "All" ? projects.length : projects.filter((p) => p.category === f).length;

  return (
    <section id="projects" className="section-padding relative border-t border-card-border">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title={
            <>
              Things I&rsquo;ve <Accent>built</Accent>.
            </>
          }
          description="Production GIS engineering for enterprise clients, plus full-stack projects built to learn and explore."
          action={
            <LayoutGroup id="project-filter">
              <div
                role="group"
                aria-label="Filter projects"
                className="inline-flex rounded-full border border-card-border bg-card p-1"
              >
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => {
                      setFilter(f);
                      setShowAll(false);
                    }}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                      filter === f ? "text-background" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {filter === f && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 -z-0 rounded-full bg-foreground"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className="relative">
                      {f}
                      <sup className="ml-1 font-mono text-[9px] opacity-60">{count(f)}</sup>
                    </span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          }
        />

        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                large={filter === "All" ? i === 0 : false}
                hiddenOnMobile={!showAll && i >= MOBILE_LIMIT}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAll && list.length > MOBILE_LIMIT && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-card-border bg-card py-3.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            Show all {list.length} projects
            <ChevronDown size={16} />
          </button>
        )}
      </Container>
    </section>
  );
}
